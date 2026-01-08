"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const lines = [
    { text: "> initializing system...", color: "text-gray-400", delay: 0 },
    { text: "> loading profile...", color: "text-gray-400", delay: 800 },
    { text: "> whoami", color: "text-green-400", delay: 1800 },
    { text: "  Stubborn Problem Solver.", color: "text-white", delay: 2800 },
    { text: "> connect mousa.my", color: "text-green-400", delay: 3800 },
    { text: "  Connected successfully.", color: "text-cyan-400", delay: 4800 },
    { text: "  Talk with me.", color: "text-purple-400", delay: 5800 },
    { text: "> status", color: "text-green-400", delay: 6800 },
    { text: "  [################****] 85% Caffeinated", color: "text-cyan-400", delay: 7800 },
    { text: "> ready to code.", color: "text-purple-400", delay: 8800 },
];

export default function Terminal() {
    const [displayedLines, setDisplayedLines] = useState<typeof lines>([]);
    const containerRef = useRef(null);

    useEffect(() => {
        let timeouts: NodeJS.Timeout[] = [];

        lines.forEach((line, index) => {
            const timeout = setTimeout(() => {
                setDisplayedLines((prev) => [...prev, line]);
                // Scroll to bottom
                if (containerRef.current) {
                    // @ts-ignore
                    containerRef.current.scrollTop = containerRef.current.scrollHeight;
                }
            }, line.delay);
            timeouts.push(timeout);
        });

        return () => timeouts.forEach((t) => clearTimeout(t));
    }, []);

    return (
        <div className="w-full max-w-lg mx-auto bg-[#0f0728] rounded-xl overflow-hidden border border-white/10 shadow-2xl font-mono text-sm shadow-purple-900/20 backdrop-blur-sm opacity-90 hover:opacity-100 transition-opacity duration-300">
            {/* Header */}
            <div className="bg-[#1e1b4b] px-4 py-2 flex items-center gap-2 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <div className="flex-1 text-center text-xs text-gray-500 font-medium">ahmed@portfolio:~</div>
            </div>

            {/* Body */}
            <div ref={containerRef} className="p-6 h-64 overflow-y-auto custom-scrollbar flex flex-col gap-2">
                {displayedLines.map((line, i) => (
                    <div key={i} className={`${line.color} font-mono animate-fade-in`}>
                        {line.text}
                    </div>
                ))}
                <div className="text-green-400 animate-pulse">_</div>
            </div>
        </div>
    );
}
