import { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '../constants';

interface NavbarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
  profileImageUrl: string;
}

export function Navbar({ activeSection, onSectionChange, profileImageUrl }: NavbarProps) {
  const [showStatus, setShowStatus] = useState(false);

  const navItems: { id: Section; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'lab', label: 'Lab' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleDownload = () => {
    setShowStatus(true);
    setTimeout(() => {
      setShowStatus(false);
      onSectionChange('resume');
    }, 800);
    console.log('RESUME_VIEW_INITIATED');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#161B22]/80 backdrop-blur-md border-b-[0.5px] border-[#30363D]">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-[1440px] mx-auto">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onSectionChange('home')}
        >
          <div className="w-10 h-10 rounded-full border border-cyber-lime/30 overflow-hidden bg-[#161B22] group-hover:border-cyber-lime transition-colors">
            <img 
              alt="Rishabh Shan" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" 
              src={profileImageUrl} 
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Rishabh+Shan&background=d2f000&color=000';
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black text-white font-mono tracking-wider uppercase">Rishabh Shan</span>
            <span className="text-[10px] text-cyber-lime/70 font-mono tracking-tight uppercase">Full Stack Developer</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 font-mono text-[11px] uppercase tracking-widest font-bold">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`transition-all relative py-1 ${
                activeSection === item.id 
                ? 'text-cyber-lime' 
                : 'text-slate-500 hover:text-cyber-lime'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-[1px] bg-cyber-lime"
                />
              )}
            </button>
          ))}
        </div>

        <button 
          onClick={handleDownload}
          className="bg-cyber-lime text-black px-5 py-2.5 rounded-sm font-mono text-[10px] tracking-widest uppercase font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(210,240,0,0.4)] active:scale-95 disabled:opacity-50"
          disabled={showStatus}
        >
          {showStatus ? 'OPENING...' : 'RESUME'}
        </button>
      </div>
    </nav>
  );
}
