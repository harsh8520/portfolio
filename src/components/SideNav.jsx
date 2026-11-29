"use client"
import HamburgerIcon from "@/providers/HamburgerIcon";
import MobileMenu from "@/providers/MobileMenu";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function SideNav() {
    const iconSize = 32
    const [isOpen, setIsOpen] = useState(false)
    const pathName = usePathname()
    const lenis = useLenis()

    const handleHomeClick = (e) => {
        if (pathName === '/') {
            e.preventDefault()
            if (lenis) {
                lenis.scrollTo(0, { duration: 1.4 })
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' })
            }
        }
    }

    const handleServicesClick = (e) => {
        if (pathName === '/') {
            e.preventDefault()
            if (lenis) {
                lenis.scrollTo('#services', { duration: 1.4 })
            } else {
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
            }
        }
    }

    const handleContactClick = (e) => {
        if (pathName === '/') {
            e.preventDefault()
            if (lenis) {
                lenis.scrollTo('#contact', { duration: 1.4 })
            }
            else {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
        } else {
            e.preventDefault()
            window.location.href = '/#contact'
        }
        
    }

    const handleAboutClick = (e) => {
        if (pathName === '/') {
            e.preventDefault()
            if (lenis) {
                lenis.scrollTo('#about', { duration: 1.4 })
            }
            else {
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }
        }
    }

    console.log(pathName)
    if(pathName.startsWith('/projects/')) return null

    return (
        <>

            <div className="site-sidenav hidden fixed pt-50 left-10 lg:flex flex-col gap-12 z-20">
                <nav className="flex flex-col gap-8 text-3xl justify-center">
                    <Link href="/" onClick={handleHomeClick}>Home</Link>
                    <Link href="/#about" onClick={handleAboutClick}>About</Link>
                    <Link href="/#services" onClick={handleServicesClick}>Services</Link>
                    <Link href="/projects">Projects</Link>
                    <Link href="/#contact" onClick={handleContactClick} className="text-(--accent-color) hover:opacity-80 transition-opacity">Contact</Link>
                </nav>

                <div className="w-fit flex gap-8 flex-wrap">
                    <a
                        href="https://github.com/harsh8520"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Image
                            src="/github-icon.svg"
                            alt="Github"
                            width={iconSize}
                            height={iconSize}
                        />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/harsh-asoriya-510b03216?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Image
                            src="/linkedin-icon.svg"
                            alt="LinkedIn"
                            width={iconSize}
                            height={iconSize}
                        />
                    </a>

                </div>
            </div>


            <div className="site-sidenav fixed z-11 lg:hidden w-full flex justify-end">
                <button
                    className={`hamburger ${isOpen ? "open" : ""} z-11  lg:hidden`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Navigation"
                >
                    <HamburgerIcon />
                </button>
            </div>

            <AnimatePresence mode="wait">
                {isOpen && (
                    <MobileMenu setIsOpen={setIsOpen} isOpen={isOpen} iconSize={iconSize} />
                )}
            </AnimatePresence>
        </>
    );
}