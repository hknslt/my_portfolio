import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap, Code2, Terminal } from 'lucide-react';

export const CV = () => {
    return (
        <section id="cv" className="py-32 px-6 max-w-7xl mx-auto relative z-10">

            {/* Başlık ve İndirme Butonu */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                <div>
                    <div className="flex items-center gap-4 mb-4">
                        <span className="w-8 h-[1px] bg-primary"></span>
                        <span className="text-primary font-mono tracking-widest text-sm uppercase">Hikmet Hakan Salt</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold">Özgeçmiş & Yetkinlikler</h2>
                </div>

                {/* CV İndirme Butonu */}
                <a
                    href="/CV-Turkce.pdf"
                    download="Hikmet_Hakan_Salt_CV.pdf"
                    className="group relative px-6 py-3 bg-white/5 border border-white/10 backdrop-blur-md rounded-full font-bold hover:bg-white/10 transition-all flex items-center gap-3 overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Download size={18} className="group-hover:-translate-y-1 group-hover:text-primary transition-transform" />
                    <span className="relative z-10">CV İndir (PDF)</span>
                </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* SOL KOLON: Deneyim ve Eğitim */}
                <div className="lg:col-span-8 space-y-6">

                    {/* Deneyim Kartı */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <Briefcase size={120} />
                        </div>
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <Terminal className="text-primary" /> İş Deneyimi
                        </h3>

                        <div className="relative border-l border-white/10 ml-3 space-y-10">

                            {/* Adalet Bakanlığı */}
                            <div className="relative pl-8">
                                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20" />
                                <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-md mb-2 inline-block">Haziran 2024 - Ağustos 2024</span>
                                <h4 className="text-xl font-bold text-white">Adalet Bakanlığı</h4>
                                <p className="text-slate-400 text-sm mb-2 font-mono">Yazılım Stajyeri (Python & .NET)</p>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    Python ile adli sicil sistemlerindeki tarih formatı hatalarını düzelten ve halen aktif olarak kullanılan bir otomasyon scripti geliştirdim. Ayrıca Flutter ve SQLite ile stok takip uygulaması hazırladım.
                                </p>
                            </div>

                            {/* KCETAŞ */}
                            <div className="relative pl-8">
                                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-slate-600" />
                                <span className="text-xs font-mono text-slate-400 mb-2 inline-block">Haziran 2023 - Ağustos 2023</span>
                                <h4 className="text-xl font-bold text-white">KCETAŞ</h4>
                                <p className="text-slate-400 text-sm mb-2 font-mono">Mobil Uygulama Stajyeri (Flutter)</p>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    Şirket ihtiyaçlarına yönelik Flutter tabanlı mobil arayüzler ve prototip uygulamalar geliştirerek veritabanı entegrasyon testlerini gerçekleştirdim.
                                </p>
                            </div>

                        </div>
                    </motion.div>

                    {/* Eğitim Kartı */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors relative overflow-hidden"
                    >
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <GraduationCap className="text-secondary" /> Eğitim
                        </h3>
                        <div className="flex justify-between items-start flex-wrap gap-4">
                            <div>
                                <h4 className="text-lg font-bold">Kayseri Üniversitesi</h4>
                                <p className="text-slate-400 font-mono text-sm">Bilgisayar Mühendisliği (Lisans)</p>
                                <p className="text-slate-500 text-sm mt-2">Bitirme Projesi: TarımApp - Akıllı Sulama Sistemi</p>
                            </div>
                            <div className="text-right">
                                <span className="text-secondary font-mono bg-secondary/10 px-3 py-1 rounded-full text-sm">GANO: 3.20 / 4.00</span>
                                <p className="text-slate-500 text-xs mt-2 font-mono">Mezuniyet: Haziran 2025</p>
                            </div>
                        </div>
                    </motion.div>

                </div>

                {/* SAĞ KOLON: Yetkinlikler */}
                {/* SAĞ KOLON: Yetkinlikler */}
                <div className="lg:col-span-4 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-8 rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/5 h-full relative"
                    >
                        <div className="absolute top-0 right-0 p-6 opacity-5">
                            <Code2 size={80} />
                        </div>
                        <h3 className="text-xl font-bold mb-6">Uzmanlık Alanları</h3>

                        <div className="space-y-6">
                            {/* 1. Mobil Geliştirme */}
                            <div>
                                <p className="text-slate-400 font-mono text-xs mb-3">MOBİL GELİŞTİRME (3 YIL)</p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-sky-400">Flutter</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-cyan-400">Dart</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300">Cross-Platform</span>
                                </div>
                            </div>

                            {/* 2. Web & Masaüstü */}
                            <div>
                                <p className="text-slate-400 font-mono text-xs mb-3">WEB & MASAÜSTÜ</p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-cyan-400">React</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-blue-400">TypeScript</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300">Electron.js</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-teal-400">TailwindCSS</span>
                                </div>
                            </div>

                            {/* 3. Arka Plan & Yapay Zeka */}
                            <div>
                                <p className="text-slate-400 font-mono text-xs mb-3">ARKA PLAN & YAPAY ZEKA</p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-green-400">Python</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-green-500">Node.js</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-purple-400">.NET Core</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300">Flask</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-orange-400">scikit-learn</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-yellow-300">Pandas / OpenCV</span>
                                </div>
                            </div>

                            {/* 4. Veritabanı Yönetimi */}
                            <div>
                                <p className="text-slate-400 font-mono text-xs mb-3">VERİTABANI YÖNETİMİ</p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-yellow-500">Firebase</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-blue-300">PostgreSQL</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300">MSSQL</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-sky-200">SQLite</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-red-400">Oracle</span>
                                </div>
                            </div>

                            {/* 5. Gömülü Sistemler */}
                            <div>
                                <p className="text-slate-400 font-mono text-xs mb-3">GÖMÜLÜ SİSTEMLER</p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-teal-400">Arduino</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300">ESP32 & IoT</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-blue-500">C</span>
                                </div>
                            </div>

                            {/* 6. Araçlar ve Mimari */}
                            <div>
                                <p className="text-slate-400 font-mono text-xs mb-3">ARAÇLAR & MİMARİ</p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-orange-500">Git</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-blue-400">Docker</span>
                                    <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-pink-400">REST API</span>
                                </div>
                            </div>
                        </div>

                    </motion.div>
                </div>

            </div>
        </section>
    );
};