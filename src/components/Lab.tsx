import { motion } from 'motion/react';
import { Cpu, Database, Terminal, Settings, BrainCircuit, Globe } from 'lucide-react';
import { SKILLS } from '../constants';

export function Lab() {
  return (
    <section className="py-24 px-6 max-w-[1440px] mx-auto pt-32 relative">
      {/* Mesh Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#30363D 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      <div className="relative z-10 mb-12 border-l-[1px] border-border-dark pl-8 py-4">
        <div className="flex items-center gap-4 mb-2">
          <span className="font-mono text-cyber-lime bg-surface-dark px-2 py-1 border border-border-dark text-[10px]">
            [SYS-SKILLS-0.2]
          </span>
          <div className="h-[1px] w-24 bg-border-dark" />
          <span className="font-mono text-slate-500 text-[10px] animate-pulse">SYSTEM_STABLE: ONLINE</span>
        </div>
        <h2 className="text-5xl font-bold text-white uppercase tracking-tight font-sans">Engineering Lab</h2>
        <p className="text-slate-400 max-w-2xl mt-4 font-sans">
          Advanced architectural sandbox. Visualizing technical orchestration across distributed systems, machine learning pipelines, and responsive interface matrices.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
        {/* Backend & Core Sector */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-8 glass-card p-10 flex flex-col gap-8 glow-border"
        >
          <div className="flex justify-between items-center border-b border-border-dark pb-3">
            <div className="flex items-center gap-2">
              <Terminal className="text-cyber-lime" size={20} />
              <h3 className="font-mono text-white text-sm uppercase tracking-widest">BACKEND_ARCHITECTURE</h3>
            </div>
            <div className="flex gap-1">
              {[1, 0.5, 0.2].map((o, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-cyber-lime rounded-full" style={{ opacity: o }} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.backend.map((skill) => (
              <div key={skill.name} className="skill-tile border border-border-dark p-6 flex flex-col gap-4 bg-background-dark/50 hover:bg-cyber-lime/5 transition-all group">
                <div className="flex justify-between">
                  <span className="text-blue-400 font-mono text-[9px] uppercase tracking-tighter">{skill.meta}</span>
                  <span className="text-cyber-lime text-[10px] font-mono">{skill.level}%</span>
                </div>
                <div className="text-xl text-white font-bold group-hover:text-cyber-lime transition-colors">{skill.name}</div>
                <div className="w-full bg-border-dark h-[1px] mt-2 relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    className="bg-cyber-lime h-full relative"
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-3 bg-cyber-lime shadow-[0_0_8px_#DFFF00]" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Neural Sector */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-4 glass-card p-10 flex flex-col gap-8 glow-border relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyber-lime/5 blur-[80px] rounded-full" />
          
          <div className="flex justify-between items-center border-b border-border-dark pb-3">
            <div className="flex items-center gap-2">
              <BrainCircuit className="text-blue-400" size={20} />
              <h3 className="font-mono text-white text-sm uppercase tracking-widest">NEURAL_MODELS</h3>
            </div>
            <span className="text-[8px] font-mono text-slate-500 tracking-widest animate-pulse">PROCESSING...</span>
          </div>

          <div className="space-y-6">
            {SKILLS.ai.map((skill) => (
              <div key={skill.name} className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-slate-500 text-[10px] font-mono">
                  <span>{skill.meta}</span>
                  <span className="text-blue-400">[{skill.status}]</span>
                </div>
                <div className="p-4 border border-border-dark bg-background-dark/50 flex items-center justify-between hover:border-cyber-lime transition-colors">
                  <span className="font-mono text-white text-sm">{skill.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-cyber-lime">{skill.value}</span>
                    <Settings size={14} className="text-blue-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interface Sector */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="md:col-span-6 glass-card p-10 glow-border"
        >
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2">
              <Globe className="text-cyber-lime" size={20} />
              <h3 className="font-mono text-white text-sm uppercase tracking-widest">INTERFACE_MATRICES</h3>
            </div>
            <div className="flex gap-2 items-center">
              <div className="flex -space-x-1">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                <span className="w-2 h-2 rounded-full bg-cyber-lime"></span>
              </div>
              <span className="font-mono text-[10px] text-slate-500 uppercase">React_Stack</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SKILLS.interface.map((item) => (
              <div key={item.name} className="p-6 border border-border-dark bg-background-dark/30 hover:bg-background-dark transition-all group">
                <div className="font-mono text-[10px] text-slate-500 mb-2">{item.meta}</div>
                <div className="text-white font-bold text-xl mb-4 group-hover:text-cyber-lime transition-colors">{item.name}</div>
                <div className="flex gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 border border-border-dark text-slate-400 text-[9px] font-mono hover:border-blue-400 transition-colors uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* DevOps Sector */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="md:col-span-6 glass-card p-10 flex flex-col glow-border group"
        >
          <div className="flex justify-between items-center mb-8">
             <div className="flex items-center gap-2">
                <Settings className="text-blue-400" size={20} />
                <h2 className="font-mono text-white text-sm uppercase tracking-widest">DEVOPS_ORCHESTRATION</h2>
             </div>
             <span className="font-mono text-[10px] text-cyber-lime bg-surface-dark px-2 py-0.5 border border-border-dark">SLA_99.9%</span>
          </div>

          <div className="space-y-4 flex-grow">
            {SKILLS.devops.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 border border-border-dark hover:bg-surface-dark/50 transition-all cursor-pointer group/line">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-slate-600 text-[10px]">0{idx + 1}</span>
                  <span className="font-mono text-slate-300 text-sm">{item.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`font-mono text-[9px] ${item.status === 'HEALTHY' ? 'text-green-400' : item.status === 'ACTIVE' ? 'text-blue-400' : 'text-yellow-400'}`}>
                    {item.status}
                  </span>
                  <div className="w-20 h-1 bg-border-dark rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      className={`h-full ${item.status === 'HEALTHY' ? 'bg-green-400' : item.status === 'ACTIVE' ? 'bg-blue-400' : 'bg-yellow-400'}`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* System Status Feet */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-border-dark py-6 relative z-10 bg-background-dark/50 px-6">
        {[
          { label: 'ENVIRONMENT', value: 'PRODUCTION_STABLE', color: 'text-blue-400' },
          { label: 'KERNEL_CORE', value: 'V2.4.0-RISHABH', color: 'text-blue-400' },
          { label: 'LAST_UPDATE', value: '2024.11.02_14:20', color: 'text-blue-400' },
          { label: 'LAB_ACCESS', value: 'GRANTED_ADMIN', color: 'text-cyber-lime' }
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col gap-1">
            <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">{item.label}</span>
            <span className={`font-mono text-xs ${item.color} font-bold tracking-tight`}>{item.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
