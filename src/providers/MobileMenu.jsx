import { useLenis } from "lenis/react";
import { motion } from "motion/react";
import { Link } from "next-transition-router";
import Image from "next/image";
import { usePathname } from "next/navigation";

const MobileMenu = ({ setIsOpen, iconSize, isOpen }) => {
    const pathName = usePathname();
    const lenis = useLenis();

    const handleHomeClick = (e) => {
        setIsOpen(false);
        if (pathName === "/") {
            e.preventDefault();
            if (lenis) {
                lenis.scrollTo(0, { duration: 1.4 });
            } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        }
    };

    const handleServicesClick = (e) => {
        setIsOpen(false);
        if (pathName === "/") {
            e.preventDefault();
            if (lenis) {
                lenis.scrollTo("#services", { duration: 1.4 });
            } else {
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    const handleContactClick = (e) => {
        setIsOpen(false);
        if (pathName === "/") {
            e.preventDefault();
            if (lenis) {
                lenis.scrollTo("#contact", { duration: 1.4 });
            } else {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }
        } else {
            e.preventDefault();
            window.location.href = "/#contact";
        }
    };

    const handleAboutClick = (e) => {
        setIsOpen(false);
        if (pathName === "/") {
            e.preventDefault();
            if (lenis) {
                lenis.scrollTo("#about", { duration: 1.4 });
            } else {
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    const iconContainerVariants = {
        hidden: {
            x: 15,
            opacity: 0.3
        },

        visible: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.5,

                staggerChildren: 0.08,
                delayChildren: 0,
            },
        },

        exit: {
            
            opacity: 0,
            filter: 'blur(20px)',
            transition: {
                duration: 0.6,
                staggerChildren: 0.05,
                staggerDirection: -1,
            },
        },
    };

    const menuVariants = {
        hidden: {
            x: 15,
            opacity: 1,
        },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.1,
            }
        },
        exit: {
            x: -15,
            opacity: 1,
            
            transition: {
                duration: 0.3,
                staggerChildren: 0.05,
                staggerDirection: -1,
            }
        }

    }

    const itemVariants = {
        hidden: {
            opacity: 0,
            filter: "blur(10px)",
            x: 15,
        },

        visible: {
            opacity: 1,
            filter: "blur(0px)",
            x: 0,
            transition: {
                duration: 0.4,
                ease: "easeOut",
            },
        },

        exit: {
            opacity: 0,
            filter: "blur(10px)",
            x: -15,
            transition: {
                duration: 0.4,
                ease: "easeIn",
            },
        },
    };

    const iconVariants = {
        hidden: {
            opacity: 0,
            filter: "blur(10px)",
            y: 15,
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
            y: 15,
            transition: {
                duration: 0.4,
                ease: "easeIn",
            },
        },
    }

    return (
        <motion.div
            variants={iconContainerVariants}
            initial='hidden'
            animate='visible'
            exit='exit'



            className="fixed pt-20 px-12 pb-8 flex flex-col gap-12 bg-(--primary) w-full z-10">
            <motion.nav
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"

                className="flex flex-col gap-8 text-4xl justify-center">

                <motion.div onClick={() => setIsOpen(!isOpen)} variants={itemVariants}>
                    <Link href="/" onClick={handleHomeClick}>Home</Link>
                </motion.div>

                <motion.div onClick={() => setIsOpen(!isOpen)} variants={itemVariants}>
                    <Link href="/#about" onClick={handleAboutClick}>About</Link>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Link href="/#services" onClick={handleServicesClick}>Services</Link>
                </motion.div>

                <motion.div onClick={() => setIsOpen(!isOpen)} variants={itemVariants}>
                    <Link href="/projects">Projects</Link>
                </motion.div>

                <motion.div variants={itemVariants}>
                    <Link href="/#contact" onClick={handleContactClick} className="text-(--accent-color)">Contact</Link>
                </motion.div>
            </motion.nav>

            <div className="w-fit flex gap-8 flex-wrap">
                <motion.a
                    variants={iconVariants}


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
                </motion.a>

                <motion.a
                    variants={iconVariants}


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
                </motion.a>
            </div>
        </motion.div>
    )
}

export default MobileMenu