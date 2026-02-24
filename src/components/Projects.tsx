import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { type MouseEvent } from 'react';
import { Package, FileSpreadsheet, Building2, Bot, Github, Leaf, Car, MessageSquare, Home, BrainCircuit, Briefcase } from 'lucide-react';

const projects = [
  {
    title: 'Capri ERP',
    desc: 'Kapsamlı Stok ve Sipariş Yönetimi Uygulaması. Mobil ve masaüstü çapraz platform mimarisi ile uçtan uca şirket yönetimi.',
    tech: ['React', 'TypeScript', 'Firebase', 'Flutter'],
    icon: Package,
    size: 'md:col-span-2',
    github: 'https://github.com/hknslt', // Kendi Github proje linkinle değiştir
    demo: '#' // Canlı demo linki veya uygulama mağazası linki
  },
  {
    title: 'Saha CRM Mobil',
    desc: 'Müşteri ziyaret takibi, lokasyon bazlı rota planlama ve saha operasyonları yönetimi sağlayan mobil uygulama.',
    tech: ['Flutter', 'Firebase', 'REST API'],
    icon: Building2,
    size: 'md:col-span-1',
    github: 'https://github.com/hknslt',
    demo: '#'
  },
  {
    title: 'B2B Mobil & Masaüstü',
    desc: 'İşletmeler arası (B2B) kontrat, sipariş ve bayi ağı yönetimi sağlayan entegre çapraz platform sistemi.',
    tech: ['Electron', 'React', 'Flutter'],
    icon: Briefcase,
    size: 'md:col-span-1',
    github: 'https://github.com/hknslt',
    demo: '#'
  },
  {
    title: 'TarımApp',
    desc: 'Çiftçilere yönelik akıllı sulama sistemi, gelir-gider ve hal fiyatları takibi sağlayan mobil uygulama.',
    tech: ['Flutter', '.NET API', 'Firebase', 'ESP32'],
    icon: Leaf,
    size: 'md:col-span-1',
    github: 'https://github.com/hknslt',
    demo: '#'
  },
  {
    title: 'SnapSheet',
    desc: 'Görüntüden Excel Tablo Verisi Çıkarıcı yapay zeka entegrasyonu.',
    tech: ['Python', 'OpenCV', 'Pandas'],
    icon: FileSpreadsheet,
    size: 'md:col-span-1',
    github: 'https://github.com/hknslt',
    demo: '#'
  },
  {
    title: 'Crypto Trading Bot',
    desc: 'Algoritmik kripto alım satım ve gelişmiş analiz motoru tabanlı trading sistemi.',
    tech: ['Python', 'Binance API', 'Pandas'],
    icon: Bot,
    size: 'md:col-span-2',
    github: 'https://github.com/hknslt',
    demo: '#'
  },
  {
    title: 'Jant & Lastik Takip',
    desc: 'Stok yönetimi için geliştirilmiş, SQLite tabanlı yerel çalışan jant ve lastik takip mobil uygulaması.',
    tech: ['Flutter', 'SQLite'],
    icon: Car,
    size: 'md:col-span-1',
    github: 'https://github.com/hknslt',
    demo: '#'
  },
  {
    title: 'Akıllı Ev Sistemleri',
    desc: 'DHT11, LDR, PIR, RFID modülleri ile geliştirilmiş, ESP8266 tabanlı gerçek zamanlı ev otomasyon sistemi.',
    tech: ['Arduino', 'IoT', 'ThingSpeak', 'C++'],
    icon: Home,
    size: 'md:col-span-2',
    github: 'https://github.com/hknslt',
    demo: '#'
  },
  {
    title: 'Buzzly',
    desc: 'Gönderi, takip ve etkileşim sistemlerini barındıran modern sosyal medya mobil uygulaması.',
    tech: ['Flutter', 'Firebase'],
    icon: MessageSquare,
    size: 'md:col-span-1',
    github: 'https://github.com/hknslt',
    demo: '#'
  },
  {
    title: 'Bütünleme Tahmini AI',
    desc: 'Vize/Final notlarından bütünleme tahminleyen makine öğrenmesi modeli.',
    tech: ['Python', 'scikit-learn', 'KNN', 'Random Forest'],
    icon: BrainCircuit,
    size: 'md:col-span-3', // Tam genişlik kaplaması için 3 yaptık
    github: 'https://github.com/hknslt',
    demo: '#'
  }
];

function ProjectCard({ project }: { project: any }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const Icon = project.icon;

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden p-8 rounded-3xl bg-white/[0.02] border border-white/10 group ${project.size} hover:border-white/20 transition-all duration-500 hover:-translate-y-1 flex flex-col`}
    >
      {/* Fareyi Takip Eden Işık (Spotlight) */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 z-0"
        style={{
          background: useMotionTemplate`radial-gradient(500px circle at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.12), transparent 80%)`,
        }}
      />

      {/* Arka Planda Yarı Saydam Dev İkon (Filigran Efekti) */}
      <div className="absolute -bottom-10 -right-10 text-white/[0.03] group-hover:text-primary/[0.05] group-hover:scale-110 transition-all duration-500 pointer-events-none z-0">
        <Icon size={240} strokeWidth={1} />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-between min-h-[220px]">
        <div>
          {/* Teknoloji Rozetleri */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t: string, i: number) => (
              <span
                key={i}
                className="px-3 py-1 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-slate-300 group-hover:border-primary/30 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>

          <h3 className="text-2xl lg:text-3xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{project.title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed max-w-[90%]">{project.desc}</p>
        </div>

        {/* Aksiyon Butonları (Aktif Edildi) */}
        <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
          <div className="flex gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors flex items-center gap-2 text-sm font-mono z-20 relative cursor-pointer"
            >
              <Github size={16} /> <span className="hidden sm:inline">Projeyi İncele</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 max-w-7xl mx-auto relative z-10">
      <div className="mb-16 md:flex justify-between items-end">
        <div>
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-[1px] bg-primary"></span>
            <span className="text-primary font-mono tracking-widest text-sm uppercase">Portfolyo</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">Öne Çıkan Çalışmalar</h2>
        </div>
        <p className="text-slate-500 font-mono hidden md:block mt-4">./workspace/production --verbose</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};