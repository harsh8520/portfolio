"use client"
import gsap from 'gsap'
import { motion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import SplitType from 'split-type'
import { useLenis } from 'lenis/react'
import heroImage from '../../public/hero-image.jpeg'

const Herotext = () => {
    const textRef = useRef(null)
    const lenis = useLenis()

    useEffect(() => {
        const split = new SplitType(textRef.current, {
            types: "lines",
        });

        gsap.from(split.lines, {
            opacity: 0,
            y: 15,
            filter: "blur(10px)",
            stagger: 0.08,
            duration: 1,
            ease: "power3.out",
            delay: 0.5
        });

        return () => {
            split.revert();
        };
    }, []);

    const variants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.4,
            }
        }
    }

    const childrenVariant = {
        hidden: {
            opacity: 0,
            filter: "blur(10px)",
            y: -15,
        },

        visible: {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: {
                duration: 0.45,
                ease: "easeOut",
            },
        },

        exit: {
            opacity: 0,
            filter: "blur(10px)",
            y: -15,
            transition: {
                duration: 0.5,
                ease: "easeIn",
            },
        },
    }

    return (
        <>
            <div className='relative pt-8 lg:flex lg:items-center lg:gap-10 xl:gap-14 lg:pl-6 xl:pl-20'>
                <motion.div
                    initial={{
                        y: -15,
                        opacity: 0,
                        filter: "blur(5px)"
                    }}
                    animate={{
                        y: 0,
                        opacity: 1,
                        filter: "blur(0px)"
                    }}
                    transition={{
                        ease: 'easeIn',
                        duration: 0.3,
                        delay: 0.4
                    }}
                    className='relative flex justify-center sm:block shrink-0 h-fit overflow-hidden'
                >
                    <Image
                        src={heroImage}
                        alt="Harsh Asoriya"
                        priority
                        className="hero-image aspect-square object-cover"
                    />
                </motion.div>

                <motion.div
                    variants={variants}
                    initial='hidden'
                    animate='visible'

                    className="py-8 lg:py-0 para-text tracking-tight text-[16px] leading-8 lg:leading-9 xl:leading-10 font-medium lg:max-w-md xl:max-w-lg lg:text-lg xl:text-xl">
                    <p
                        variants={childrenVariant}
                        className="para-text"
                        ref={textRef}
                    >
                        I design and develop fast, scalable, and user-focused web
                        applications using the <span className='accent'>MERN</span> stack. From concept to
                        deployment, I build digital experiences that combine clean
                        design with solid engineering.
                    </p>

                    {/* CTA */}
                    <motion.button
                        variants={childrenVariant}
                        onClick={() => {
                            if (window.location.pathname !== '/') {
                                window.location.href = '/#contact'
                                return
                            }
                            if (lenis) {
                                lenis.scrollTo('#contact', { duration: 1.6 })
                            } else {
                                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                            }
                        }}
                        className="para-text mt-8 inline-flex items-center gap-3 bg-(--secondary) text-(--primary) hover:bg-(--accent-color) px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 cursor-pointer group"
                    >
                        Let&apos;s Talk
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-300"
                        >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </motion.button>
                </motion.div>

            </div>
        </>
    )
}

export default Herotext