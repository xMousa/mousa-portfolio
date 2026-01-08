"use client";

import { useLayoutEffect, useCallback } from "react";
import gsap from "gsap";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    useLayoutEffect(() => {
        // A simple smooth scroll effect for standard scrolling
        // For more complex smooth scrolling, we might typically use Lenis, 
        // but since we are sticking to GSAP/standard solutions without extra large deps if possible:

        const ctx = gsap.context(() => {
            // We can interact with scroll here if we want global scroll effects
        });

        return () => ctx.revert();
    }, []);

    return <>{children}</>;
}
