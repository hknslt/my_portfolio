import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { MouseLines } from './MouseLines';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]);
  const glareX = useTransform(springX, [-0.5, 0.5], [100, -100]);
  const glareY = useTransform(springY, [-0.5, 0.5], [100, -100]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section ref={containerRef} className="min-h-screen flex flex-col md:flex-row justify-center items-center relative px-6 md:px-20 max-w-7xl mx-auto z-10 overflow-hidden perspective-1000">
      <div className="absolute inset-0 z-0">
        <MouseLines />
      </div>

      {/* SOL TARAF: Güçlü Tipografi ve Manyetik Butonlar */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 relative z-20 w-full md:pr-10"
      >
        <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-bold mb-6 tracking-tighter leading-[1.1]">
          HAKAN <br />
          <span className="relative inline-block mt-2">
            <span className="absolute -inset-2 bg-gradient-to-r from-primary/30 to-secondary/30 blur-2xl"></span>
            <span className="relative bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              SALT.
            </span>
          </span>
        </h1>

        <p className="text-slate-400 max-w-xl text-lg md:text-xl leading-relaxed font-light mb-10 border-l-2 border-primary/50 pl-6">
          "Bir bilgisayar mühendisi sadece kod yazmaz; problemleri çözer, sistemleri tasarlar ve geleceği inşa eder." <br /> <br />
          <span className="text-slate-300 font-medium">Full-Stack Geliştirici & Sistem Mimarı.</span>
        </p>

        <div className="flex flex-wrap gap-6">
          {/* İletişim Butonu (Çalışan href eklendi) */}
          <a href="#contact" className="relative group px-8 py-4 bg-white text-black rounded-full font-bold transition-all overflow-hidden inline-block cursor-pointer">
            <span className="relative z-10 flex items-center gap-2">
              Birlikte Çalışalım <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-10 transition-opacity"></div>
          </a>

          {/* Projeler Butonu (Çalışan href eklendi) */}
          <a href="#projects" className="px-8 py-4 border border-white/10 rounded-full font-bold hover:bg-white/5 hover:border-white/30 transition-all font-mono text-sm flex items-center cursor-pointer">
            &lt;Projeler /&gt;
          </a>
        </div>
      </motion.div>

      {/* SAĞ TARAF: 3D Holografik Terminal / IDE */}
      <motion.div
        className="flex-1 w-full mt-16 md:mt-0 hidden md:flex justify-center items-center relative"
        style={{ perspective: 1000 }}
      >
        <motion.div
          style={{ x: useTransform(springX, [-0.5, 0.5], [50, -50]), y: useTransform(springY, [-0.5, 0.5], [50, -50]) }}
          className="absolute w-[120%] h-[120%] bg-gradient-to-br from-primary/20 to-secondary/20 blur-[100px] rounded-full -z-10 pointer-events-none"
        />

        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="w-full max-w-lg relative"
        >
          <div className="relative rounded-2xl overflow-hidden bg-[#0a0a0f]/80 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">

            <motion.div
              className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay z-20"
              style={{
                background: useTransform(
                  [glareX, glareY],
                  ([x, y]) => `radial-gradient(circle at calc(50% + ${x}px) calc(50% + ${y}px), rgba(255,255,255,0.8) 0%, transparent 50%)`
                )
              }}
            />

            <div className="h-10 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2 relative z-10">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              <span className="absolute left-1/2 -translate-x-1/2 text-xs font-mono text-slate-500">hakan_salt.py</span>
            </div>

            <div className="p-6 font-mono text-sm leading-relaxed overflow-hidden relative z-10">
              <div className="flex gap-4">
                <div className="flex flex-col text-slate-700 select-none">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => <span key={n}>{n}</span>)}
                </div>
                <div className="flex-1 text-slate-300">
                  <p><span className="text-pink-500">class</span> <span className="text-green-400">SoftwareEngineer</span>:</p>
                  <p className="ml-4"><span className="text-pink-500">def</span> <span className="text-blue-400">__init__</span>(<span className="text-orange-400">self</span>):</p>
                  <p className="ml-8"><span className="text-orange-400">self</span>.name <span className="text-pink-500">=</span> <span className="text-yellow-300">"Hikmet Hakan Salt"</span></p>
                  <p className="ml-8"><span className="text-orange-400">self</span>.role <span className="text-pink-500">=</span> <span className="text-yellow-300">"System Architect"</span></p>
                  <p className="ml-8"><span className="text-orange-400">self</span>.stack <span className="text-pink-500">=</span> [<span className="text-yellow-300">"Flutter"</span>, <span className="text-yellow-300">"React"</span>, <span className="text-yellow-300">"Python"</span>]</p>
                  <br />
                  <p className="ml-4"><span className="text-pink-500">def</span> <span className="text-blue-400">execute</span>(<span className="text-orange-400">self</span>):</p>
                  <p className="ml-8"><span className="text-pink-500">return</span> <span className="text-yellow-300">"Turning coffee into robust code."</span></p>
                </div>
              </div>

              <motion.div
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-2 h-4 bg-primary inline-block absolute bottom-[26px] left-[320px]"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};