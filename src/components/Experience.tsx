import { motion } from 'motion/react';
import { Briefcase, Award, Terminal, CheckCircle2, PawPrint as Pets, School, Verified } from 'lucide-react';
import { EXPERIENCE } from '../constants';

const IconMap: Record<string, any> = {
  'LLM Engineering': School,
  'adPlaya Enterprises': Briefcase
};

export function Experience() {
  return (
    <main className="pt-32 pb-24 px-6 max-w-[1440px] mx-auto min-h-screen relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-5" 
        style={{ 
          backgroundImage: 'linear-gradient(#30363D 0.5px, transparent 0.5px), linear-gradient(90deg, #30363D 0.5px, transparent 0.5px)', 
          backgroundSize: '40px 40px' 
        }} 
      />

      <header className="relative z-10 mb-20 border-l-[1px] border-cyber-lime pl-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-dark border border-border-dark mb-6">
          <Terminal size={14} className="text-cyber-lime" />
          <span className="font-mono text-[10px] text-cyber-lime uppercase tracking-widest">STAGED_PATH_v2.0</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight text-white mb-6 font-sans">
          Experience Journey
        </h1>
        <p className="text-slate-400 max-w-2xl text-lg font-sans">
          Tracing the evolution from legacy architectural patterns to high-performance LLM engineering. A non-linear exploration of technical milestones and architectural impact.
        </p>
      </header>

      <div className="space-y-12 relative z-10">
        {EXPERIENCE.map((exp, idx) => {
          const Icon = IconMap[exp.company] || Briefcase;
          const isPrimary = exp.id === 'CERT-01';

          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`relative ${idx % 2 === 0 ? 'md:pr-[10%]' : 'md:pl-[10%]'}`}
            >
              <div className={`glass-card p-10 relative overflow-hidden group ${isPrimary ? 'border-cyber-lime bg-cyber-lime/5' : ''}`}>
                <div className="absolute top-6 right-8 font-mono text-slate-500 text-[10px]">[{exp.id}]</div>
                
                <div className="flex flex-col md:flex-row md:items-center gap-8 mb-10">
                  <div className={`w-16 h-16 flex items-center justify-center rounded-sm border ${isPrimary ? 'bg-cyber-lime text-black border-cyber-lime' : 'bg-surface-dark border-border-dark text-cyber-lime'}`}>
                    <Icon size={32} />
                  </div>
                  <div>
                    <span className="font-mono text-slate-500 block mb-2 text-xs tracking-widest">{exp.period}</span>
                    <h2 className={`text-3xl font-bold uppercase tracking-tight ${isPrimary ? 'text-cyber-lime' : 'text-white'}`}>
                      {exp.company}
                    </h2>
                    <span className="text-slate-500 font-mono text-xs uppercase tracking-widest mt-1 block">{exp.role}</span>
                  </div>
                </div>

                <div className="space-y-8">
                  <p className="text-lg text-slate-300 leading-relaxed font-sans italic">
                    "{exp.description}"
                  </p>

                  {exp.achievements && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {exp.achievements.map((item, i) => (
                        <div key={i} className="flex items-center gap-4 p-4 bg-background-dark/50 border border-border-dark group-hover:border-cyber-lime/50 transition-colors">
                          <Award size={18} className="text-cyber-lime" />
                          <span className="font-mono text-xs text-white uppercase">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {exp.kpis && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {exp.kpis.map((kpi, i) => (
                        <div key={i} className="p-6 bg-background-dark/50 border-l-2 border-cyber-lime">
                          <span className="font-mono text-slate-500 block mb-3 text-[10px] tracking-widest">{kpi.label}</span>
                          <p className="font-mono text-sm text-white leading-relaxed">{kpi.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {exp.tags && (
                    <div className="flex flex-wrap gap-3 pt-6 border-t border-white/5">
                      {exp.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 font-mono text-[10px] border border-border-dark text-slate-500 uppercase hover:text-cyber-lime hover:border-cyber-lime transition-colors">
                          [{tag}]
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Decorative Timeline Connector */}
              {idx < EXPERIENCE.length - 1 && (
                <div className="hidden md:block absolute bottom-[-48px] left-1/2 w-4 h-4 rounded-full border border-cyber-lime border-dotted animate-pulse" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Distribution Footer */}
      <section className="mt-24 border-t border-border-dark pt-12">
        <h3 className="font-mono text-white text-sm uppercase mb-8 border-l-4 border-cyber-lime pl-4 tracking-widest">
            Technical Stack Distribution
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2 glass-card p-8 flex items-center justify-between">
                <div className="font-mono text-slate-500 text-xs tracking-widest uppercase">SYSTEM_ARCHITECTURE</div>
                <div className="flex gap-2">
                    {[1, 1, 1, 1, 0.2].map((o, i) => (
                        <div key={i} className="w-4 h-4 bg-cyber-lime" style={{ opacity: o }} />
                    ))}
                </div>
            </div>
            <div className="glass-card p-8 flex flex-col justify-center items-center text-center">
                <span className="font-mono text-blue-400 text-3xl font-bold">14+</span>
                <span className="font-mono text-slate-500 text-[10px] uppercase tracking-widest mt-2">Production Apps</span>
            </div>
            <div className="glass-card p-8 flex flex-col justify-center items-center text-center">
                <span className="font-mono text-cyber-lime text-3xl font-bold">99.9%</span>
                <span className="font-mono text-slate-500 text-[10px] uppercase tracking-widest mt-2">Uptime Average</span>
            </div>
        </div>
      </section>
    </main>
  );
}
