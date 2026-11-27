import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// ── Sanitisation ─────────────────────────────────────────────────────────────

/**
 * Strip all HTML tags and dangerous patterns from a string.
 * Prevents XSS, HTML injection, and script injection.
 */
function sanitize(value) {
    if (typeof value !== 'string') return ''
    return value
        // Remove HTML tags
        .replace(/<[^>]*>/g, '')
        // Remove javascript: protocol
        .replace(/javascript:/gi, '')
        // Remove data: URIs
        .replace(/data:\S+/gi, '')
        // Remove on* event handlers
        .replace(/on\w+\s*=/gi, '')
        // Encode remaining < > & " characters
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .trim()
}

// ── Regex validators (server-side, never trust the client) ───────────────────

const NAME_RE = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,60}$/
const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
const MAX_MESSAGE = 2000

// Basic honeypot field — bots fill hidden fields, humans don't
const HONEYPOT_FIELD = 'website'

// ── Rate-limit (in-memory, per-deployment) ───────────────────────────────────

const ipMap = new Map()
const WINDOW_MS = 60_000  // 1 minute
const MAX_REQUESTS = 3

function isRateLimited(ip) {
    const now = Date.now()
    const entry = ipMap.get(ip) ?? { count: 0, start: now }

    if (now - entry.start > WINDOW_MS) {
        ipMap.set(ip, { count: 1, start: now })
        return false
    }

    if (entry.count >= MAX_REQUESTS) return true
    entry.count++
    ipMap.set(ip, entry)
    return false
}

// ── Handler ───────────────────────────────────────────────────────────────────

export async function POST(request) {
    // Rate limiting
    const forwarded = request.headers.get('x-forwarded-for')
    const ip = forwarded ? forwarded.split(',')[0].trim() : 'unknown'

    if (isRateLimited(ip)) {
        return NextResponse.json(
            { error: 'Too many requests. Please wait a moment and try again.' },
            { status: 429 }
        )
    }

    // Parse body safely
    let body
    try {
        body = await request.json()
    } catch {
        return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    // Honeypot check — if this field is filled, it's a bot
    if (body[HONEYPOT_FIELD]) {
        // Silently discard — don't tell bots they were caught
        return NextResponse.json({ success: true })
    }

    const rawName = String(body.fullName ?? '')
    const rawEmail = String(body.email ?? '')
    const rawMessage = String(body.message ?? '')

    // ── Server-side validation ────────────────────────────────────────────────

    const fieldErrors = {}

    if (!rawName.trim()) {
        fieldErrors.fullName = 'Name is required.'
    } else if (!NAME_RE.test(rawName.trim())) {
        fieldErrors.fullName = 'Name must be 2–60 characters with only letters, spaces, hyphens, or apostrophes.'
    }

    if (!rawEmail.trim()) {
        fieldErrors.email = 'Email is required.'
    } else if (!EMAIL_RE.test(rawEmail.trim())) {
        fieldErrors.email = 'Please enter a valid email address.'
    }

    if (!rawMessage.trim()) {
        fieldErrors.message = 'Message is required.'
    } else if (rawMessage.trim().length < 10) {
        fieldErrors.message = 'Message must be at least 10 characters.'
    } else if (rawMessage.trim().length > MAX_MESSAGE) {
        fieldErrors.message = `Message must be under ${MAX_MESSAGE} characters.`
    }

    if (Object.keys(fieldErrors).length > 0) {
        return NextResponse.json({ errors: fieldErrors }, { status: 422 })
    }

    // ── Sanitise ──────────────────────────────────────────────────────────────

    const name = sanitize(rawName)
    const email = sanitize(rawEmail)
    const message = sanitize(rawMessage)

    // ── Send email ────────────────────────────────────────────────────────────

    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        })

        await transporter.sendMail({
            from: `"${name}" <${process.env.GMAIL_USER}>`,
            replyTo: email,
            to: 'harshasoriya258@gmail.com',
            subject: `New Portfolio Enquiry from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
            html: `
                <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
                    <h2 style="color: #393E41; margin-bottom: 4px;">New Portfolio Enquiry</h2>
                    <hr style="border: none; border-top: 2px solid #E94F37; margin-bottom: 20px;" />
                    <p><strong style="color: #E94F37;">Name:</strong> ${name}</p>
                    <p><strong style="color: #E94F37;">Email:</strong> <a href="mailto:${email}" style="color: #393E41;">${email}</a></p>
                    <p style="margin-top: 16px;"><strong style="color: #E94F37;">Message:</strong></p>
                    <div style="background: #F6F7EB; padding: 16px; border-radius: 6px; white-space: pre-wrap;">${message}</div>
                    <p style="margin-top: 24px; font-size: 12px; color: #9ca3af;">Sent from harshdev.studio portfolio contact form</p>
                </div>
            `,
        })

        return NextResponse.json({ success: true })
    } catch (err) {
        console.error('[Contact API] Email error:', err)
        return NextResponse.json(
            { error: 'Failed to send message. Please try again or email me directly.' },
            { status: 500 }
        )
    }
}

// Block all other HTTP methods
export function GET() {
    return NextResponse.json({ error: 'Method not allowed.' }, { status: 405 })
}
