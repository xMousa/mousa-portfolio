"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxBackground() {
    const bgRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(".parallax-shape", {
                yPercent: -50,
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1
                }
            });

            gsap.to(".parallax-shape-slow", {
                yPercent: -30,
                ease: "none",
                scrollTrigger: {
                    trigger: document.body,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1
                }
            });
        }, bgRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={bgRef} className="fixed inset-0 z-0 pointer-events-none overflow-hidden">

            {/* Large blur shapes */}
            <div className="parallax-shape absolute top-[20%] right-[10%] w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[100px]" />
            <div className="parallax-shape-slow absolute top-[60%] left-[5%] w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[80px]" />
            <div className="parallax-shape absolute top-[10%] left-[30%] w-[300px] h-[300px] bg-cyan-900/10 rounded-full blur-[60px]" />

            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />
        </div>
    );
}
