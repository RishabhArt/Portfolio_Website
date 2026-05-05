import { useRef } from 'react';
import { motion } from 'motion/react';
import { Terminal, Code2, Settings, ArrowUpRight, Camera, Upload } from 'lucide-react';
import { Section } from '../constants';

interface HomeProps {
  onSectionChange: (section: Section) => void;
  profileImageUrl: string;
  onUpdateProfileImage: (url: string) => void;
}

export function Home({ onSectionChange, profileImageUrl, onUpdateProfileImage }: HomeProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleChangePhotoUrl = () => {
    const url = prompt("Enter the URL of your profile image:", profileImageUrl);
    if (url) onUpdateProfileImage(url);
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center px-6 max-w-[1440px] mx-auto overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-40 pointer-events-none" 
        style={{
          backgroundImage: 'linear-gradient(rgba(210, 240, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(210, 240, 0, 0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="grid grid-cols-12 gap-6 w-full items-center relative z-10 py-12 md:py-20 lg:py-24">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="col-span-12 lg:col-span-7"
        >
          <div className="mb-4 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-lime opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-lime"></span>
              </span>
              <span className="font-mono text-[12px] text-cyber-lime tracking-widest uppercase">[System_Live]</span>
            </div>
            <span className="w-12 h-[1px] bg-white/10" />
            <span className="font-mono text-[12px] text-slate-500 uppercase tracking-tighter">Lat: 200 ms</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-sans tracking-tight">
            <span className="block italic font-light opacity-50 text-3xl md:text-4xl mb-2 font-mono">Hi, I'm</span>
            Rishabh Shan
            <span className="block text-cyber-lime text-shadow-[0_0_15px_rgba(210,240,0,0.3)]">Full Stack Developer</span>
            <span className="block italic opacity-40 text-xl md:text-3xl font-light">& AI Solutions Engineer</span>
          </h1>
          
          <p className="text-base md:text-lg text-slate-400 max-w-xl mb-10 leading-relaxed font-sans">
            Architecting high-performance digital ecosystems with surgical precision. Specializing in scalable full-stack architectures and production-ready AI systems for the next generation of enterprise applications.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-16">
            <button 
              onClick={() => onSectionChange('projects')}
              className="bg-cyber-lime text-black px-6 md:px-10 py-4 md:py-5 rounded-sm font-mono text-[10px] md:text-[12px] uppercase font-bold flex items-center gap-3 transition-all hover:translate-y-[-2px] hover:shadow-[0_10px_30px_rgba(210,240,0,0.25)]"
            >
              <Code2 size={18} />
              Initialize Build
            </button>
            <button 
              onClick={() => onSectionChange('lab')}
              className="bg-surface-dark/60 backdrop-blur-xl border border-border-dark text-white px-6 md:px-10 py-4 md:py-5 rounded-sm font-mono text-[10px] md:text-[12px] uppercase font-bold transition-all hover:bg-white/5 hover:translate-y-[-2px] flex items-center justify-center"
            >
              Access Lab_Repo
            </button>
          </div>
        </motion.div>

        {/* Orbit Visualization */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="col-span-12 lg:col-span-5 relative h-[400px] md:h-[500px] flex items-center justify-center mt-12 lg:mt-0"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[80%] h-[80%] border border-cyber-lime/10 rounded-full absolute animate-[pulse_8s_infinite]" />
            <div className="w-[60%] h-[60%] border border-white/5 rounded-full absolute" />
            
            {/* Center Core - Profile Image */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="w-40 h-40 md:w-48 md:h-48 glass-card rounded-full flex items-center justify-center z-20 border-cyber-lime/40 shadow-[0_0_50px_rgba(210,240,0,0.1)] overflow-hidden p-1 relative group"
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-surface-dark flex items-center justify-center relative">
                 <img 
                   src={profileImageUrl}
                   alt="Rishabh Shan"
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110"
                   referrerPolicy="no-referrer"
                   onError={(e) => {
                     (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Rishabh+Shan&background=d2f000&color=000&size=512';
                   }}
                 />
                 <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                 />
                 <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 z-30">
                   <button 
                    onClick={handleUploadClick}
                    className="flex items-center gap-2 bg-cyber-lime text-black px-3 py-1.5 rounded-sm font-mono text-[9px] font-bold uppercase hover:scale-105 transition-transform"
                   >
                     <Upload size={14} /> Upload
                   </button>
                   <button 
                    onClick={handleChangePhotoUrl}
                    className="flex items-center gap-2 bg-white/10 text-white px-3 py-1.5 rounded-sm font-mono text-[9px] font-bold uppercase hover:bg-white/20 transition-all"
                   >
                     <Camera size={14} /> URL
                   </button>
                 </div>
              </div>
            </motion.div>


            {/* Orbiting Items */}
            {[
              { label: 'PHP/Laravel', pos: 'top-[15%] left-[20%]' },
              { label: 'React/Next.js', pos: 'bottom-[20%] right-[15%]' },
              { label: 'Node.js', pos: 'top-1/2 -right-8' },
              { label: 'AI Orchestration', pos: 'top-12 right-[20%]', cyber: true },
              { label: 'Vector DBs', pos: 'bottom-16 left-[25%]' },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                className={`absolute ${item.pos} glass-card px-4 py-2 flex items-center gap-2 rounded-full border border-border-dark hover:border-cyber-lime/50 transition-colors group cursor-default`}
                whileHover={{ y: -5 }}
              >
                <span className={`font-mono text-[11px] ${item.cyber ? 'text-blue-400' : 'text-cyber-lime'}`}>
                  {item.label}
                </span>
                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Technical Stats Footer */}
      <div className="relative mt-auto border-t border-white/5 pt-8 pb-8 flex flex-col md:flex-row justify-between items-center md:items-end gap-10">
        <div className="flex flex-wrap gap-12 justify-center md:justify-start">
            {[
                { label: 'DELIVERY RATE', value: '100%', color: 'text-cyber-lime' },
                { label: 'AI AGENTS', value: '15+', color: 'text-blue-400' },
                { label: 'UPTIME AVG', value: '99.9%', color: 'text-white' }
            ].map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left">
                    <span className="font-mono text-[10px] text-slate-500 mb-1">{stat.label}</span>
                    <span className={`text-2xl md:text-3xl font-black ${stat.color}`}>{stat.value}</span>
                </div>
            ))}
        </div>
        <div className="flex items-center gap-3 glass-card px-4 py-2 rounded-full">
            <div className="w-2 h-2 rounded-full bg-cyber-lime shadow-[0_0_10px_#dfff00] animate-pulse"></div>
            <span className="font-mono text-[10px] tracking-widest uppercase text-cyber-lime font-bold">Network: Operational</span>
        </div>
      </div>
    </section>
  );
}
