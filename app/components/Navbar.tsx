"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

// Helper for magnetic effect
const MagneticButton = ({ children, href, className = "" }: { children: React.ReactNode, href: string, className?: string }) => {
    const btnRef = useRef<HTMLAnchorElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        const btn = btnRef.current;
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);
        gsap.to(btn, { x: x * 0.2, y: y * 0.2, duration: 0.3, ease: "power2.out" });
    };

    const handleMouseLeave = () => {
        gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    };

    return (
        <a
            ref={btnRef}
            href={href}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-sm font-medium transition-all inline-block ${className}`}
        >
            {children}
        </a>
    );
};

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

    return (
        <>
            <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${scrolled ? "bg-[#020617]/80 backdrop-blur-md py-4 border-b border-white/5" : "py-6 bg-transparent"}`}>
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <div className="text-2xl font-bold font-heading">
                        <span className="text-white">Ahmed</span>
                        <span className="text-primary">.M</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <MagneticButton href="#contact" className="hidden sm:inline-block">Let's Talk</MagneticButton>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden relative z-[110] w-10 h-10 flex flex-col items-center justify-center group"
                            aria-label="Toggle Menu"
                        >
                            <div className="flex flex-col gap-1.5 items-end">
                                <span className={`h-0.5 bg-white transition-all duration-300 rounded-full ${isOpen ? "w-8 rotate-45 translate-y-2" : "w-8"}`} />
                                <span className={`h-0.5 bg-white transition-all duration-300 rounded-full ${isOpen ? "opacity-0 w-0" : "w-6"}`} />
                                <span className={`h-0.5 bg-white transition-all duration-300 rounded-full ${isOpen ? "w-8 -rotate-45 -translate-y-2" : "w-4"}`} />
                            </div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar */}
            <div className={`fixed inset-0 z-[90] lg:hidden transition-all duration-500 overflow-hidden ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
                <div
                    className={`absolute inset-0 bg-[#020617]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-all duration-500 ${isOpen ? "opacity-100" : "opacity-0 invisible"}`}
                >
                    {navLinks.map((item, i) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={() => setIsOpen(false)}
                            className={`text-4xl font-bold text-white hover:text-primary transition-all transform ${isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            {item}
                        </a>
                    ))}
                    <div className={`mt-8 transition-all duration-500 delay-500 transform ${isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                        <MagneticButton href="#contact" className="!px-12 !py-4 text-xl">Let's Talk</MagneticButton>
                    </div>
                </div>
            </div>
        </>
    );
}
