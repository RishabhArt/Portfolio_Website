import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { ArrowRight, Terminal, Github, Star, GitBranch, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../constants';
import { fetchGitHubRepos, GitHubRepo } from '../services/githubService';

export function Projects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastSynced, setLastSynced] = useState<Date>(new Date());

  const loadRepos = async () => {
    setLoading(true);
    const data = await fetchGitHubRepos('RishabhArt');
    setRepos(data);
    setLoading(false);
    setLastSynced(new Date());
  };

  useEffect(() => {
    loadRepos();
    // Auto refresh every 5 minutes
    const interval = setInterval(loadRepos, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-6 max-w-[1440px] mx-auto pt-32">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] text-cyber-lime border border-cyber-lime/30 px-2 py-1 bg-cyber-lime/5">
              [CMD_EXEC_02]
            </span>
            <div className="h-[1px] w-12 bg-border-dark" />
          </div>
          <h2 className="text-5xl font-bold text-white font-sans tracking-tight uppercase">Featured Executions</h2>
          <p className="font-mono text-[12px] text-slate-500 uppercase mt-2 tracking-widest">Active Production Nodes // High impact</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glass-card group relative p-6 rounded-sm glow-border transition-all flex flex-col h-full"
          >
            <div className="absolute top-4 right-6 font-mono text-[10px] text-slate-500 uppercase tracking-widest">
              [{project.nodeId}]
            </div>
            
            <div className="aspect-video mb-6 overflow-hidden relative rounded-sm border border-border-dark">
              <img 
                alt={project.title} 
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" 
                src={project.image} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent" />
              
              {/* Scan Overlay */}
              <div className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-cyber-lime/5 to-transparent animate-scan z-10 pointer-events-none" />
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="font-mono text-[10px] px-3 py-1 bg-cyber-lime/10 border border-cyber-lime/30 text-cyber-lime uppercase tracking-wider rounded-full">
                {project.category}
              </span>
              {project.tech.slice(0, 2).map((t) => (
                <span key={t} className="font-mono text-[10px] px-3 py-1 bg-surface-dark/50 border border-border-dark text-slate-400 uppercase tracking-wider rounded-full">
                  {t}
                </span>
              ))}
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyber-lime transition-colors">
              {project.title}
            </h3>
            
            <p className="text-slate-400 text-sm mb-8 leading-relaxed flex-grow">
              {project.description}
            </p>

            <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-auto">
              {project.metrics && (
                <div className="flex gap-4">
                  {project.metrics.map((m, i) => (
                    <div key={i} className="flex flex-col">
                      <span className="font-mono text-[8px] text-slate-500">{m.label}</span>
                      <span className="font-mono text-[11px] text-cyber-lime font-bold">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}
              <a 
                href={project.link} 
                target="_blank" 
                rel="no-referrer"
                className="font-mono text-[10px] uppercase text-slate-400 hover:text-cyber-lime flex items-center gap-2 group-hover:gap-3 transition-all"
              >
                DEPLOY_VIEW <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* GitHub Repository Archive */}
      <div className="mt-32">
        <div className="flex items-center gap-4 mb-12">
            <Github className="text-cyber-lime" size={32} />
            <div className="flex-grow">
                <h2 className="text-3xl font-bold text-white uppercase tracking-tight">Repository Archive</h2>
                <div className="flex items-center gap-3">
                  <p className="font-mono text-[10px] text-slate-500 tracking-[0.2em] mt-1">LATEST_COMMITS_STREAM // GITHUB://RISHABHART</p>
                  <span className="font-mono text-[8px] text-slate-700 uppercase tracking-widest mt-1 hidden md:block">
                    Last sync: {lastSynced.toLocaleTimeString()}
                  </span>
                </div>
            </div>
            <button 
              onClick={loadRepos}
              className="px-4 py-2 border border-border-dark font-mono text-[9px] text-slate-400 hover:text-cyber-lime hover:border-cyber-lime transition-all uppercase tracking-widest"
              disabled={loading}
            >
              {loading ? 'SYNCING...' : 'FORCE_REFRESH'}
            </button>
        </div>

        {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
                <div className="w-12 h-12 border-2 border-cyber-lime border-t-transparent rounded-full animate-spin"></div>
                <span className="font-mono text-[10px] text-cyber-lime animate-pulse">SYNCHRONIZING_GITHUB_NODES...</span>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {repos.map((repo, idx) => (
                    <motion.a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="no-referrer"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        viewport={{ once: true }}
                        className="glass-card p-6 border border-border-dark hover:border-cyber-lime/50 group transition-all"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <Terminal size={18} className="text-slate-500 group-hover:text-cyber-lime transition-colors" />
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1 font-mono text-[9px] text-slate-500">
                                    <Star size={10} /> {repo.stargazers_count}
                                </div>
                                <div className="flex items-center gap-1 font-mono text-[9px] text-slate-500">
                                    <GitBranch size={10} /> {repo.forks_count}
                                </div>
                            </div>
                        </div>
                        
                        <h3 className="text-sm font-bold text-white mb-2 font-mono group-hover:text-cyber-lime truncate uppercase">
                            {repo.name.replace(/-/g, '_')}
                        </h3>
                        
                        <p className="text-slate-500 text-[11px] mb-6 line-clamp-2 min-h-[32px] font-sans">
                            {repo.description || 'No descriptive technical documentation provided for this specific repository.'}
                        </p>

                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                            <span className="font-mono text-[9px] text-blue-400 capitalize">{repo.language || 'Config'}</span>
                            <span className="font-mono text-[8px] text-slate-600">v{repo.updated_at.split('T')[0].replace(/-/g, '.')}</span>
                        </div>
                    </motion.a>
                ))}
            </div>
        )}
      </div>
    </section>
  );
}
