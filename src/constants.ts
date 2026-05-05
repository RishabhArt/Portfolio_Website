import { LayoutGrid, Code2, Terminal, Cpu, Database, Cloud, MessageSquare, ExternalLink, Github, Linkedin, Mail, Download, CheckCircle2, Award, Zap } from 'lucide-react';

export type Section = 'home' | 'projects' | 'lab' | 'experience' | 'contact' | 'resume';

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  metrics?: { label: string; value: string }[];
  image: string;
  link: string;
  category: string;
  nodeId: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'coinpulse',
    title: 'CoinPulse India',
    description: 'Real-time cryptocurrency intelligence platform specifically architected for the Indian market. Utilizing proprietary polling mechanisms and AI-driven sentiment analysis.',
    tech: ['Next.js 16', 'React 19', 'OpenAI API', 'Vercel KV'],
    metrics: [{ label: 'Latency', value: '120ms' }, { label: 'Uptime', value: '99.9%' }],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-Bcqxp3rva8xk7GtvHc2bptJFN9i-ruJXBNGzJmhtxb9Fc8lIYXbE6wY9RaQk9FesaAHPENC2Y6PF_nL3QdTp2Jc-4cDxkcPF-sWpP6zhzu4huPfo664QoW6G7b9mVMsSp8admrSFUdPZkduVHyF0eLg-pHz9Ihk6luj6hukCktNW28ghcfTap6pHp7QJb9h_Xoe60ZdwxnMGpCGurItyl-r_53ccn-w5LGQo76Fuoqvkcyl1z9oOfCow7-_keExD_rUoUo20zA5c',
    link: 'https://coin-pulse-final.vercel.app',
    category: 'FinTech',
    nodeId: 'NODE_01'
  },
  {
    id: 'pawrescue',
    title: 'PawRescue',
    description: 'Full-stack animal rescue & adoption platform with multi-tenant shelter management, real-time geolocation tracking, and AI-powered pet profile generation.',
    tech: ['React 18', 'Node.js', 'PostgreSQL', 'JWT Auth'],
    metrics: [{ label: 'Users', value: '5k+' }, { label: 'Matches', value: '85%' }],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR4ljvmipXGEgK76ucRbZJgSDo_-4KnaadANEc5wX-oDfDsRvll3x0pyQVh-_n2CuD9xF7RghRWr3f0BuOHAPJL5kl0bXika2mh1hYNVPgT9f0OG2A14TNZTNIkg9NhfQ-ol3xVWvenaDysTrgJat1-7o5i004k7JKX2OYAQ2JRrQl0-HURABRy7VzcqAKn1no7xtYYwtcu-igvOX7D73YkBZmVexxIM79BVpn-_Zv2J-SSTyXktbR_YhvgnigY_lYddsFizwz8l5X',
    link: 'https://paw-rescue-liart.vercel.app',
    category: 'Social Impact',
    nodeId: 'NODE_02'
  },
  {
    id: 'codeflex',
    title: 'CodeFlex AI',
    description: 'Real-time AI fitness trainer using computer vision for pose detection and Gemini AI for personalized coaching and engaged voice feedback.',
    tech: ['Next.js', 'Gemini AI', 'Computer Vision', 'Vapi AI'],
    metrics: [{ label: 'Accuracy', value: '95%' }, { label: 'Latency', value: '250ms' }],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxQPOlAmsFY8OhPffko1mKyCjDijKQ0vhJCI3D32D33VnoFCtkghzZx8CjpnK-O4erMflxFJvVoCMsgiymYPZCEqAHB8Jp1WF897ddz67g4tl9xzPhecoDDXP7kg61ymOK280rf2avwr9TsqNAve0U6fM06juMNbG5cYlLj9uufBacdTdNG2lIuCu9d41lqPmhDLmjnbJsP3U20M_G4Yt-uB2_fs0anB04YeB8YUv1EhiwzGfDmhSvG2R8MEWr5u4Pp9mbJsHD0J-P',
    link: 'https://codeflex-ai-pi.vercel.app',
    category: 'HealthTech',
    nodeId: 'NODE_03'
  }
];

export const SKILLS = {
  backend: [
    { name: 'Laravel', level: 98, meta: 'PHP_FRAMEWORK' },
    { name: 'Node.js', level: 92, meta: 'JS_RUNTIME' },
    { name: 'PostgreSQL', level: 95, meta: 'DB_RELATIONAL' },
    { name: 'Redis', level: 85, meta: 'MEMORY_CACHE' }
  ],
  interface: [
    { name: 'Next.js / React', tags: ['SSR', 'TURBOPACK'], meta: 'CLIENT_ENGINE' },
    { name: 'Tailwind / Framer', tags: ['JIT', 'MOTION'], meta: 'VISUAL_ENGINE' }
  ],
  ai: [
    { name: 'LangChain / RAG', value: '0.4ms', meta: 'LLM_ORCHESTRATION', status: 'OPTIMIZED' },
    { name: 'Semantic Memory', value: 'PINECODE', meta: 'VECTOR_STORAGE', status: 'ACTIVE' }
  ],
  devops: [
    { name: 'Docker / K8s Cluster', status: 'HEALTHY', value: 100 },
    { name: 'AWS Elastic Provisioning', status: 'ACTIVE', value: 80 },
    { name: 'CI/CD Automated Pipelines', status: 'SYNCING', value: 45 }
  ]
};

export const EXPERIENCE = [
  {
    period: '2025 — PRESENT',
    company: 'LLM Engineering',
    role: 'Full Stack Developer',
    description: 'Advanced certification and practical execution of Large Language Model deployments and fine-tuning strategies.',
    achievements: [
      'Google Cloud Professional ML Engineer',
      'Advanced RAG Architectures [Cert]'
    ],
    id: 'CERT-01'
  },
  {
    period: '2019 — 2021',
    company: 'adPlaya Enterprises',
    role: 'Full Stack Developer',
    description: 'Architected distributed systems focusing on real-time data ingestion and display stability for enterprise ad networks.',
    kpis: [
      { label: 'KPI_METRIC', value: 'Reduced defect-resolution time by 42% via CI/CD optimization.' },
      { label: 'ARCH_REFACTOR', value: 'Migrated legacy PHP monolith to micro-services [Node.js/Go].' }
    ],
    tags: ['REACT', 'NODE.JS', 'REDIS', 'KUBERNETES'],
    id: 'EXP-01'
  }
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/RishabhArt',
  leetcode: 'https://leetcode.com/u/0cZJpLzG8U/',
  email: 'rishabhshan7@gmail.com'
};

