"use client";

import { useRef, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { Sms, Send2 } from "iconsax-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
    const container = useRef(null);
    const [formState, setFormState] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".contact-title", {
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(".contact-card", {
                scrollTrigger: {
                    trigger: ".contact-grid",
                    start: "top 70%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out"
            });

            // Continuous float for icons
            gsap.to(".contact-icon", {
                y: -5,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 0.2
            });

        }, container);
        return () => ctx.revert();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate sending
        setTimeout(() => {
            setIsSubmitting(false);
            setFormState({ name: "", email: "", message: "" });
            alert("Message sent (simulation)!");
        }, 1500);
    };

    return (
        <section ref={container} id="contact" className="py-32 relative z-10 overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4">

                <div className="mb-12 md:mb-20 text-center">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-4 backdrop-blur-md">
                        Get in Touch
                    </span>
                    <h2 className="contact-title text-4xl md:text-7xl font-bold font-heading text-white mb-6">
                        Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Together</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed px-4 md:px-0">
                        Have a project in mind? Looking for a new team member?
                        Or just want to say hi? I'd love to hear from you.
                    </p>
                </div>

                <div className="contact-grid grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto items-start">

                    {/* Contact Info & Socials */}
                    <div className="contact-card space-y-8">
                        <div className="p-8 rounded-3xl bg-[#0f0728]/50 backdrop-blur-xl border border-white/5 hover:border-white/10 transition-colors">
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Details</h3>

                            <div className="space-y-6">
                                <a href="mailto:ahmed@renx.team" className="flex items-center gap-4 group">
                                    <div className="contact-icon p-4 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <Sms size="24" variant="Bulk" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Email Me</p>
                                        <p className="text-white text-lg font-medium group-hover:text-primary transition-colors">ahmed@renx.team</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="p-8 rounded-3xl bg-[#0f0728]/50 backdrop-blur-xl border border-white/5 hover:border-white/10 transition-colors">
                            <h3 className="text-2xl font-bold text-white mb-6">Connect</h3>
                            <div className="flex gap-4">
                                {[
                                    { icon: Github, link: "https://github.com", label: "GitHub" },
                                    { icon: Linkedin, link: "https://linkedin.com", label: "LinkedIn" },
                                    { icon: Instagram, link: "https://instagram.com", label: "Instagram" }
                                ].map((Social, i) => (
                                    <a
                                        key={i}
                                        href={Social.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="contact-icon p-4 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10 hover:text-white hover:scale-110 transition-all duration-300"
                                        aria-label={Social.label}
                                    >
                                        <Social.icon size={24} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form onSubmit={handleSubmit} className="contact-card p-8 md:p-10 rounded-3xl bg-[#0f0728] border border-white/10 relative overflow-hidden group">

                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                        <div className="relative z-10 space-y-6">
                            <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>

                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formState.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-medium placeholder:text-gray-600"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formState.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-medium placeholder:text-gray-600"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-medium placeholder:text-gray-600 resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Sending..." : (
                                    <>
                                        Send Message <Send2 size="20" variant="Bulk" className="stroke-[2.5]" />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </section>
    );
}
