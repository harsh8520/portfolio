'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useForm, validators } from '@/hooks/useForm'

gsap.registerPlugin(ScrollTrigger)

const contactLinks = [
    {
        label: 'harshasoriya258@gmail.com',
        href: 'mailto:harshasoriya258@gmail.com',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
        ),
    },
    {
        label: 'Harsh Asoriya',
        href: 'https://www.linkedin.com/in/harsh-asoriya-510b03216?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
        ),
    },
    {
        label: '@asoriyaharsh',
        href: 'https://www.instagram.com/asoriyaharsh',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
        ),
    },
    {
        label: '+91 8087910229',
        href: 'https://wa.me/918087910229',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 shrink-0">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
        ),
    },
]

const Footer = () => {
    const footerRef = useRef(null)
    const backdropRef = useRef(null)

    const { register, handleSubmit, errors, reset } = useForm(
        { fullName: '', email: '', message: '' },
        {
            fullName: [validators.required(), validators.name()],
            email: [validators.required(), validators.email()],
            message: [
                validators.required(),
                validators.minLength(10, 'Message must be at least 10 characters.'),
                validators.maxLength(2000),
                validators.noHtml(),
                validators.noScript(),
            ],
        }
    )

    const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'
    const [serverError, setServerError] = useState('')

    const onSubmit = async (values) => {
        setStatus('loading')
        setServerError('')
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(values),
            })
            const data = await res.json()
            if (!res.ok) {
                setServerError(data.error || 'Something went wrong. Please try again.')
                setStatus('error')
            } else {
                setStatus('success')
                reset()
            }
        } catch {
            setServerError('Network error. Please try again.')
            setStatus('error')
        }
    }

    useLayoutEffect(() => {
        const footer = footerRef.current
        const backdrop = backdropRef.current
        if (!footer || !backdrop) return

        const root = document.documentElement
        const darkBg = getComputedStyle(root).getPropertyValue('--secondary').trim()
        backdrop.style.backgroundColor = darkBg

        const sideNavEls = document.querySelectorAll('.site-sidenav')

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: footer,
                    start: 'top 95%',
                    end: 'top 20%',
                    scrub: true,
                },
            })

            tl.to(
                backdrop,
                {
                    opacity: 1,
                    ease: 'none',
                },
                0
            )

            if (sideNavEls.length > 0) {
                tl.to(
                    sideNavEls,
                    {
                        opacity: 0,
                        pointerEvents: 'none',
                        ease: 'none',
                    },
                    0
                )
            }

            ScrollTrigger.create({
                trigger: footer,
                start: 'top 60%',
                end: 'bottom bottom',
                onEnter: () => document.body.classList.add('footer-dark'),
                onEnterBack: () => document.body.classList.add('footer-dark'),
                onLeaveBack: () => document.body.classList.remove('footer-dark'),
            })
        })

        return () => {
            ctx.revert()
            document.body.classList.remove('footer-dark')
            if (sideNavEls.length > 0) {
                gsap.set(sideNavEls, {
                    opacity: 1,
                    pointerEvents: 'auto',
                })
            }
        }
    }, [])

    return (
        <footer
            ref={footerRef}
            id="contact"
            className="relative min-h-screen lg:h-screen w-full flex flex-col justify-between overflow-hidden pt-12 sm:pt-16 lg:pt-20 pb-0"
        >
            {/* GPU-composited dark backdrop for lag-free scroll transition */}
            <div
                ref={backdropRef}
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 opacity-0 will-change-[opacity]"
            />
            {/* Top & Middle Content */}
            <div className="relative z-20 w-full px-6 sm:px-12 lg:px-24 flex flex-col gap-8 lg:gap-10">
                {/* Heading */}
                <h2 className="title-text font-semibold text-3xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight max-w-2xl">
                    Let&apos;s <span className="text-(--accent-color)">build</span> your next project together.
                </h2>

                {/* Contact Links + Form Card */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left: Contact Links */}
                    <div className="lg:col-span-5 flex flex-col gap-6 pt-2 lg:pt-10">
                        {contactLinks.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target={item.href.startsWith('http') ? '_blank' : undefined}
                                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="para-text flex items-center gap-4 text-base sm:text-lg opacity-80 hover:opacity-100 hover:text-(--accent-color) transition-all duration-300 w-fit"
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </a>
                        ))}
                    </div>

                    {/* Right: Contact Form Card */}
                    <div className="lg:col-span-7 w-full lg:max-w-5xl lg:ml-auto">
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            noValidate
                            className="bg-(--secondary) text-(--primary) p-7 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex flex-col gap-6"
                        >
                            {/* Honeypot — hidden from humans, bots fill it */}
                            <input
                                type="text"
                                name="website"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="absolute -left-[9999px] opacity-0 h-0 w-0"
                            />

                            {/* Full Name */}
                            <div className="flex flex-col gap-1">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    {...register('fullName')}
                                    className={`para-text w-full bg-transparent border-b pb-3 text-sm sm:text-base font-medium placeholder:text-(--primary)/75 outline-none transition-colors ${errors.fullName ? 'border-(--accent-color)' : 'border-(--primary)/30 focus:border-(--accent-color)'}`}
                                />
                                {errors.fullName && (
                                    <p id="fullName-error" className="para-text text-xs text-(--accent-color) mt-1">
                                        {errors.fullName}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div className="flex flex-col gap-1">
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    {...register('email')}
                                    className={`para-text w-full bg-transparent border-b pb-3 text-sm sm:text-base font-medium placeholder:text-(--primary)/75 outline-none transition-colors ${errors.email ? 'border-(--accent-color)' : 'border-(--primary)/30 focus:border-(--accent-color)'}`}
                                />
                                {errors.email && (
                                    <p id="email-error" className="para-text text-xs text-(--accent-color) mt-1">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Message */}
                            <div className="flex flex-col gap-1">
                                <textarea
                                    rows={5}
                                    placeholder="Describe your enquiry, request, project..."
                                    {...register('message')}
                                    className={`para-text w-full bg-transparent border-b pb-2 text-sm sm:text-base font-medium placeholder:text-(--primary)/75 outline-none resize-none transition-colors ${errors.message ? 'border-(--accent-color)' : 'border-(--primary)/30 focus:border-(--accent-color)'}`}
                                />
                                {errors.message && (
                                    <p id="message-error" className="para-text text-xs text-(--accent-color) mt-1">
                                        {errors.message}
                                    </p>
                                )}
                            </div>

                            {/* Server-level feedback */}
                            {status === 'success' && (
                                <p className="para-text text-sm text-green-400">
                                    ✓ Message sent! I&apos;ll get back to you soon.
                                </p>
                            )}
                            {status === 'error' && serverError && (
                                <p className="para-text text-sm text-(--accent-color)">
                                    {serverError}
                                </p>
                            )}

                            {/* Submit */}
                            <div className="flex justify-end pt-1">
                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="para-text w-full sm:w-[70%] bg-(--primary) text-(--secondary) hover:bg-(--accent-color) disabled:opacity-60 disabled:cursor-not-allowed py-3 px-6 text-sm sm:text-base font-medium tracking-wide cursor-pointer transition-colors duration-300"
                                >
                                    {status === 'loading' ? 'Sending…' : 'Send'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom: Giant HARSH Wordmark with Noise Clipped to Text */}
            <div className="relative z-10 w-full select-none pointer-events-none mt-8 lg:-mt-8 flex justify-center overflow-hidden">
                <span
                    aria-hidden="true"
                    className="title-text font-bold uppercase leading-[0.78] tracking-[0.01em] text-[23.5vw] text-transparent bg-clip-text translate-y-[10%]"
                    style={{
                        backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.45' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\"), linear-gradient(var(--accent-color), var(--accent-color))",
                        backgroundSize: '160px 160px, 100% 100%',
                        opacity: 0.25,
                    }}
                >
                    HARSH
                </span>
            </div>
        </footer>
    )
}

export default Footer
