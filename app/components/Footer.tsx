export default function Footer() {
    return (
        <footer className="py-8 bg-[#020617] relative z-10 border-t border-white/5">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-gray-400 text-sm">
                    © {new Date().getFullYear()} <span className="text-white font-medium">Ahmed Tarek Mousa</span>.
                </div>

                <div className="flex items-center gap-6">
                    <p className="text-xs text-gray-600 font-mono">
                        Designed with <span className="text-red-500">♥</span> & <span className="text-primary">GSAP</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}
