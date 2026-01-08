"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const container = useRef(null);
    const textRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const isMobile = window.innerWidth < 1024;

            if (isMobile) {
                // Mobile Animation: Simple Fade Up
                gsap.from(".about-content-mobile", {
                    scrollTrigger: {
                        trigger: container.current,
                        start: "top 80%",
                    },
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power2.out"
                });
            } else {
                // Desktop Animation: Pinned Split View
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: container.current,
                        start: "top top",
                        end: "+=200%",
                        pin: true,
                        scrub: 1,
                    }
                });

                tl.from(".about-char", {
                    y: 100,
                    opacity: 0,
                    rotate: 10,
                    stagger: 0.05,
                    ease: "back.out",
                    duration: 1
                })
                    .to(".about-text-container", {
                        xPercent: 30,
                        scale: 0.8,
                        duration: 1,
                        ease: "power2.inOut"
                    }, "+=0.5")
                    .from(".about-image", {
                        xPercent: -100,
                        opacity: 0,
                        scale: 0.8,
                        duration: 1,
                        ease: "power2.inOut"
                    }, "<");
            }

        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} id="about" className="min-h-screen bg-[#020617] flex items-center justify-center relative overflow-hidden py-24 lg:py-0">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 to-transparent pointer-events-none" />

            {/* Desktop Layout (Hidden on Mobile) */}
            <div className="hidden lg:flex container mx-auto px-6 relative z-10 items-center justify-center h-full">
                <div className="about-image absolute left-[10%] w-[30vw] h-[60vh] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                    <img src="/head.png" alt="About Ahmed" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-6 left-6 text-white text-left">
                        <h3 className="text-2xl font-bold">Ahmed Tarek Mousa</h3>
                        <p className="text-primary font-medium text-sm">Full-Stack Developer</p>
                    </div>
                </div>

                <div className="about-text-container text-center max-w-4xl mx-auto">
                    <h2 className="text-sm font-bold tracking-widest text-primary mb-8 uppercase">About Me</h2>
                    <div className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight flex flex-wrap justify-center gap-x-3 gap-y-2">
                        {"Coding is my craft, and the web is my canvas.".split(" ").map((word, i) => (
                            <span key={i} className="inline-block overflow-hidden">
                                <span className="about-char inline-block">{word}</span>
                            </span>
                        ))}
                    </div>
                    <p className="mt-12 text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto opacity-80 about-char">
                        I don't just write code; I architect digital solutions that breathe. From pixel-perfect frontends to robust backends, I bring a unique blend of creative vision and technical precision to every project.
                    </p>
                </div>
            </div>

            {/* Mobile Layout (Hidden on Large Screens) */}
            <div className="lg:hidden container mx-auto px-6 relative z-10 h-full flex flex-col items-center">
                <div className="about-content-mobile text-center mb-12">
                    <h2 className="text-primary text-sm font-bold tracking-widest uppercase mb-4">About Me</h2>
                    <h3 className="text-4xl font-bold text-white mb-6 leading-tight">
                        Coding is my craft, <br /> and the web is my canvas.
                    </h3>
                </div>

                <div className="about-content-mobile w-full aspect-square max-w-[300px] mb-12 rounded-2xl overflow-hidden border border-white/10 relative">
                    <img src="/head.png" alt="Ahmed" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="about-content-mobile text-center">
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        I don't just write code; I architect digital solutions that breathe. From pixel-perfect frontends to robust backends.
                    </p>
                    <div className="flex flex-col gap-4 items-center">
                        <div className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 w-full">
                            <p className="text-white font-bold">Ahmed Tarek Mousa</p>
                            <p className="text-primary text-sm mt-1">Full-Stack Developer</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}