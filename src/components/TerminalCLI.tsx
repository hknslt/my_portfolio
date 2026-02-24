import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X } from 'lucide-react';

export const TerminalCLI = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<{ cmd: string; output: string | React.ReactNode }[]>([
        {
            cmd: '',
            output: (
                <div className="text-slate-300">
                    <span className="text-primary font-bold">H.H.S. OS v2.4.1</span> - Güvenli Bağlantı Kuruldu.<br />
                    Sistem saatine göre oturum açıldı. Komutları listelemek için <span className="text-green-400 font-bold">help</span> yazın.
                </div>
            )
        }
    ]);
    const inputRef = useRef<HTMLInputElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);

    // Terminal açıldığında otomatik odaklan ve en alta kaydır
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [isOpen, history]);

    const handleCommand = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            const cmd = input.trim().toLowerCase();
            let output: string | React.ReactNode = '';

            // Terminal Komutları ve Yanıtları
            switch (cmd) {
                case 'help':
                    output = (
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                            <span className="text-green-400">whoami</span><span>Kimlik bilgilerini gösterir</span>
                            <span className="text-green-400">skills</span><span>Teknik yetkinlik haritası</span>
                            <span className="text-green-400">projects</span><span>Aktif dağıtımlar (Projeler)</span>
                            <span className="text-green-400">education</span><span>Akademik geçmiş</span>
                            <span className="text-green-400">contact</span><span>İletişim protokollerini başlatır</span>
                            <span className="text-green-400">clear</span><span>Terminali temizler</span>
                            <span className="text-green-400">exit</span><span>Terminal penceresini kapatır</span>
                            <span className="text-red-400">sudo</span><span>[GİZLİ] Yönetici erişimi</span>
                        </div>
                    );
                    break;

                case 'whoami':
                    output = 'Hikmet Hakan Salt.\nBilgisayar Mühendisi. Full-Stack Geliştirici.\nSistemleri sadece kodlayan değil, mimarisini inşa eden kişi.';
                    break;

                case 'skills':
                    output = (
                        <div className="text-slate-300">
                            <p><span className="text-primary font-bold">Frontend:</span> React, TailwindCSS</p>
                            <p><span className="text-secondary font-bold">Mobile/Desktop:</span> Flutter, Electron.js</p>
                            <p><span className="text-green-400 font-bold">Backend/AI:</span> C#, Python, Node.js, .NET Core, scikit-learn, OpenCV</p>
                            <p><span className="text-yellow-400 font-bold">Database:</span> PostgreSQL, Firebase, MSSQL, SQLite</p>
                            <p><span className="text-teal-400 font-bold">IoT:</span> ESP32, Arduino</p>
                        </div>
                    );
                    break;

                case 'projects':
                    output = (
                        <ul className="list-disc list-inside">
                            <li><span className="text-primary">Capri ERP:</span> Kapsamlı Stok & Sipariş Yönetimi (React/Flutter)</li>
                            <li><span className="text-primary">TarımApp:</span> Akıllı Sulama ve Çiftçi Yönetimi (IoT/Mobil)</li>
                            <li><span className="text-primary">CryptoBot:</span> Algoritmik Alım/Satım Motoru (Python)</li>
                            <li><span className="text-primary">B2B:</span>Mağaza Takibi ve analizi (Mobil/Masaüstü)</li>
                            <li><span className="text-primary">Saha CRM:</span> Ziyaret & Kontrat Yönetimi (B2B/Mobil)</li>
                        </ul>
                    );
                    break;

                case 'education':
                    output = 'Kayseri Üniversitesi - Bilgisayar Mühendisliği (Lisans)\nMezuniyet: Haziran 2025 | GANO: 3.20/4.00';
                    break;

                case 'contact':
                    output = 'Email: hikmethakansalt@gmail.com\nTelefon: +90 551 149 31 19\nLinkedIn: linkedin.com/in/hikmethakansalt\nGitHub: github.com/hknslt';
                    break;

                case 'location':
                    output = 'Koordinatlar belirleniyor...\nBulunan Konum: Kocasinan, Kayseri / TÜRKİYE 📍\nDurum: Sisteme bağlı ve çalışıyor.';
                    break;

                case 'clear':
                    setHistory([]);
                    setInput('');
                    return;

                case 'exit':
                case 'close':
                case 'quit':
                    setIsOpen(false);
                    setInput('');
                    return;

                case 'sudo':
                    output = <span className="text-red-400">Uyarı: Bu eylem raporlanacaktır. Yönetici izinlerine sahip değilsiniz.</span>;
                    break;

                case 'sudo rm -rf /':
                    output = <span className="text-red-500 font-bold animate-pulse">KRİTİK HATA: Portfolyoyu silmeye çalışıyorsunuz. Sistem kendini korumaya aldı!</span>;
                    break;

                case 'matrix':
                    output = <span className="text-green-500">Sitedeyken klavyeden gizlice 'matrix' yaz</span>;
                    break;

                case 'date':
                    output = new Date().toLocaleString('tr-TR');
                    break;

                case '':
                    output = '';
                    break;

                default:
                    output = `Hata: '${cmd}' komutu bulunamadı. Kullanılabilir komutları görmek için "help" yazın.`;
            }

            setHistory((prev) => [...prev, { cmd: input, output }]);
            setInput('');
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-[90000] p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-slate-300 hover:text-primary hover:border-primary hover:bg-primary/10 transition-all shadow-[0_0_15px_rgba(139,92,246,0.2)] group"
            >
                <TerminalIcon size={24} className="group-hover:scale-110 transition-transform" />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="fixed bottom-24 right-6 z-[95000] w-[90vw] max-w-lg h-[450px] bg-[#0a0a0f]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden font-mono text-sm"
                    >
                        {/* Üst Bar */}
                        <div className="flex justify-between items-center px-4 py-3 bg-white/5 border-b border-white/10">
                            <div className="flex gap-2">
                                {/* Sol Kırmızı Buton (MacOS Tipi Kapatma) */}
                                <button onClick={() => setIsOpen(false)} className="w-3 h-3 rounded-full bg-[#ff5f56] hover:opacity-70 transition-opacity" title="Kapat"></button>
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                            </div>
                            
                            <span className="text-slate-400 text-xs font-semibold tracking-wider select-none cursor-default">hhs_terminal_v2.4</span>
                            
                            {/* YENİ: Sağ Üst Çarpı (X) Butonu */}
                            <button 
                                onClick={() => setIsOpen(false)} 
                                className="text-slate-500 hover:text-white hover:bg-white/10 p-1 rounded-md transition-all duration-200"
                                title="Terminali Kapat"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        {/* İçerik Ekranı */}
                        <div className="flex-1 p-5 overflow-y-auto text-slate-300 custom-scrollbar" onClick={() => inputRef.current?.focus()}>
                            {history.map((h, i) => (
                                <div key={i} className="mb-4">
                                    {h.cmd && (
                                        <div className="text-green-400 flex items-center gap-2">
                                            <span className="text-pink-500">root@dev~</span> <span className="text-white">$</span> {h.cmd}
                                        </div>
                                    )}
                                    <div className="whitespace-pre-wrap text-slate-400 mt-2 ml-1 leading-relaxed">{h.output}</div>
                                </div>
                            ))}

                            {/* Aktif Girdi Satırı */}
                            <div className="flex items-center text-green-400 mt-2">
                                <span className="text-pink-500 mr-2">root@dev~</span> <span className="text-white mr-2">$</span>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleCommand}
                                    className="flex-1 bg-transparent outline-none border-none text-white caret-primary"
                                    spellCheck="false"
                                    autoComplete="off"
                                />
                            </div>
                            <div ref={bottomRef} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};