import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Terminal, Github, Code2, Mail, ArrowRight } from 'lucide-react';

export function Contact() {
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'PROJECT_CONSULTATION', message: '' });
  const [sending, setSending] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus(text);
    setTimeout(() => setCopyStatus(null), 2000);
  };

  const handleSend = (e: any) => {
    e.preventDefault();
    setSending(true);
    
    // Construct mailto link for direct sending
    const body = `NAME: ${formData.name}\nEMAIL: ${formData.email}\nSUBJECT: ${formData.subject}\n\nMESSAGE:\n${formData.message}`;
    const mailtoUrl = `mailto:rishabhshan7@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
    
    setTimeout(() => {
        window.location.href = mailtoUrl;
        setSending(false);
        alert('FORM_DATA_PREPARED: Redirection to mail client initiated.');
    }, 1000);
  };

  return (
    <main className="pt-32 pb-24 px-6 max-w-[1440px] mx-auto min-h-screen">
      <div className="grid grid-cols-12 gap-8 mb-16">
        <div className="col-span-12 lg:col-span-8 text-center md:text-left">
          <div className="flex items-center gap-4 mb-6 justify-center md:justify-start">
            <span className="inline-flex items-center px-3 py-1 bg-cyber-lime text-black font-mono text-[10px] uppercase font-bold tracking-widest">
              <span className="w-2 h-2 bg-black rounded-full mr-2 animate-pulse" />
              Available for Projects
            </span>
            <span className="font-mono text-slate-500 uppercase text-[10px] tracking-widest">[NODE: ONLINE]</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-white uppercase tracking-tighter mb-8 font-sans">
            Connect <span className="text-cyber-lime">& Collaborate</span>
          </h1>
          <p className="text-slate-400 max-w-2xl text-lg font-sans">
            Ready to transform complex technical challenges into elegant, high-performance digital solutions. Let's start a conversation about your next architectural breakthrough.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 relative">
        <div className="absolute top-0 -left-6 bottom-0 w-[1px] bg-border-dark opacity-30 hidden lg:block" />

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="col-span-12 lg:col-span-7"
        >
          <div className="glass-card p-6 md:p-10 relative glow-border group">
            <div className="absolute top-4 right-8 font-mono text-[10px] text-slate-500 uppercase tracking-widest">
              [PROTOCOL: SECURE_COMMS]
            </div>
            
            <form className="space-y-8" onSubmit={handleSend}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">IDENTIFIER_NAME</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="GUEST_USER" 
                    className="w-full bg-background-dark border border-border-dark focus:border-cyber-lime focus:ring-0 font-mono text-white py-4 px-5 outline-none transition-all placeholder-slate-700 rounded-sm" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">RETURN_PATH_EMAIL</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="USER@PROTO.DOMAIN" 
                    className="w-full bg-background-dark border border-border-dark focus:border-cyber-lime focus:ring-0 font-mono text-white py-4 px-5 outline-none transition-all placeholder-slate-700 rounded-sm" 
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">SUBJECT_PROTOCOL</label>
                <select 
                   value={formData.subject}
                   onChange={(e) => setFormData({...formData, subject: e.target.value})}
                   className="w-full bg-background-dark border border-border-dark focus:border-cyber-lime focus:ring-0 font-mono text-white py-4 px-5 outline-none transition-all appearance-none cursor-pointer rounded-sm"
                >
                  <option value="PROJECT_CONSULTATION">PROJECT_CONSULTATION</option>
                  <option value="AI_IMPLEMENTATION">AI_IMPLEMENTATION</option>
                  <option value="SYSTEM_ARCHITECTURE">SYSTEM_ARCHITECTURE</option>
                  <option value="GENERAL_QUERY">GENERAL_QUERY</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">MESSAGE_PAYLOAD</label>
                <textarea 
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="DESCRIBE THE SCOPE OF THE ARCHITECTURE..." 
                  className="w-full bg-background-dark border border-border-dark focus:border-cyber-lime focus:ring-0 font-mono text-white py-4 px-5 outline-none transition-all placeholder-slate-700 resize-none rounded-sm" 
                />
              </div>

              <button 
                type="submit"
                disabled={sending}
                className="w-full bg-cyber-lime text-black font-mono uppercase font-bold py-5 tracking-widest flex items-center justify-center gap-3 hover:bg-white transition-all active:scale-[0.98] mt-6 shadow-[0_0_20px_rgba(210,240,0,0.1)] disabled:opacity-50"
              >
                {sending ? 'PREPARING_PAYLOAD...' : 'EXECUTE_SEND'}
                <Send size={18} />
              </button>
            </form>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-12 lg:col-span-5 space-y-8"
        >
          {/* Node Status Visual */}
          <div className="glass-card border border-border-dark h-48 overflow-hidden relative">
            <img 
              className="w-full h-full object-cover grayscale brightness-50 opacity-40 hover:scale-105 transition-transform duration-1000" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcjnvv1s8qgi769JleNUK5CgTv3E24iQfzHsc4Wl6JGBy3SW2_lgcyGRk6YxPyTj2DaeSblIlVnpIuxNAVjyHmdmUWHUQRudjq7j4OKMqxC1nXtA6w2dQ5V2JLnUgJb2FvrGmVngdZP23L-xheXRfRR0bE4I85jQE8dgzjDwu_CkL2bbE-ScJetIvksfnPggvTGVkaUPIT4bMeMBTNK7EgOSCt1id0wayyElHIHmZUP3AjXBw8HZ8cd_1_Z5oA33o5NU1V4m2cu9q9" 
              alt="Network Nodes"
            />
            <div className="absolute bottom-6 left-6">
              <div className="font-mono text-[10px] text-cyber-lime uppercase tracking-widest mb-2">Global Node Status</div>
              <div className="font-mono text-white text-xs opacity-70">Lat: 28.6139° N, Long: 77.2090° E (New Delhi)</div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {[
              { id: 'github', label: 'GitHub', sub: 'ROOT_REPOSITORY', icon: Github, link: 'https://github.com/RishabhArt' },
              { id: 'leetcode', label: 'LeetCode', sub: 'ALGORITHMIC_GRAPH', icon: Code2, link: 'https://leetcode.com/u/0cZJpLzG8U/' },
              { 
                id: 'mail', 
                label: 'Mail', 
                sub: 'SECURE_CHANNEL', 
                icon: Mail, 
                link: 'mailto:rishabhshan7@gmail.com',
                copy: 'rishabhshan7@gmail.com'
              }
            ].map(social => (
              <div key={social.id} className="relative group">
                <a 
                  href={social.link}
                  target="_blank"
                  rel="no-referrer"
                  className="glass-card border border-border-dark p-6 flex items-center justify-between group hover:border-cyber-lime transition-all block"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 border border-border-dark flex items-center justify-center group-hover:border-cyber-lime transition-colors">
                      <social.icon size={20} className="text-slate-500 group-hover:text-cyber-lime transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-mono text-xs uppercase tracking-widest text-white">{social.label}</h3>
                      <p className="font-mono text-[9px] text-slate-600 mt-1">{social.sub}</p>
                    </div>
                  </div>
                  <ArrowRight size={18} className="text-slate-700 group-hover:text-cyber-lime group-hover:translate-x-2 transition-all" />
                </a>
                {social.copy && (
                    <button 
                        onClick={() => handleCopy(social.copy || '')}
                        className="absolute right-14 top-1/2 -translate-y-1/2 font-mono text-[8px] text-cyber-lime opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-tighter"
                    >
                        {copyStatus === social.copy ? '[COPIED_TO_BUFFER]' : '[CLIPBOARD_COPY]'}
                    </button>
                )}
              </div>
            ))}
          </div>

          {/* Environmental Metrics */}
          <div className="glass-card border border-border-dark p-8 space-y-6">
            {[
              { label: 'Network_Latency', value: '24ms' },
              { label: 'Uptime_Stability', value: '99.98%' },
              { label: 'Encryption_Level', value: 'AES-256' }
            ].map((metric, i) => (
              <div key={i} className="flex justify-between items-end border-b border-border-dark/30 pb-3">
                <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">{metric.label}</span>
                <span className="font-mono text-cyber-lime text-xs font-bold">{metric.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
