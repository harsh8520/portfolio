"use client";

import Link from "next/link";
import projectDetails from "@/data/projectDetails";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {

    const containerRef = useRef(null);
    const scrollTrackRef = useRef(null);
    const imageRefs = useRef([]);
    const rightPanelRef = useRef(null);
    const touchRef = useRef({ active: false, startX: 0, startY: 0, startScrollLeft: 0, isHorizontal: false });

    const titleRef = useRef(null);
    const categoryRef = useRef(null);
    const descRef = useRef(null);
    const stackRef = useRef(null);
    const linksRef = useRef(null);
    const indexRef = useRef(null);

    const [activeProject, setActiveProject] = useState(0);
    const activeProjectRef = useRef(0);

    const animateChange = (newIndex) => {
        if (newIndex === activeProjectRef.current) return;
        activeProjectRef.current = newIndex;

        const targets = [titleRef, categoryRef, descRef, stackRef, linksRef, indexRef]
            .map((r) => r.current)
            .filter(Boolean);

        gsap.to(targets, {
            y: -16,
            opacity: 0,
            duration: 0.25,
            stagger: 0.04,
            ease: "power2.in",
            onComplete: () => {
                setActiveProject(newIndex);
                gsap.fromTo(
                    targets,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: "power3.out" }
                );
            },
        });
    };

    useLayoutEffect(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
            imageRefs.current.forEach((image, index) => {
                if (!image) return;
                ScrollTrigger.create({
                    trigger: image,
                    start: "top 55%",
                    end: "bottom 45%",
                    onEnter: () => animateChange(index),
                    onEnterBack: () => animateChange(index),
                });
            });
        });

        return () => mm.revert();
    }, []);

    const handleHorizontalScroll = () => {
        if (typeof window === "undefined" || window.innerWidth >= 1024 || !scrollTrackRef.current) return;
        const container = scrollTrackRef.current;
        const center = container.scrollLeft + container.clientWidth / 2;
        let closestIndex = 0;
        let minDistance = Infinity;

        imageRefs.current.forEach((el, idx) => {
            if (!el) return;
            const elCenter = el.offsetLeft + el.offsetWidth / 2;
            const dist = Math.abs(center - elCenter);
            if (dist < minDistance) {
                minDistance = dist;
                closestIndex = idx;
            }
        });

        animateChange(closestIndex);
    };

    const handleTouchStart = (e) => {
        if (typeof window === "undefined" || window.innerWidth >= 1024 || !scrollTrackRef.current) return;
        if (scrollTrackRef.current.contains(e.target)) {
            touchRef.current.active = false;
            return;
        }
        const touch = e.touches[0];
        touchRef.current = {
            active: true,
            startX: touch.clientX,
            startY: touch.clientY,
            startScrollLeft: scrollTrackRef.current.scrollLeft,
            isHorizontal: false,
        };
    };

    const handleTouchMove = (e) => {
        if (!touchRef.current.active || !scrollTrackRef.current) return;
        const touch = e.touches[0];
        const dx = touchRef.current.startX - touch.clientX;
        const dy = touchRef.current.startY - touch.clientY;

        if (!touchRef.current.isHorizontal && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 6) {
            touchRef.current.isHorizontal = true;
        }

        if (touchRef.current.isHorizontal) {
            scrollTrackRef.current.scrollLeft = touchRef.current.startScrollLeft + dx;
        }
    };

    const handleTouchEnd = (e) => {
        if (!touchRef.current.active || !touchRef.current.isHorizontal || !scrollTrackRef.current) {
            touchRef.current.active = false;
            return;
        }
        const container = scrollTrackRef.current;
        const dx = touchRef.current.startX - e.changedTouches[0].clientX;
        touchRef.current.active = false;

        let targetIndex = activeProjectRef.current;
        if (dx > 40 && targetIndex < projectDetails.length - 1) {
            targetIndex += 1;
        } else if (dx < -40 && targetIndex > 0) {
            targetIndex -= 1;
        }

        const targetEl = imageRefs.current[targetIndex];
        if (targetEl) {
            const targetLeft = targetEl.offsetLeft - (container.clientWidth - targetEl.offsetWidth) / 2;
            container.scrollTo({ left: targetLeft, behavior: "smooth" });
        }
    };

    const active = projectDetails[activeProject];

    return (
        <main
            ref={containerRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="flex flex-col lg:flex-row min-h-screen px-5 sm:px-10 lg:pl-72 lg:pr-10 xl:pl-80 xl:pr-12 2xl:px-85 overflow-x-hidden lg:overflow-x-visible"
        >

            {/* LEFT — Scrollable images column (horizontal on mobile, vertical on desktop) */}
            <div className="lg:flex-1 flex flex-col">

                {/* Title — in line with mobile hamburger icon (pt-4), sticky on desktop */}
                <h1
                    className="title-text font-medium pt-5 pb-6 lg:sticky lg:top-10 lg:pt-10 lg:pb-60 z-0"
                    style={{
                        fontSize: "clamp(2.25rem, 6vw, 5rem)",
                        lineHeight: 1,
                    }}
                >
                    MY{" "}
                    <span className="text-(--accent-color)">BUILDS</span>
                </h1>

                {/* Images — horizontal scroll on mobile, vertical scroll beneath sticky title on desktop */}
                <div
                    ref={scrollTrackRef}
                    onScroll={handleHorizontalScroll}
                    className="flex flex-row lg:flex-col gap-12 sm:gap-16 lg:gap-0 overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory lg:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-4 lg:pb-0"
                >
                    {projectDetails.map((project, i) => {
                        const isLast = i === projectDetails.length - 1;
                        return (
                            <div
                                key={project.slug}
                                ref={(el) => { imageRefs.current[i] = el; }}
                                className={isLast
                                    ? "w-full shrink-0 snap-center lg:min-h-screen lg:flex lg:items-center"
                                    : "w-full shrink-0 snap-center lg:mb-[70vh]"}
                            >
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="block w-full overflow-hidden rounded-xl shadow-lg cursor-pointer"
                                >
                                    <img
                                        src={project.images[0]}
                                        alt={project.title}
                                        className="w-full object-cover aspect-video"
                                        style={{ transition: "transform 600ms cubic-bezier(0.25,0.46,0.45,0.94)" }}
                                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                                    />
                                </Link>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* RIGHT / BOTTOM — Info panel (GSAP animated on both mobile horizontal scroll & desktop vertical scroll) */}
            <div
                ref={rightPanelRef}
                className="flex flex-col justify-start lg:justify-center lg:sticky lg:top-0 lg:h-screen w-full lg:w-[400px] xl:w-[480px] 2xl:w-[650px] shrink-0 pt-4 pb-10 lg:py-0 lg:pl-10 lg:pr-8 2xl:pr-16"
            >
                {/* Title */}
                <h2
                    ref={titleRef}
                    className="title-text font-medium leading-tight"
                    style={{ fontSize: "clamp(1.5rem, 3vw, 3rem)" }}
                >
                    {active.title}
                </h2>

                {/* Category */}
                <p ref={categoryRef} className="para-text mt-1 lg:mt-2 text-xs lg:text-sm opacity-50 tracking-wide">
                    {active.category}
                </p>

                {/* Description */}
                <div ref={descRef} className="para-text mt-3 lg:mt-6 text-xs sm:text-sm lg:text-[0.95rem] leading-relaxed lg:leading-7 opacity-80">
                    {Array.isArray(active.description)
                        ? active.description.map((para, idx) => (
                            <p key={idx} className={idx > 0 ? "mt-2 lg:mt-3" : ""}>{para}</p>
                        ))
                        : <p>{active.description}</p>}
                </div>

                {/* Tech stack */}
                <div ref={stackRef} className="mt-4 lg:mt-8">
                    <p className="para-text w-full text-sm lg:text-md pb-0.5 inline-block border-b border-(--accent-color) mb-2 lg:mb-3">
                        Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5 lg:gap-2">
                        {active.techStack.map((tech) => (
                            <span
                                key={tech}
                                className="para-text text-xs lg:text-sm px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full border border-(--accent-color)"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

            </div>

        </main>
    );
}