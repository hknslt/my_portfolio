import { useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import { motion, AnimatePresence } from 'framer-motion';
import { Background } from './components/Background';
import { Hero } from './components/Hero';
import { Stack } from './components/Stack';
import { Projects } from './components/Projects';
import { CV } from './components/CV';
import { Contact } from './components/Contact';
import { Preloader } from './components/Preloader';

// YENİ EKLENEN BİLEŞENLER
import { ScrollProgress } from './components/ScrollProgress';
import { TerminalCLI } from './components/TerminalCLI';
import { GithubGraph } from './components/GithubGraph';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [easterEgg, setEasterEgg] = useState(false);

  // Smooth Scroll Kurulumu
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // Easter Egg (Sürpriz Yumurta) Dinleyicisi
  useEffect(() => {
    let keys = '';
    const handleKeyDown = (e: KeyboardEvent) => {
      keys += e.key.toLowerCase();
      // Son 10 tuşu hafızada tut
      if (keys.length > 10) keys = keys.slice(-10);

      if (keys.includes('matrix')) {
        setEasterEgg(true);
        keys = ''; // Sıfırla
        setTimeout(() => setEasterEgg(false), 8000); // 8 saniye sonra normale dön
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <AnimatePresence>
        {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}
      </AnimatePresence>

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 1 }}
        // Easter Egg tetiklendiğinde tüm siteye yeşil bir matrix tonu atar
        className={`relative selection:bg-primary/30 min-h-screen transition-all duration-1000 ${easterEgg ? 'hue-rotate-[120deg] contrast-125' : ''}`}
      >
        <Background />

        {/* YENİ: Okuma Çubuğu */}
        <ScrollProgress />

        {/* YENİ: Terminal Butonu ve Ekranı */}
        <TerminalCLI />

        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: isLoaded ? 0 : -100, opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
          className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl px-6 py-4 flex justify-between items-center backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
        >
          <div className="font-mono font-bold text-lg tracking-tighter flex items-center gap-2 group cursor-pointer">
            <span className="text-primary group-hover:rotate-180 transition-transform duration-500">✦</span>
            <span className="group-hover:text-primary transition-colors duration-300">DEV_LAB</span>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <a href="#projects" className="relative group hover:text-white transition-colors">Projeler<span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span></a>
            <a href="#cv" className="relative group hover:text-white transition-colors">Özgeçmiş<span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span></a>
            <a href="#contact" className="relative group hover:text-white transition-colors">İletişim<span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span></a>
          </div>

          <div className="flex items-center gap-6">
            <a href="#contact" className="px-5 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)]">
              İletişime Geç
            </a>
          </div>
        </motion.nav>

        <Hero />
        <Stack />
        <Projects />
        <CV />

        {/* YENİ: GitHub Etkinlik Grafiği */}
        <GithubGraph />

        <Contact />

        <footer className="py-12 border-t border-white/5 text-center text-slate-500 font-mono text-xs relative z-10 bg-[#030014]">
          <p>CONSOLE.LOG("BÜTÜN HAKLARI SAKLIDIR © {new Date().getFullYear()}");</p>
        </footer>
      </motion.main>
    </>
  );
}

export default App;