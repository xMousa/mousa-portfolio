"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        // Use GSAP quickTo for high performance mouse following with some lag/smoothing
        const xTo = gsap.quickTo(cursor, "x", { duration: 0.8, ease: "power3", overwrite: "auto" });
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.8, ease: "power3", overwrite: "auto" });

        const moveShape = (e: MouseEvent) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };

        window.addEventListener("mousemove", moveShape);
        return () => window.removeEventListener("mousemove", moveShape);
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none z-0 -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
        />
    );
}
