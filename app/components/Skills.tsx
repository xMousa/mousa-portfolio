"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Global, Data, Mobile, CloudConnection, Brush, Cpu } from "iconsax-react";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
    {
        title: "Frontend & UI",
        icon: <Global size="32" variant="Bulk" />,
        skills: ["React", "Next.js", "TypeScript", "TailwindCSS", "GSAP", "Three.js", "Framer Motion", "Redux"],
        color: "bg-blue-500"
    },
    {
        title: "Backend & API",
        icon: <Data size="32" variant="Bulk" />,
        skills: ["Node.js", "Python", "Django", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "GraphQL"],
        color: "bg-emerald-500"
    },
    {
        title: "Mobile & Native",
        icon: <Mobile size="32" variant="Bulk" />,
        skills: ["Flutter", "Dart", "React Native", "Expo", "iOS Swift", "Android Kotlin"],
        color: "bg-purple-500"
    },
    {
        title: "DevOps & Cloud",
        icon: <CloudConnection size="32" variant="Bulk" />,
        skills: ["Docker", "Kubernetes", "AWS", "Vercel", "CI/CD", "Nginx", "Linux"],
        color: "bg-orange-500"
    },
    {
        title: "Design & Tools",
        icon: <Brush size="32" variant="Bulk" />,
        skills: ["Figma", "Adobe XD", "Git", "Jira", "VS Code", "Postman"],
        color: "bg-pink-500"
    }
];

export default function Skills() {
    const container = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Card Entrance
            gsap.from(".bento-card", {
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                },
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "power3.out",
            });

            // Floating Icons (Continuous)
            gsap.to(".skill-icon", {
                y: -5,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: {
                    amount: 1,
                    from: "random"
                }
            });

            // Staggered Pills Entrance
            gsap.from(".skill-pill", {
                scrollTrigger: {
                    trigger: ".bento-card",
                    start: "top 85%",
                },
                scale: 0,
                opacity: 0,
                duration: 0.5,
                stagger: 0.02,
                ease: "back.out(1.7)"
            });

        }, container);
        return () => ctx.revert();
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    };

    return (
        <section ref={container} id="skills" className="py-24 relative z-10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white font-heading mb-4">
                            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Stacks</span>
                        </h2>
                        <p className="text-gray-400 max-w-md">
                            A curated collection of my most used tools and technologies.
                        </p>
                    </div>

                    {/* Decorative CPU icon/stat */}
                    <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                        <Cpu className="w-5 h-5 text-primary" />
                        <span className="text-sm font-mono text-gray-300">System Status: Online</span>
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((cat, index) => (
                        <div
                            key={index}
                            onMouseMove={handleMouseMove}
                            className="bento-card group relative flex flex-col p-6 bg-[#0f0728]/60 backdrop-blur-xl border border-white/5 rounded-3xl hover:border-white/20 transition-all duration-300 overflow-hidden hover:shadow-2xl hover:-translate-y-2"
                        >
                            {/* Spotlight Gradient */}
                            <div
                                className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                                style={{
                                    background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.06), transparent 40%)`
                                }}
                            />

                            <div className={`relative z-10 w-12 h-12 rounded-2xl ${cat.color} bg-opacity-10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                <div className={`skill-icon ${cat.color.replace("bg-", "text-")} transform transition-transform`}>
                                    {cat.icon}
                                </div>
                            </div>

                            <h3 className="relative z-10 text-xl font-bold text-white mb-4">{cat.title}</h3>

                            <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
                                {cat.skills.map((skill, i) => (
                                    <span key={i} className="skill-pill px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-xs text-gray-400 group-hover:text-white group-hover:bg-white/10 transition-colors">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
