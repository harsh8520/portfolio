'use client'

import { useState } from 'react'

// ── Validators ──────────────────────────────────────────────────────────────

export const validators = {
    required: (msg = 'This field is required') =>
        (v) => (!v || !String(v).trim() ? msg : null),

    minLength: (min, msg) =>
        (v) => (String(v).trim().length < min ? msg ?? `Minimum ${min} characters` : null),

    maxLength: (max, msg) =>
        (v) => (String(v).trim().length > max ? msg ?? `Maximum ${max} characters` : null),

    name: (msg = 'Name must be 2–60 characters and contain only letters, spaces, hyphens, or apostrophes') =>
        (v) => (/^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,60}$/.test(String(v).trim()) ? null : msg),

    email: (msg = 'Please enter a valid email address') =>
        (v) => (/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(String(v).trim()) ? null : msg),

    noHtml: (msg = 'HTML tags are not allowed') =>
        (v) => (/<[^>]*>/.test(String(v)) ? msg : null),

    noScript: (msg = 'Invalid characters detected') =>
        (v) => (/(?:javascript:|on\w+=|<script|data:)/i.test(String(v)) ? msg : null),
}

// Run all rules for one field, return first error or null
const runRules = (rules, value) => {
    for (const rule of rules) {
        const err = rule(value)
        if (err) return err
    }
    return null
}

// ── Hook ─────────────────────────────────────────────────────────────────────

export function useForm(initialValues = {}, rules = {}) {
    const [values, setValues] = useState(initialValues)
    const [errors, setErrors] = useState({})
    const [touched, setTouched] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target
        setValues((prev) => ({ ...prev, [name]: value }))

        // Re-validate on change only if already touched
        if (touched[name] && rules[name]) {
            const err = runRules(rules[name], value)
            setErrors((prev) => ({ ...prev, [name]: err }))
        }
    }

    const handleBlur = (e) => {
        const { name, value } = e.target
        setTouched((prev) => ({ ...prev, [name]: true }))
        if (rules[name]) {
            const err = runRules(rules[name], value)
            setErrors((prev) => ({ ...prev, [name]: err }))
        }
    }

    const register = (name) => ({
        name,
        value: values[name] ?? '',
        onChange: handleChange,
        onBlur: handleBlur,
        'aria-invalid': Boolean(errors[name]),
        'aria-describedby': errors[name] ? `${name}-error` : undefined,
    })

    // Validate all fields and return true if clean
    const validate = () => {
        const newErrors = {}
        let valid = true
        const allTouched = {}

        Object.keys(rules).forEach((name) => {
            allTouched[name] = true
            const err = runRules(rules[name], values[name] ?? '')
            if (err) {
                newErrors[name] = err
                valid = false
            }
        })

        setErrors(newErrors)
        setTouched(allTouched)
        return valid
    }

    const handleSubmit = (onValid) => (e) => {
        e.preventDefault()
        if (validate()) onValid(values)
    }

    const reset = () => {
        setValues(initialValues)
        setErrors({})
        setTouched({})
    }

    return { values, errors, touched, register, handleSubmit, reset, validate }
}
