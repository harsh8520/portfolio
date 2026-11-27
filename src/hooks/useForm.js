'use client'

import { useState } from 'react'

export function useForm(initialValues = {}) {
    const [values, setValues] = useState(initialValues)
    const [errors, setErrors] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target
        setValues((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }))
        }
    }

    const register = (name, options = {}) => ({
        name,
        value: values[name] ?? '',
        onChange: handleChange,
        'aria-invalid': Boolean(errors[name]),
        ...(options.required ? { required: true } : {}),
    })

    const handleSubmit = (onValid) => (e) => {
        e.preventDefault()
        onValid(values)
    }

    const reset = () => {
        setValues(initialValues)
        setErrors({})
    }

    return {
        values,
        errors,
        setErrors,
        register,
        handleSubmit,
        reset,
    }
}
