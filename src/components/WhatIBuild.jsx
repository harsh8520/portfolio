'use client'

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useState } from 'react'

const services = [
    {
        title: 'Business Websites',
        description:
            'Professional websites for startups, manufacturers, and local businesses that focus on performance, branding, and lead generation',
        image: '/projectImages/ShivShakti/image1.png',
        alt: 'Business website showcase',
    },
    {
        title: 'Full Stack Web Applications',
        description:
            'Complete MERN applications including authentication, APIs, database integration, and admin panels',
        image: '/projectImages/BlogPlatform/image1.png',
        alt: 'Full stack web application showcase',
    },
    {
        title: 'UI Development',
        description:
            'Converting Figma designs into responsive, accessible, and pixel-perfect React applications',
        image: '/projectImages/budgetQuestSaga/image1.png',
        alt: 'UI development showcase',
    },
    {
        title: 'Website Optimization',
        description:
            'Improving website performance, responsiveness, SEO fundamentals, and overall user experience',
        image: '/projectImages/ShivShakti/image3.png',
        alt: 'Website optimization showcase',
    },
]

const WhatIBuild = () => {
    const [activeIndex, setActiveIndex] = useState(null)
    const [displayIndex, setDisplayIndex] = useState(0)

    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    const smoothX = useSpring(mouseX, { stiffness: 300, damping: 28, mass: 0.5 })
    const smoothY = useSpring(mouseY, { stiffness: 300, damping: 28, mass: 0.5 })

    const handleMouseMove = (e) => {
        mouseX.set(e.clientX + 24)
        mouseY.set(e.clientY - 100)
    }

    const handleMouseEnter = (index, e) => {
        if (activeIndex === null) {
            mouseX.jump(e.clientX + 24)
            mouseY.jump(e.clientY - 100)
        }
        setActiveIndex(index)
        setDisplayIndex(index)
    }

    const isHovering = activeIndex !== null

    return (
        <section
            id="services"
            className="w-full px-2 lg:pl-72 lg:pr-12 xl:pl-80 xl:pr-16 2xl:px-2 py-35 flex flex-col items-center"
        >
            <div className="w-full 2xl:w-280">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true, amount: 0.4 }}
                    className="title-text font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none px-4 sm:px-6 mb-10 lg:mb-20"
                >
                    WHAT I <span className="text-(--accent-color)">BUILD</span>
                </motion.h2>

                <div
                    className="flex flex-col"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setActiveIndex(null)}
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.08,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            viewport={{ once: true, amount: 0.3 }}
                            onMouseEnter={(e) => handleMouseEnter(index, e)}
                            className={`group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start px-4 sm:px-6 py-8 lg:py-10 cursor-pointer transition-colors duration-300 hover:bg-(--secondary) ${
                                index !== services.length - 1
                                    ? 'border-b border-(--secondary)/20'
                                    : ''
                            }`}
                        >
                            <h3 className="md:col-span-5 title-text font-medium text-2xl sm:text-3xl lg:text-4xl tracking-tight text-(--secondary) transition-all duration-300 group-hover:translate-x-2 group-hover:text-(--primary)">
                                {service.title}
                            </h3>
                            <p className="md:col-span-7 para-text font-normal text-base lg:text-lg leading-relaxed text-(--secondary)/85 transition-colors duration-300 group-hover:text-(--primary)/85">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Cursor-following floating image preview */}
            <motion.div
                style={{ x: smoothX, y: smoothY }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                    scale: isHovering ? 1 : 0,
                    opacity: isHovering ? 1 : 0,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block w-72 h-44 overflow-hidden rounded-sm shadow-2xl border border-(--secondary)/15 bg-(--secondary)"
            >
                <motion.div
                    animate={{ y: `-${displayIndex * 100}%` }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                    className="flex h-full w-full flex-col"
                >
                    {services.map((service) => (
                        <div key={service.title} className="h-full w-full shrink-0">
                            <img
                                src={service.image}
                                alt={service.alt}
                                className="h-full w-full object-cover"
                            />
                        </div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}

export default WhatIBuild
