import { ArrowLeft, Printer, Download } from 'lucide-react';
import { motion } from 'motion/react';

interface ResumeProps {
    onBack: () => void;
}

export function Resume({ onBack }: ResumeProps) {
    return (
        <main className="min-h-screen bg-white text-black p-4 md:p-12 font-sans selection:bg-cyber-lime/30 pt-32">
            <div className="max-w-[850px] mx-auto bg-white shadow-2xl p-8 md:p-16 border border-slate-200 relative">
                
                {/* PDF Controls Overlay (Hidden on Print) */}
                <div className="absolute -top-16 left-0 right-0 flex justify-between items-center print:hidden bg-background-dark p-4 rounded-t-lg border border-border-dark">
                    <button 
                        onClick={onBack}
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors font-mono text-xs uppercase"
                    >
                        <ArrowLeft size={14} /> Back to Labs
                    </button>
                    <div className="flex gap-4">
                        <button 
                            onClick={() => window.print()}
                            className="flex items-center gap-2 bg-cyber-lime text-black px-4 py-2 rounded-sm font-mono text-xs font-bold uppercase transition-transform active:scale-95"
                        >
                            <Printer size={14} /> Print / Save as PDF
                        </button>
                    </div>
                </div>

                {/* Header */}
                <header className="text-center border-b-2 border-black pb-6 mb-8">
                    <h1 className="text-4xl font-bold tracking-tight mb-2">RISHABH SHAN</h1>
                    <p className="text-lg font-medium text-slate-700 mb-4">AI Solutions Engineer | Full Stack Developer</p>
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-600 font-medium">
                        <span>rishabhshan7@gmail.com</span>
                        <span>+91-9205641721</span>
                        <span>New Delhi, India</span>
                        <a href="https://github.com/RishabhArt" target="_blank" className="hover:underline">github.com/RishabhArt</a>
                        <a href="https://leetcode.com/u/0cZJpLzG8U/" target="_blank" className="hover:underline">leetcode.com/u/0cZJpLzG8U/</a>
                    </div>
                </header>

                {/* Summary */}
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-3">Professional Summary</h2>
                    <p className="text-sm leading-relaxed text-slate-800">
                        Results-driven Software Developer with hands-on experience building AI-powered applications, automation workflows, and full-stack platforms. 
                        Proficient in Python, JavaScript, and TypeScript with practical knowledge of REST APIs, webhooks, and system integrations. 
                        Experienced in prompt engineering, LLM integration, and building AI agents using OpenAI, Claude, and Gemini. 
                        Familiar with automation concepts and eager to apply AI solutions to real-world business problems. 
                        Strong problem-solver with a passion for zero-defect delivery and systems that genuinely delight users.
                    </p>
                </section>

                {/* Experience */}
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-4">Professional Experience</h2>
                    
                    <div className="mb-6">
                        <div className="flex justify-between items-baseline mb-1">
                            <h3 className="font-bold text-base">Full Stack Developer</h3>
                            <span className="text-xs font-semibold text-slate-500">June 2025 – August 2025</span>
                        </div>
                        <p className="text-sm font-semibold italic text-slate-700 mb-2">adPlaya Enterprises | Marketing Technology Company</p>
                        <ul className="list-disc ml-4 text-sm space-y-1 text-slate-800">
                            <li>Translated business requirements into modular full-stack features including a real-time campaign analytics dashboard with RESTful API integrations and dynamic data visualisation.</li>
                            <li>Built an automated multi-platform content scheduler applying multi-step workflow logic and background job processing for reliable, on-time delivery.</li>
                            <li>Designed and implemented a drag-and-drop landing page builder with form integration, input validation, and database persistence — delivering a production-ready feature within sprint timelines.</li>
                        </ul>
                    </div>
                </section>

                {/* Technical Skills */}
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-4">Technical Skills</h2>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                        <div className="space-y-3">
                            <div>
                                <h4 className="text-[11px] font-bold uppercase text-slate-500">AI & Agents</h4>
                                <p className="text-sm">LLM Integration (Gemini, Claude, OpenAI), AI Agents, Prompt Engineering, RAG Systems, Vapi AI</p>
                            </div>
                            <div>
                                <h4 className="text-[11px] font-bold uppercase text-slate-500">Automation & Integrations</h4>
                                <p className="text-sm">REST APIs, Webhooks, System Integrations, N8N, Resend, Twilio</p>
                            </div>
                            <div>
                                <h4 className="text-[11px] font-bold uppercase text-slate-500">Languages</h4>
                                <p className="text-sm">TypeScript, JavaScript (ES6+), Python, Node.js, Express.js</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <h4 className="text-[11px] font-bold uppercase text-slate-500">Frontend & Frameworks</h4>
                                <p className="text-sm">React.js, Next.js, HTML5, CSS3, Tailwind CSS</p>
                            </div>
                            <div>
                                <h4 className="text-[11px] font-bold uppercase text-slate-500">Database & Backend</h4>
                                <p className="text-sm">PostgreSQL, MongoDB, MySQL, RESTful API Design, Database Design</p>
                            </div>
                            <div>
                                <h4 className="text-[11px] font-bold uppercase text-slate-500">DevOps & Cloud</h4>
                                <p className="text-sm">AWS (S3), Vercel, Docker, Git, GitHub, Agile / Scrum</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Featured Projects */}
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-4">Featured Projects</h2>
                    
                    <div className="mb-4">
                        <div className="flex justify-between items-baseline">
                            <h3 className="font-bold text-sm">CoinPulse India — Indian Market Analytics & Trading Platform</h3>
                            <span className="text-xs font-semibold text-slate-500">2026</span>
                        </div>
                        <p className="text-[11px] font-mono text-slate-500 mb-2">Next.js 16, React 19, TypeScript, Node.js, OpenAI API, Vercel KV, Upstox API</p>
                        <ul className="list-disc ml-4 text-[13px] space-y-1 text-slate-800">
                            <li>Architected a modular, full-stack fintech platform with market intelligence, instrument detail pages, and an OpenAI-powered AI trading coach.</li>
                            <li>Built a scalable API layer with 8+ RESTful routes handling market data shaping and real-time polling.</li>
                        </ul>
                    </div>

                    <div className="mb-4">
                        <div className="flex justify-between items-baseline">
                            <h3 className="font-bold text-sm">PawRescue — Full Stack Animal Rescue & Adoption Platform</h3>
                            <span className="text-xs font-semibold text-slate-500">2025</span>
                        </div>
                        <p className="text-[11px] font-mono text-slate-500 mb-2">React 18, TypeScript, Node.js, Express, PostgreSQL, JWT Auth</p>
                        <ul className="list-disc ml-4 text-[13px] space-y-1 text-slate-800">
                            <li>Designed and implemented a complete full-stack application with JWT-based authentication and role-based access control.</li>
                            <li>Built RESTful API endpoints for shelter management, adoption applications, and volunteer coordination.</li>
                        </ul>
                    </div>
                </section>

                {/* Education */}
                <section className="mb-8">
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-4">Education</h2>
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-bold text-sm">Bachelor of Technology — IT</h3>
                            <p className="text-xs text-slate-700">Guru Tegh Bahadur Institute of Technology (IPU)</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-sm">Higher Secondary Education</h3>
                            <p className="text-xs text-slate-700">Convent of Gagan Bharti, New Delhi</p>
                        </div>
                    </div>
                </section>

                {/* Footer / Certifications */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-200 pb-1 mb-4">Certifications</h2>
                    <div className="flex justify-between items-baseline mb-2">
                        <p className="text-sm font-semibold">LLM Engineering</p>
                        <span className="text-xs text-slate-500">Dec 2025</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                        <p className="text-sm font-semibold">Python Programming Bootcamp</p>
                        <span className="text-xs text-slate-500">Sept 2024</span>
                    </div>
                </section>

            </div>

            <style>{`
                @media print {
                    body { background: white !important; }
                    main { padding: 0 !important; margin: 0 !important; pt: 0 !important; }
                    .print\\:hidden { display: none !important; }
                    .shadow-2xl { box-shadow: none !important; }
                    .border { border: none !important; }
                }
            `}</style>
        </main>
    );
}
