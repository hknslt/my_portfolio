import { motion } from 'framer-motion';

// Teknolojileri iki farklı gruba ayırıyoruz ki iki şerit yapabilelim
const techStackTop = [
    "React", "TypeScript", "Python", "Flutter", "Firebase", "Node.js"
];

const techStackBottom = [
    "Electron", "Windows App", "Mobile Game", "TailwindCSS", "PostgreSQL", "Git"
];

export const Stack = () => {
    return (
        <section className="py-24 border-y border-white/5 bg-[#030014] relative z-10 overflow-hidden flex flex-col gap-8">
            {/* Sağ ve Sol Kararma Efektleri (Yazıların yavaşça kaybolması için) */}
            <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 z-20 bg-gradient-to-r from-[#030014] to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 z-20 bg-gradient-to-l from-[#030014] to-transparent pointer-events-none" />

            {/* ÜST ŞERİT - Sola Kayar */}
            <motion.div
                className="flex gap-12 whitespace-nowrap"
                animate={{ x: [0, -2000] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 35 }}
            >
                {[...techStackTop, ...techStackTop, ...techStackTop, ...techStackTop].map((tech, i) => (
                    <div key={i} className="flex items-center gap-12 group cursor-crosshair">
                        <span
                            className="text-5xl md:text-7xl font-black text-transparent group-hover:text-primary transition-colors duration-500"
                            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.15)' }}
                        >
                            {tech}
                        </span>
                        <span className="text-primary/30 text-3xl group-hover:text-primary transition-colors duration-500 animate-pulse">✦</span>
                    </div>
                ))}
            </motion.div>

            {/* ALT ŞERİT - Sağa Kayar */}
            <motion.div
                className="flex gap-12 whitespace-nowrap"
                animate={{ x: [-2000, 0] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 35 }}
            >
                {[...techStackBottom, ...techStackBottom, ...techStackBottom, ...techStackBottom].map((tech, i) => (
                    <div key={i} className="flex items-center gap-12 group cursor-crosshair">
                        <span
                            className="text-5xl md:text-7xl font-black text-transparent group-hover:text-secondary transition-colors duration-500"
                            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.15)' }}
                        >
                            {tech}
                        </span>
                        <span className="text-secondary/30 text-3xl group-hover:text-secondary transition-colors duration-500 animate-pulse">✦</span>
                    </div>
                ))}
            </motion.div>
        </section>
    );
};