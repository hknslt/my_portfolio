import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';

export const GithubGraph = () => {
    // CV'ndeki gerçek GitHub kullanıcı adın
    const username = "hknslt";

    return (
        <section className="py-20 px-6 max-w-7xl mx-auto relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="p-8 md:p-12 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
            >
                <div className="flex items-center gap-4 mb-10">
                    <span className="w-3 h-3 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(139,92,246,0.8)]"></span>
                    <h3 className="text-2xl font-bold font-mono text-white">GitHub Aktiviteleri</h3>
                </div>

                <div className="overflow-x-auto pb-4 custom-scrollbar flex justify-center md:justify-start">
                    <GitHubCalendar
                        username={username}
                        colorScheme="dark"
                        theme={{
                            dark: [
                                'rgba(255, 255, 255, 0.05)',
                                'rgba(139, 92, 246, 0.3)',
                                'rgba(139, 92, 246, 0.6)',
                                'rgba(139, 92, 246, 0.8)',
                                'rgba(139, 92, 246, 1)',
                            ]
                        }}
                        fontSize={14}
                        blockSize={14}
                        blockMargin={5}
                        labels={{
                            totalCount: 'Son 1 yılda {{count}} katkı',
                        }}
                    />
                </div>
            </motion.div>
        </section>
    );
};