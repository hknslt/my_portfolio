import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 max-w-7xl mx-auto relative z-10">
      
      {/* Arka Plan Parlaması */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 mb-16 text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="w-8 h-[1px] bg-primary"></span>
          <span className="text-primary font-mono tracking-widest text-sm uppercase">İletişim Protokolü</span>
          <span className="w-8 h-[1px] bg-primary"></span>
        </div>
        <h2 className="text-4xl md:text-6xl font-bold mb-6">Sistemi Başlatalım</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Yeni bir proje, iş birliği veya sadece teknoloji üzerine sohbet etmek için mesaj gönderebilirsin. 
          Sistem mesajlarını 7/24 dinliyorum.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        
        {/* SOL TARAF: İletişim Bilgileri ve Sosyal Medya */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Bağlantı Noktaları</h3>
            
            <a href="mailto:hikmethakansalt@gmail.com" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                <Mail size={20} className="text-slate-300 group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm font-mono text-slate-500 mb-1">E-Posta</p>
                <p className="text-white group-hover:text-primary transition-colors">hikmethakansalt@gmail.com</p>
              </div>
            </a>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-secondary group-hover:border-secondary transition-all duration-300">
                <Phone size={20} className="text-slate-300 group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm font-mono text-slate-500 mb-1">Telefon</p>
                <p className="text-white group-hover:text-secondary transition-colors">+90 551 149 31 19</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-green-500 group-hover:border-green-500 transition-all duration-300">
                <MapPin size={20} className="text-slate-300 group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm font-mono text-slate-500 mb-1">Konum</p>
                <p className="text-white group-hover:text-green-400 transition-colors">Kocasinan, Kayseri / Türkiye</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <h3 className="text-lg font-bold mb-6">Sosyal Ağlar</h3>
            <div className="flex gap-4">
              <a 
                href="https://github.com/hknslt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 flex items-center gap-2 font-mono text-sm"
              >
                <Github size={18} /> github
              </a>
              <a 
                href="https://linkedin.com/in/hakan-salt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white hover:scale-105 transition-all duration-300 flex items-center gap-2 font-mono text-sm"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        {/* SAĞ TARAF: Form Alanı */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-mono text-slate-400 pl-1">İsim</label>
                <input 
                  type="text" 
                  placeholder="Adınız Soyadınız" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono text-slate-400 pl-1">E-Posta</label>
                <input 
                  type="email" 
                  placeholder="ornek@mail.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-mono text-slate-400 pl-1">Konu</label>
              <input 
                type="text" 
                placeholder="Hangi konuda görüşeceğiz?" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-mono text-slate-400 pl-1">Mesajınız</label>
              <textarea 
                rows={5}
                placeholder="Detayları buraya yazabilirsiniz..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
              ></textarea>
            </div>

            <button className="w-full group relative px-8 py-4 bg-primary text-white rounded-xl font-bold transition-all overflow-hidden flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]">
              <span className="relative z-10 flex items-center gap-2">
                Mesajı İlet <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};