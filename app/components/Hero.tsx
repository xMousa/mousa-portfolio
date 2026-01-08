"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Terminal from "./Terminal";
import { Github, Instagram } from "lucide-react";

export default function Hero() {
    const comp = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const isMobile = window.innerWidth < 1024;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: comp.current,
                    start: "top top",
                    end: "+=150%",
                    pin: true,
                    scrub: 1.5,
                }
            });

            // Initial States
            gsap.set(".hero-content-final", { autoAlpha: 0, y: 50 });
            gsap.set(".avatar-final", { autoAlpha: 0, x: isMobile ? 0 : 200, y: isMobile ? 100 : 0, scale: 0.5 });
            gsap.set(".terminal-reveal", { autoAlpha: 0, y: 30 });
            gsap.set(".intro-title", { scale: 1, autoAlpha: 1 });

            // 1. SEQUENCE: Giant Title Explodes
            tl.to(".intro-title", {
                scale: isMobile ? 3 : 5,
                opacity: 0,
                filter: "blur(20px)",
                duration: 1,
                ease: "power2.inOut"
            })
                // 2. Avatar Swoops In
                .to(".avatar-final", {
                    autoAlpha: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    duration: 1,
                    ease: "back.out(1.2)"
                }, "-=0.8")
                // 3. Text Content Rises
                .to(".hero-content-final", {
                    autoAlpha: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power2.out"
                }, "-=0.6")
                // 4. Terminal Reveal
                .to(".terminal-reveal", {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out"
                }, "-=0.4");

            // Autonomous Floating
            gsap.to(".avatar-final-inner", {
                y: 15,
                rotation: 2,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

        }, comp);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={comp} id="home" className="relative min-h-screen overflow-hidden bg-[#020617] flex items-center">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-72 md:w-[500px] h-72 md:h-[500px] bg-purple-600/20 rounded-full blur-[80px] md:blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-72 md:w-[500px] h-72 md:h-[500px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse-slow" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.05]" />
            </div>

            <div className="container relative z-10 mx-auto px-6 h-full flex flex-col justify-center items-center py-20 lg:py-0">

                {/* STAGE 1: THE INTRO TITLE */}
                <div className="intro-title absolute z-20 text-center w-full px-4">
                    <h1 className="text-[15vw] md:text-9xl font-bold font-heading tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 leading-tight">
                        AHMED<br className="md:hidden" /> MOUSA
                    </h1>
                    <div className="mt-4 inline-block px-6 py-2 md:px-8 md:py-3 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg shadow-xl">
                        <p className="text-sm md:text-2xl text-primary tracking-[0.2em] uppercase font-bold">Software Engineer</p>
                    </div>
                </div>

                {/* STAGE 2: THE FINAL CONTENT LAYOUT */}
                <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* RIGHT: Avatar (On mobile it appears above text initially during staging, but stacks below in order-2) */}
                    <div className="avatar-final order-1 lg:order-2 flex justify-center lg:justify-end perspective-1000">
                        <div className="avatar-final-inner relative w-56 h-56 md:w-80 md:h-80 lg:w-96 lg:h-96">
                            {/* Glowing Rings */}
                            <div className="absolute inset-0 rounded-full border-2 border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.1)] animate-spin-slow-reverse" />
                            <div className="absolute inset-3 md:inset-4 rounded-full border border-primary/20 shadow-[0_0_30px_rgba(168,85,247,0.2)] animate-spin-slow" />

                            {/* Image Mask */}
                            <div className="absolute inset-6 md:inset-8 rounded-full overflow-hidden border-2 md:border-4 border-white/5 bg-gradient-to-b from-white/10 to-transparent backdrop-blur-sm z-10">
                                <img
                                    src="/head.png"
                                    alt="Ahmed Tarek Mousa"
                                    className="w-full h-full object-cover scale-110"
                                />
                            </div>

                            {/* Floating Badges */}
                            <div className="floating-badge absolute -right-2 top-6 md:-right-4 md:top-10 bg-white/5 backdrop-blur-sm border border-white/10 p-2 md:p-3 rounded-xl md:rounded-2xl rotate-12 shadow-xl z-20">
                                <img src="/TypeScript3D.png" alt="TypeScript" className="w-8 h-8 md:w-12 md:h-12 object-contain" />
                            </div>
                            <div className="floating-badge absolute -left-2 bottom-6 md:-left-4 md:bottom-10 bg-white/5 backdrop-blur-sm border border-white/10 p-2 md:p-3 rounded-xl md:rounded-2xl -rotate-12 shadow-xl z-20">
                                <img src="/JavaScript3D.png" alt="JavaScript" className="w-8 h-8 md:w-12 md:h-12 object-contain" />
                            </div>
                        </div>
                    </div>

                    {/* LEFT: Text Content */}
                    <div className="hero-content-final order-2 lg:order-1 text-center lg:text-left">
                        <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6 md:mb-8">
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                <span className="text-emerald-400 text-[10px] md:text-xs font-semibold tracking-wide uppercase">Available</span>
                            </div>

                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                                <span className="text-gray-300 text-[10px] md:text-xs font-medium uppercase">Renx <span className="text-primary font-bold">Partner</span></span>
                            </div>
                        </div>

                        <h2 className="text-3xl md:text-6xl font-bold mb-4 md:mb-6 font-heading leading-tight text-white">
                            Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Digital</span> <br />
                            Experiences
                        </h2>

                        <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                            I transform complex problems into beautiful, accessible, and high-performance web applications.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
                            <a href="#projects" className="w-full sm:w-auto px-8 py-3 bg-white text-black font-bold rounded-lg hover:scale-105 transition-all text-center">
                                See My Work
                            </a>

                            <div className="flex items-center gap-4">
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                                    <Github className="w-5 h-5" />
                                </a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                                    <Instagram className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Terminal Integration */}
                        <div className="terminal-reveal w-full max-w-lg mx-auto lg:mx-0">
                            <Terminal />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
