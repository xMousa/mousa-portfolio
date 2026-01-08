"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExportSquare, ArrowRight, Code1, Monitor, Direct } from "iconsax-react";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        role: "Senior Full-Stack Developer",
        company: "Renx Team",
        period: "2024 - Present",
        description: "Leading the development of enterprise-grade web solutions. Architecting scalable microservices and mentoring junior developers.",
        color: "from-blue-500 to-cyan-500",
        icon: <Direct size="24" variant="Bulk" className="text-white" />
    },
    {
        role: "Full-Stack Developer",
        company: "Freelance",
        period: "2023 - 2024",
        description: "Developed high-performance web applications using Next.js and Python. Delivered 10+ projects for international clients with 100% satisfaction rate.",
        color: "from-purple-500 to-indigo-600",
        icon: <Code1 size="24" variant="Bulk" className="text-white" />
    },
    {
        role: "Frontend Engineer",
        company: "Tech Solutions",
        period: "2022 - 2023",
        description: "Led the frontend migration to React, improving site performance by 40%. Implemented a comprehensive design system used across 5 products.",
        color: "from-emerald-500 to-green-600",
        icon: <Monitor size="24" variant="Bulk" className="text-white" />
    }
];

export default function Projects() {
    const container = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".experience-card", {
                scrollTrigger: {
                    trigger: ".experience-section",
                    start: "top 85%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out",
            });

            gsap.from(".project-showcase", {
                scrollTrigger: {
                    trigger: ".projects-section",
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
            });

        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} id="projects" className="py-24 relative overflow-hidden z-10">
            {/* Background elements */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-x-1/2 pointer-events-none" />

            {/* Experience Section */}
            <div className="experience-section container mx-auto px-4 mb-32">
                <h2 className="text-3xl md:text-5xl font-bold mb-12 text-white font-heading">Work <span className="text-secondary">Experience</span></h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {experiences.map((exp, index) => (
                        <div key={index} className="experience-card group relative p-8 bg-[#0f0728]/80 backdrop-blur-md border border-white/5 rounded-3xl hover:border-white/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden">
                            <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${exp.color} opacity-[0.03] rounded-bl-[100px] transition-all duration-500 group-hover:opacity-10 group-hover:scale-110`} />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-2xl shadow-lg ring-1 ring-white/10 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                                        {exp.icon}
                                    </div>
                                    <span className="text-xs font-mono py-1 px-3 rounded-full bg-white/5 border border-white/10 text-gray-400 group-hover:text-white transition-colors">
                                        {exp.period}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                                    {exp.role}
                                </h3>
                                <p className="text-primary font-medium mb-4 text-sm">{exp.company}</p>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                                    {exp.description}
                                </p>

                                <div className="w-full h-px bg-white/5 mb-6 group-hover:bg-white/10 transition-colors" />

                                <button className="flex items-center gap-2 text-sm text-gray-400 font-medium hover:text-white transition-colors group/btn">
                                    Read more <ArrowRight size="16" className="transform group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Featured Project Section */}
            <div className="projects-section container mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-white font-heading">Featured <span className="text-accent">Project</span></h2>
                </div>

                <div className="project-showcase relative rounded-[2rem] bg-[#020617] border border-white/10 overflow-hidden group hover:shadow-[0_0_50px_rgba(124,58,237,0.15)] transition-all duration-500">
                    {/* Glossy Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-50 pointer-events-none" />

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                        {/* Content Side */}
                        <div className="lg:col-span-2 p-8 md:p-12 flex flex-col justify-center relative z-10 bg-[#0f0728]/50 backdrop-blur-sm lg:border-r border-white/5">
                            <div className="mb-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 border border-primary/30 rounded-full mb-4">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <span className="text-primary text-xs font-bold tracking-wider uppercase">Live Demo</span>
                                </div>
                                <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">SpaceX <br /> Dashboard</h3>
                            </div>

                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                A next-level data visualization platform for SpaceX launches. Real-time telemetry, predictive success models, and immersive 3D rocket views.
                            </p>

                            <div className="flex flex-wrap gap-2 mb-10">
                                {["React", "GraphQL", "D3.js", "Three.js", "Tailwind"].map((tag, i) => (
                                    <span key={i} className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-gray-300 font-mono">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <a href="#" className="flex-1 py-3 bg-white text-black text-center font-bold rounded-xl hover:scale-[1.02] transition-transform">
                                    View Project
                                </a>
                                <a href="#" className="flex-1 py-3 bg-white/5 border border-white/10 text-white text-center font-bold rounded-xl hover:bg-white/10 transition-colors">
                                    GitHub
                                </a>
                            </div>
                            <a href="#" className="inline-flex items-center gap-2 text-white font-medium hover:text-primary transition-colors group/link">
                                View Case Study <ExportSquare size="20" variant="Bulk" className="group-hover/link:-translate-y-1 group-hover/link:translate-x-0.5 transition-transform" />
                            </a>
                        </div>

                        {/* Image Side - Mac Window Style */}
                        <div className="lg:col-span-3 relative min-h-[400px] lg:min-h-full bg-[#0b041c] overflow-hidden group-hover:bg-[#130830] transition-colors duration-500 perspective-1000">

                            {/* Floating Background Elements */}
                            <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[80px] animate-pulse-slow" />

                            {/* Functional Browser Mockup */}
                            <div className="browser-mockup absolute top-12 left-12 right-0 bottom-0 bg-[#1e1b4b] rounded-tl-xl border-t border-l border-white/10 shadow-2xl transform translate-x-4 translate-y-4 rotate-1 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:rotate-0 transition-all duration-500 ease-out origin-bottom-right">
                                {/* Browser Header */}
                                <div className="h-10 bg-white/5 border-b border-white/5 flex items-center px-4 gap-2">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                                        <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                                        <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                                    </div>
                                    <div className="mx-auto w-1/2 h-5 bg-white/5 rounded-md" />
                                </div>

                                {/* Inner Content (Abstract UI) */}
                                <div className="p-8 grid grid-cols-2 gap-6 h-full opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="space-y-4">
                                        <div className="w-full h-32 bg-gradient-to-br from-white/10 to-transparent rounded-xl border border-white/5" />
                                        <div className="w-full h-16 bg-white/5 rounded-xl" />
                                        <div className="w-full h-16 bg-white/5 rounded-xl" />
                                    </div>
                                    <div className="space-y-4 pt-8">
                                        <div className="w-full h-48 bg-gradient-to-tr from-primary/20 to-transparent rounded-xl border border-white/5" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
