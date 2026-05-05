import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from './constants';
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { Projects } from './components/Projects';
import { Lab } from './components/Lab';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Resume } from './components/Resume';

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [isLoaded, setIsLoaded] = useState(false);
  const [profileImageUrl, setProfileImageUrl] = useState(() => {
    return localStorage.getItem('profile_image_url') || "https://github.com/RishabhArt.png";
  });

  const updateProfileImage = (url: string) => {
    setProfileImageUrl(url);
    localStorage.setItem('profile_image_url', url);
  };

  useEffect(() => {
    // Artificial delay to simulate "kernel initialization"
    const timer = setTimeout(() => setIsLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case 'home': return <Home onSectionChange={setActiveSection} profileImageUrl={profileImageUrl} onUpdateProfileImage={updateProfileImage} />;
      case 'projects': return <Projects />;
      case 'lab': return <Lab />;
      case 'experience': return <Experience />;
      case 'contact': return <Contact />;
      case 'resume': return <Resume onBack={() => setActiveSection('home')} />;
      default: return <Home onSectionChange={setActiveSection} profileImageUrl={profileImageUrl} onUpdateProfileImage={updateProfileImage} />;
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background-dark flex flex-col items-center justify-center gap-6">
        <div className="w-16 h-16 border-2 border-cyber-lime animate-spin border-t-transparent rounded-full" />
        <div className="flex flex-col items-center gap-2">
           <span className="font-mono text-cyber-lime text-xs tracking-[0.3em] uppercase animate-pulse">Initializing Kernel...</span>
           <span className="font-mono text-slate-600 text-[10px] uppercase">RISHABH_SHAN_LABS // V2.4</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-dark selection:bg-cyber-lime selection:text-black scroll-smooth">
      <Navbar activeSection={activeSection} onSectionChange={setActiveSection} profileImageUrl={profileImageUrl} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>

      <footer className="bg-background-dark border-t border-border-dark mt-24">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 py-12 max-w-[1440px] mx-auto gap-8 text-center md:text-left">
          <div className="space-y-4">
            <div className="font-mono uppercase text-[10px] tracking-widest text-slate-500 mb-2">
              ©2024 RISHABH SHAN. SYSTEM ARCHITECT.
            </div>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="flex flex-col">
                <span className="font-mono text-[8px] text-slate-600 uppercase">Built_With</span>
                <span className="font-mono text-[10px] text-slate-400">REACT // TAILWIND // MOTION</span>
              </div>
              <div className="w-px h-6 bg-border-dark" />
              <div className="flex flex-col">
                <span className="font-mono text-[8px] text-slate-600 uppercase">Environment</span>
                <span className="font-mono text-[10px] text-slate-400">STABLE_PRODUCTION_01</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-10 font-mono text-[11px] tracking-widest uppercase">
            <a href="https://github.com/RishabhArt" target="_blank" rel="no-referrer" className="text-slate-400 hover:text-cyber-lime transition-all">GitHub</a>
            <a href="https://leetcode.com/u/0cZJpLzG8U/" target="_blank" rel="no-referrer" className="text-slate-400 hover:text-cyber-lime transition-all">LeetCode</a>
          </div>
          
          <div className="hidden md:block text-right">
            <span className="font-mono text-[10px] tracking-widest uppercase text-slate-600">
              SITEMAP_ID: 0xFF021
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
