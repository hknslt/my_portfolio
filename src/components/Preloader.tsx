import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
    const [progress, setProgress] = useState(0);
    const [loadingText, setLoadingText] = useState("");

    const processes = [
        "Sistem çekirdeği başlatılıyor...",
        "Bağlanıyor: Flutter_Engine_v3.2...",
        "Derleniyor: React_Virtual_DOM...",
        "Şifre Çözülüyor: Capri_ERP_Protocol...",
        "AI Modeli: SnapSheet_Vision aktif...",
        "Veritabanı: Firebase_Node bağlanıyor...",
        "Güvenlik Duvarı: Atlandı...",
        "HIKMET_HAKAN_SALT.EXE Başlatılıyor...",
        "Sistem Çevrimiçi."
    ];

    useEffect(() => {
        let currentProgress = 0;

        const interval = setInterval(() => {
            currentProgress += Math.floor(Math.random() * 12) + 2;

            if (currentProgress >= 100) {
                currentProgress = 100;
                clearInterval(interval);
                setTimeout(() => onComplete(), 800);
            }

            setProgress(currentProgress);

            const processIndex = Math.min(
                Math.floor((currentProgress / 100) * processes.length),
                processes.length - 1
            );
            setLoadingText(processes[processIndex]);

        }, 120);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: "-100%", filter: "blur(20px)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[99999] bg-[#030014] flex flex-col justify-center items-center p-6 overflow-hidden"
        >
            {/* Arka Planda Nefes Alan Mor/Turkuaz Işıklar (Site temasına uygun) */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-primary/20 blur-[150px] rounded-full pointer-events-none"
            />

            <div className="w-full max-w-xl relative z-10 flex flex-col gap-8">

                {/* Yüzdelik Kısım (Modern ve Minimalist) */}
                <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                        <span className="text-xs font-mono text-slate-500 tracking-[0.3em] uppercase mb-2">
                            System_Boot
                        </span>
                        <span className="text-sm font-mono text-secondary animate-pulse">
                            [ {loadingText} ]
                        </span>
                    </div>

                    <span className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
                        {progress}<span className="text-3xl text-primary font-light">%</span>
                    </span>
                </div>

                {/* Modern İlerleme Çubuğu (Glow Bar) */}
                <div className="relative w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary"
                        style={{ width: `${progress}%` }}
                        layout
                    />
                    {/* Çubuğun ucundaki parlama efekti */}
                    <motion.div
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full blur-[4px] opacity-70"
                        style={{ left: `calc(${progress}% - 8px)` }}
                        layout
                    />
                </div>

                {/* Yükleme Bittiğinde Çıkan Zarif Mesaj */}
                {progress === 100 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono tracking-widest">
                            ERİŞİM ONAYLANDI
                        </span>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};