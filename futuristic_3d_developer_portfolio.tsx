import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, Cpu, Code2, Globe, Database, Award, Send, 
  ExternalLink, Github, Mail, Sparkles, 
  ShieldCheck, Bot, FileText, Layers, CheckCircle2, 
  Menu, X, ChevronRight, Server, Eye
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  tag: string;
  summary: string;
  details: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  img: string;
  accent: string;
}

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  description: string;
  badgeColor: string;
  imgPlaceholder: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [activeRoleIndex, setActiveRoleIndex] = useState<number>(0);

  // Profile avatar
  const avatarUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState<{ state: 'idle' | 'loading' | 'success' | 'error'; message: string }>({ state: 'idle', message: '' });

  // Rotating hero roles
  const roles = [
    'Full-Stack Developer',
    'Ethereum Blockchain Architect',
    'Generative AI & Agentic Engineer',
    'Cloud & Vector RAG Specialist'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [roles.length]);

  // Close modals and mobile menu on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedCert(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 3D Canvas Particle Network Background
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId = 0;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = Math.min(Math.floor(width / 16), 85);
    const particles: Particle[] = [];
    const colors = ['#06b6d4', '#8b5cf6', '#ec4899', '#3b82f6', '#10b981'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        size: Math.random() * 2.8 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.6 + 0.2
      });
    }

    const mouse: { x: number | null; y: number | null; radius: number } = { x: null, y: null, radius: 140 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0.01 && dist < mouse.radius) {
            p.x -= (dx / dist) * 1.5;
            p.y -= (dy / dist) * 1.5;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();

        ctx.shadowBlur = 0;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / 110) * 0.22;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Filterable Skills Data
  const skillCategories = [
    {
      title: 'AI, LLMs & Agentic Systems',
      icon: <Bot className="w-5 h-5 text-cyan-400" />,
      color: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30',
      skills: [
        'AMD Instinct MI300X', 'GPU Computing', 'Retrieval-Augmented Generation (RAG)',
        'FAISS Vector DB', 'Google Gemini 2.5', 'Large Language Models (LLMs)',
        'Agentic AI Workflows', 'n8n Automation', 'Prompt Engineering', 'NLP', 'Cursor AI'
      ]
    },
    {
      title: 'Blockchain & Web3 Ecosystem',
      icon: <Layers className="w-5 h-5 text-purple-400" />,
      color: 'from-purple-500/20 to-pink-500/20 border-purple-500/30',
      skills: [
        'Solidity', 'Ethereum EVM', 'Smart Contracts', 'Hardhat',
        'Ethers.js', 'Web3.js', 'MetaMask Auth', 'Cryptographic Hashing', 'dApp Architecture'
      ]
    },
    {
      title: 'Full-Stack & Cloud Architecture',
      icon: <Server className="w-5 h-5 text-emerald-400" />,
      color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
      skills: [
        'React.js', 'Vite', 'Node.js', 'Express.js', 'Python',
        'FastAPI', 'Flask', 'Google Cloud Platform (GCP)', 'Microsoft Azure',
        'Docker', 'Tailwind CSS', 'HTML5 / CSS3'
      ]
    },
    {
      title: 'Databases & Developer Tooling',
      icon: <Database className="w-5 h-5 text-amber-400" />,
      color: 'from-amber-500/20 to-orange-500/20 border-amber-500/30',
      skills: [
        'MongoDB Atlas', 'PostgreSQL', 'Cloud Firestore', 'Firebase',
        'MySQL', 'XAMPP', 'Git & GitHub', 'REST APIs', 'Socket.IO', 'JWT Auth'
      ]
    }
  ];

  // Projects with condensed punchy descriptions, live & github links
  const projectsData: Project[] = [
    {
      id: 'documind-ai',
      title: 'DocuMind AI — Intelligent Document Q&A',
      tag: 'AI / GenAI',
      summary: 'High-performance RAG document Q&A engine combining FAISS vector search, local Qwen LLM via vLLM, and accelerated on AMD Instinct MI300X GPU infrastructure.',
      details: 'Processes multi-format files (PDF, DOCX, TXT) with semantic chunking, vector embeddings, and verified source citations. Engineered with FastAPI, Docker, and React dashboard.',
      tech: ['AMD MI300X', 'FAISS', 'vLLM', 'FastAPI', 'React', 'Sentence Transformers'],
      liveUrl: 'https://documind-ai.vercel.app',
      githubUrl: 'https://github.com/vikas-bhagat233/documind-ai',
      img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=700&q=80',
      accent: 'cyan'
    },
    {
      id: 'vortex-dapp',
      title: 'Vortex — Decentralized Voting DApp',
      tag: 'Web3',
      summary: 'Immutable, tamper-proof blockchain voting platform deployed on Ethereum with gas-efficient Solidity smart contracts and MetaMask transaction signing.',
      details: 'Features wallet-based anti-double-voting validation, real-time election lifecycle status, and a sleek decentralized UI connected through Ethers.js and Hardhat testnets.',
      tech: ['Solidity', 'Ethereum', 'Hardhat', 'Ethers.js', 'MetaMask', 'Web3'],
      liveUrl: 'https://vortex-voting.web.app',
      githubUrl: 'https://github.com/vikas-bhagat233/vortex-voting-dapp',
      img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=700&q=80',
      accent: 'purple'
    },
    {
      id: 'voiceforge-ai',
      title: 'VoiceForge AI — Real-Time Agentic Voice Hub',
      tag: 'AI / GenAI',
      summary: 'Voice-first multi-agent productivity system with real-time barge-in, Qdrant vector retrieval, dynamic Gemini tool routing, and automated calendar/task execution.',
      details: 'Employs backend credential isolation, live audio streaming, user-scoped vector filtering, and human-in-the-loop approvals for sensitive external operations.',
      tech: ['AssemblyAI', 'Google Gemini', 'Qdrant', 'Node.js', 'WebSockets', 'Tailwind'],
      liveUrl: 'https://voiceforge-ai.pages.dev',
      githubUrl: 'https://github.com/vikas-bhagat233/voiceforge-ai',
      img: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=700&q=80',
      accent: 'emerald'
    },
    {
      id: 'docusphere',
      title: 'DocuSphere — AI-Powered Document Vault',
      tag: 'Full Stack',
      summary: 'Secure cloud document repository with intelligent AI context discovery, trash recovery, public portfolio sharing, and Gemini DocuBot conversational assistance.',
      details: 'Full-stack production setup featuring JWT + Bcrypt protection, Cloudinary asset storage, MongoDB Atlas schema management, and Netlify/Render deployment pipelines.',
      tech: ['React 18', 'Node.js', 'Express', 'MongoDB Atlas', 'Gemini Flash', 'Cloudinary'],
      liveUrl: 'https://docusphere-vault.netlify.app',
      githubUrl: 'https://github.com/vikas-bhagat233/docusphere-document-vault',
      img: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=700&q=80',
      accent: 'blue'
    },
    {
      id: 'ai-smart-assistant',
      title: 'AI Smart Assistant Web Application',
      tag: 'AI / GenAI',
      summary: 'Contextual AI conversational hub with JWT refresh auth, Socket.IO live collaboration, document Q&A, and voice audio input/playback powered by Google Gemini API.',
      details: 'Equipped with persistent chats, search, pinning, group channels with invitation links, multi-theme customization, and high-concurrency Flask/MongoDB backend.',
      tech: ['Python Flask', 'Socket.IO', 'Gemini API', 'MongoDB Atlas', 'JWT', 'JS'],
      liveUrl: 'https://ai-smart-assistant.onrender.com',
      githubUrl: 'https://github.com/vikas-bhagat233/ai-smart-assistant',
      img: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=700&q=80',
      accent: 'amber'
    },
    {
      id: 'intellmeet',
      title: 'IntellMeet — Real-Time AI Workspace',
      tag: 'Full Stack',
      summary: 'Next-gen collaborative meeting suite integrating WebRTC video conferencing, low-latency Socket.io sync, collaborative notes, and automated AI meeting summaries.',
      details: 'Features action-item extraction from conversations, live chat, multi-peer video links, cloud media recording, and project-based follow-up task trackers.',
      tech: ['WebRTC', 'Socket.io', 'React', 'Node.js', 'Express', 'MongoDB'],
      liveUrl: 'https://intellmeet-collab.vercel.app',
      githubUrl: 'https://github.com/vikas-bhagat233/intellmeet-platform',
      img: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=700&q=80',
      accent: 'cyan'
    },
    {
      id: 'personalized-rag',
      title: 'Personalized RAG System',
      tag: 'AI / GenAI',
      summary: 'Interactive semantic document interrogation pipeline utilizing LangChain, FAISS vector indexing, and Google Gemini for citation-backed query answering.',
      details: 'Splits PDFs into intelligent segments, indexes embeddings via Sentence Transformers, and streams context-aware answers through an interactive Streamlit UI.',
      tech: ['LangChain', 'Streamlit', 'FAISS', 'PyPDF', 'Gemini API', 'Python'],
      liveUrl: 'https://rag-assistant-vikas.streamlit.app',
      githubUrl: 'https://github.com/vikas-bhagat233/personalized-rag-system',
      img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80',
      accent: 'purple'
    }
  ];

  // Certifications & Hackathons data
  const certifications: Certification[] = [
    {
      id: 'udemy-n8n',
      title: 'AI Builder: Agents, Voice & n8n Automations',
      issuer: 'Udemy (Ligency & Ed Donner)',
      date: 'Aug 2026',
      credentialId: 'UC-a401c793-1beb-4744-a1c4-650cdab9946e',
      description: 'Mastered Agentic RAG, MCP tool execution, Voice Agents with ElevenLabs, and multi-model routing via OpenAI, Gemini & Ollama in n8n workflows.',
      badgeColor: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300',
      imgPlaceholder: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'oracle-oci-ai',
      title: 'OCI 2025 Certified AI Foundations Associate',
      issuer: 'Oracle University',
      date: 'Oct 2025',
      credentialId: '102821408OCI25AICFA',
      description: 'Validation of foundational AI/ML architectures, Deep Learning principles, Large Language Models, and Oracle Cloud GenAI cloud services.',
      badgeColor: 'border-red-500/40 bg-red-950/20 text-red-300',
      imgPlaceholder: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'udemy-solidity',
      title: 'Ethereum Blockchain Developer Bootcamp',
      issuer: 'Udemy (Solidified Masterclass)',
      date: 'Jan 2026',
      credentialId: 'UC-SOL-ETH-2026-V889',
      description: 'Rigorous engineering of Solidity smart contracts, EVM security vulnerabilities, Hardhat automated testing, gas optimizations, and Web3 dApp integrations.',
      badgeColor: 'border-purple-500/40 bg-purple-950/20 text-purple-300',
      imgPlaceholder: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'lablab-voice',
      title: 'AssemblyAI - Voice Agent Hackathon',
      issuer: 'lablab.ai',
      date: 'Sep 2026',
      credentialId: 'CMUQVOL9P00GNS60151NTNNIO',
      description: 'Architected and presented VoiceForge AI in high-velocity competitive sprint, achieving top finalist recognition for low-latency streaming agent architecture.',
      badgeColor: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300',
      imgPlaceholder: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const filteredProjects = activeCategory === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.tag === activeCategory);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormStatus({ state: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    setFormStatus({ state: 'loading', message: 'Sending message to Vikas via MongoDB Atlas...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage
        })
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.success) {
        throw new Error(payload.error || 'Failed to send message.');
      }

      setFormStatus({
        state: 'success',
        message: payload.message || `Thank you, ${trimmedName}! Your message has been received.`
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to send message.';
      setFormStatus({ state: 'error', message });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#060814] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      
      {/* 3D WebGL / Particle Canvas Background */}
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 pointer-events-none z-0 opacity-70"
      />

      {/* Futuristic Ambient Glow Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[550px] h-[550px] rounded-full bg-cyan-600/15 blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[160px] pointer-events-none -z-10" />
      <div className="fixed top-[40%] right-[15%] w-[450px] h-[450px] rounded-full bg-pink-600/10 blur-[150px] pointer-events-none -z-10" />

      {/* Top Glassmorphic Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#060814]/75 border-b border-cyan-500/20 px-4 sm:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-[2px] shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-all duration-300">
              <div className="w-full h-full bg-[#0b0f1f] rounded-[10px] flex items-center justify-center">
                <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 text-lg">VB</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold tracking-wider text-sm sm:text-base group-hover:text-cyan-300 transition-colors">
                VIKAS BHAGAT
              </span>
              <span className="text-[10px] text-cyan-400/80 font-mono tracking-widest flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                AI & WEB3 ARCHITECT
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
            {['home', 'about', 'education', 'skills', 'projects', 'certifications', 'contact'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setActiveSection(item)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeSection === item 
                    ? 'text-cyan-300 bg-cyan-950/60 border border-cyan-500/40 shadow-sm shadow-cyan-500/20' 
                    : 'hover:text-white hover:bg-white/5'
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Direct CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              className="relative px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-95 transition-all"
            >
              Let's Connect
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:text-white"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-cyan-500/20 flex flex-col space-y-2 bg-[#080d22]/95 backdrop-blur-2xl rounded-2xl p-4 shadow-2xl">
            {['home', 'about', 'education', 'skills', 'projects', 'certifications', 'contact'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => {
                  setActiveSection(item);
                  setMenuOpen(false);
                }}
                className="px-3 py-2 rounded-lg text-sm font-medium capitalize text-slate-200 hover:text-cyan-300 hover:bg-white/5 flex items-center justify-between"
              >
                <span>{item}</span>
                <ChevronRight className="w-4 h-4 text-cyan-400/50" />
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="w-full block text-center py-2.5 rounded-xl text-xs font-bold uppercase bg-gradient-to-r from-cyan-500 to-purple-600 text-white"
              >
                Get in Touch
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 pt-20">

        {/* HERO SECTION */}
        <section id="home" className="min-h-[92vh] flex items-center justify-center px-4 sm:px-8 py-16 relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Hero Text & Dynamic CTA */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-950/30 text-cyan-300 text-xs font-mono shadow-md shadow-cyan-500/20 animate-bounce">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Available for Pioneering AI & Web3 Roles</span>
              </div>

              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-pink-500 drop-shadow-[0_0_35px_rgba(6,182,212,0.4)]">
                  Vikas Bhagat
                </span>
                <span className="text-xs sm:text-sm font-normal text-slate-400 ml-3 inline-block align-middle px-2.5 py-0.5 rounded-md border border-slate-700 bg-slate-800/60 font-mono">
                  He / Him
                </span>
              </h1>

              {/* Dynamic Switching Subtitle */}
              <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start overflow-hidden">
                <span className="text-xl sm:text-2xl font-mono text-cyan-300 font-semibold flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-purple-400" />
                  <span className="border-r-2 border-cyan-400 pr-1 animate-pulse">
                    {roles[activeRoleIndex]}
                  </span>
                </span>
              </div>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                B.Tech Computer Engineering ’27 at Don Bosco Institute of Technology (D.B.I.T). 
                Passionate about merging <strong>GPU-Accelerated GenAI</strong>, <strong>Agentic Workflows</strong>, 
                and <strong>Ethereum Smart Contracts</strong> to engineer scalable, high-impact decentralized systems.
              </p>

              {/* CTA Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-semibold text-sm shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Code2 className="w-4 h-4" />
                  <span>Explore 7+ Live Projects</span>
                </a>

                <a
                  href="#contact"
                  className="px-6 py-3 rounded-xl border border-cyan-500/40 bg-cyan-950/20 text-cyan-300 font-semibold text-sm hover:bg-cyan-500/10 hover:border-cyan-400 transition-all flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Get in Touch</span>
                </a>

                <a
                  href="https://github.com/vikas-bhagat233"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-500 transition-all shadow-md"
                  title="View Vikas's GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href="mailto:bhagatvikas554@gmail.com"
                  className="p-3 rounded-xl border border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-500 transition-all shadow-md"
                  title="Direct Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>

              {/* Quick High-Impact Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80">
                <div className="p-3 rounded-xl bg-[#0e142a]/80 border border-cyan-500/20 text-center">
                  <div className="text-2xl font-black text-cyan-400 font-mono">9.27</div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">DBIT CGPA</div>
                </div>
                <div className="p-3 rounded-xl bg-[#0e142a]/80 border border-purple-500/20 text-center">
                  <div className="text-2xl font-black text-purple-400 font-mono">7+</div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Full Deployments</div>
                </div>
                <div className="p-3 rounded-xl bg-[#0e142a]/80 border border-emerald-500/20 text-center">
                  <div className="text-2xl font-black text-emerald-400 font-mono">4+</div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Certifications</div>
                </div>
                <div className="p-3 rounded-xl bg-[#0e142a]/80 border border-pink-500/20 text-center">
                  <div className="text-2xl font-black text-pink-400 font-mono">LabLab</div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Hackathon Finalist</div>
                </div>
              </div>

            </div>

            {/* Right Column: 3D Holographic Card & Avatar Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group w-full max-w-sm">
                
                {/* Multi-layered Neon Ambient Aura */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 opacity-60 blur-2xl group-hover:opacity-100 transition duration-700 group-hover:scale-105"></div>
                
                {/* Futuristic Glass Container */}
                <div className="relative rounded-3xl bg-[#0a0f24]/90 backdrop-blur-2xl border border-cyan-400/40 p-6 shadow-2xl flex flex-col items-center text-center overflow-hidden">
                  
                  {/* Subtle Grid Accent Lines */}
                  <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

                  {/* 3D Holographic Avatar Frame */}
                  <div className="relative mb-4">
                    <div className="w-44 h-44 sm:w-48 sm:h-48 rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-indigo-500 to-pink-500 shadow-2xl shadow-cyan-500/40 animate-[spin_18s_linear_infinite]">
                      <div className="w-full h-full rounded-full bg-[#070b1a]" />
                    </div>

                    <img 
                      src={avatarUrl} 
                      alt="Vikas Bhagat" 
                      className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] rounded-full object-cover object-top border-2 border-cyan-400/60 shadow-inner"
                    />

                    {/* Online / Active Indicator */}
                    <div className="absolute bottom-2 right-4 px-2.5 py-0.5 rounded-full bg-[#080e22] border border-emerald-400 text-emerald-400 text-[10px] font-mono flex items-center gap-1 shadow-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      <span>ACTIVE</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-wide">Vikas Bhagat</h3>
                  <p className="text-xs text-cyan-300 font-mono mt-1">DBIT ’27 • Mumbai, India</p>

                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                      ⚡ MI300X Compute
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-purple-950/60 text-purple-300 border border-purple-500/30">
                      ⛓️ Solidity Web3
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
                      🤖 n8n & RAG
                    </span>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ABOUT & EDUCATION SECTION */}
        <section id="about" className="py-20 px-4 sm:px-8 border-t border-slate-800/60 bg-[#080d22]/50 relative">
          <div className="max-w-7xl mx-auto space-y-16">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/20 text-purple-300 text-xs font-mono uppercase tracking-widest">
                <Cpu className="w-3.5 h-3.5" />
                <span>Background & Trajectory</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
                About & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Education</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Engineering intelligent systems through rigorous academic grounding and hands-on industry internship experience.
              </p>
            </div>

            {/* Split Grid: Narrative & Education Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Narrative Card */}
              <div className="lg:col-span-5 p-7 rounded-3xl bg-[#0c122c]/80 backdrop-blur-xl border border-cyan-500/25 shadow-xl space-y-5">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-cyan-400" />
                  Engineering Philosophy
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  As a Computer Engineering student at <strong>Don Bosco Institute of Technology (D.B.I.T)</strong> (B.E., expected May 2027), I focus on building resilient, automated architectures by integrating <strong>Generative AI, n8n workflow pipelines, and Google Cloud Platform (GCP)</strong>.
                </p>

                <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-2">
                  <div className="text-xs font-mono font-bold uppercase text-cyan-300 flex items-center gap-2">
                    <Award className="w-4 h-4 text-cyan-400" />
                    Web Development Internship • Zidio Development
                  </div>
                  <p className="text-xs text-slate-300 leading-normal">
                    Collaborated with cross-functional software teams to engineer production modules, refining skills in scalable system design, API performance, and continuous integration.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Key Engineering Tenets</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/5 text-slate-200">
                      ⚡ GPU-Accelerated LLMs
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 border border-white/5 text-slate-200">
                      🔒 Zero-Trust Web3 DApps
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 border border-white/5 text-slate-200">
                      🧠 Contextual RAG Vector Search
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 border border-white/5 text-slate-200">
                      🤖 Multi-Agent Orchestration
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Education Timeline */}
              <div id="education" className="lg:col-span-7 space-y-4">
                
                {/* DBIT Card */}
                <div className="relative group p-6 rounded-3xl bg-[#0c122c]/80 backdrop-blur-xl border border-cyan-500/30 hover:border-cyan-400 shadow-lg transition-all duration-300 hover:translate-x-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        Don Bosco Institute of Technology (D.B.I.T)
                      </h4>
                      <p className="text-sm text-cyan-400 font-medium">B.E., Computer Engineering</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 w-fit">
                      Aug 2023 – May 2027
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">Current Grade:</span>
                      <span className="text-base font-extrabold text-emerald-400 font-mono bg-emerald-950/50 px-2.5 py-0.5 rounded-md border border-emerald-500/30">
                        9.27 / 10.00 CGPA
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300">
                        C Language
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300">
                        Microsoft Azure
                      </span>
                    </div>
                  </div>
                </div>

                {/* SMT CHM College Card */}
                <div className="relative group p-6 rounded-3xl bg-[#0c122c]/80 backdrop-blur-xl border border-purple-500/30 hover:border-purple-400 shadow-lg transition-all duration-300 hover:translate-x-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                        SMT. CHM College, Ulhasnagar - 03
                      </h4>
                      <p className="text-sm text-purple-400 font-medium">Higher Secondary Certificate (HSC)</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-purple-950/80 text-purple-300 border border-purple-500/40 w-fit">
                      Oct 2021 – Mar 2023
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">Score:</span>
                      <span className="text-base font-extrabold text-purple-300 font-mono bg-purple-950/50 px-2.5 py-0.5 rounded-md border border-purple-500/30">
                        86.67%
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300">
                        HTML5
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300">
                        CSS3 Web Layouts
                      </span>
                    </div>
                  </div>
                </div>

                {/* Fatima High School Card */}
                <div className="relative group p-6 rounded-3xl bg-[#0c122c]/80 backdrop-blur-xl border border-pink-500/30 hover:border-pink-400 shadow-lg transition-all duration-300 hover:translate-x-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-pink-300 transition-colors">
                        Fatima High School (Badlapur)
                      </h4>
                      <p className="text-sm text-pink-400 font-medium">Secondary School Certificate (SSC)</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-pink-950/80 text-pink-300 border border-pink-500/40 w-fit">
                      Jun 2009 – May 2021
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400">Score:</span>
                      <span className="text-base font-extrabold text-pink-300 font-mono bg-pink-950/50 px-2.5 py-0.5 rounded-md border border-pink-500/30">
                        95.4% Distinction
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 italic">Academic Excellence</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-20 px-4 sm:px-8 border-t border-slate-800/60 relative">
          <div className="max-w-7xl mx-auto space-y-12">
            
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-300 text-xs font-mono uppercase tracking-widest">
                <Code2 className="w-3.5 h-3.5" />
                <span>Technical Arsenal</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
                Categorized <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-blue-500">Skills Matrix</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Engineered with high-throughput cloud compute, decentralized smart contracts, and production AI tools.
              </p>
            </div>

            {/* Categorized Interactive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillCategories.map((cat, idx) => (
                <div 
                  key={idx}
                  className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${cat.color} backdrop-blur-xl border shadow-xl hover:scale-[1.01] transition-all duration-300`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-[#090d22] border border-white/10 shadow-md">
                      {cat.icon}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-wide">
                      {cat.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-mono bg-[#070b1e]/80 border border-white/10 text-slate-200 hover:text-white hover:border-cyan-400/60 hover:bg-cyan-950/40 hover:shadow-md hover:shadow-cyan-500/20 transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-20 px-4 sm:px-8 border-t border-slate-800/60 bg-[#080d22]/50 relative">
          <div className="max-w-7xl mx-auto space-y-12">
            
            {/* Header & Filter Tabs */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/30 bg-pink-950/20 text-pink-300 text-xs font-mono uppercase tracking-widest">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Production Implementations</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
                  Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400">Projects</span>
                </h2>
                <p className="text-slate-400 text-sm sm:text-base">
                  Concise, production-grade applications engineered with live deployments, scalable backends, and open GitHub repositories.
                </p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {['All', 'AI / GenAI', 'Web3', 'Full Stack'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      activeCategory === cat
                        ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30'
                        : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group relative rounded-3xl bg-[#0d1433]/90 backdrop-blur-xl border border-white/10 hover:border-cyan-400/50 shadow-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-cyan-500/15"
                >
                  
                  {/* Card Image Slot */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img 
                      src={project.img} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1433] via-transparent to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-[#080e22]/90 backdrop-blur-md border border-cyan-400/40 text-cyan-300">
                      {project.tag}
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                      
                      <p className="mt-2 text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>
                    </div>

                    {/* Tech Badges */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-cyan-950/40 border border-cyan-500/20 text-cyan-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action Links: Live & GitHub */}
                      <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="text-xs text-slate-400 hover:text-cyan-300 font-mono flex items-center gap-1 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Details</span>
                        </button>

                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 border border-white/10 text-slate-200 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Code</span>
                          </a>

                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all flex items-center gap-1.5"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CERTIFICATIONS & HACKATHONS */}
        <section id="certifications" className="py-20 px-4 sm:px-8 border-t border-slate-800/60 relative">
          <div className="max-w-7xl mx-auto space-y-12">
            
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-950/20 text-emerald-300 text-xs font-mono uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Credentials</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
                Certifications & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400">Hackathons</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Industry accreditations in Agentic AI, Oracle OCI Foundations, Ethereum Solidity, and Competitive Voice Hackathons.
              </p>
            </div>

            {/* Certifications Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="group p-6 sm:p-7 rounded-3xl bg-[#0c122c]/85 backdrop-blur-xl border border-white/10 hover:border-emerald-400/50 shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-mono border ${cert.badgeColor}`}>
                        {cert.issuer}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        Issued: {cert.date}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {cert.title}
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  {/* Credential ID and Preview Trigger */}
                  <div className="pt-4 border-t border-slate-800 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-mono">Credential ID:</span>
                      <span className="font-mono text-cyan-300 font-medium bg-black/40 px-2 py-0.5 rounded border border-white/5 truncate max-w-[200px]" title={cert.credentialId}>
                        {cert.credentialId}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
                      >
                        <FileText className="w-3.5 h-3.5 text-cyan-400" />
                        <span>View Certificate Space</span>
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 px-4 sm:px-8 border-t border-slate-800/60 bg-[#080d22]/50 relative">
          <div className="max-w-7xl mx-auto space-y-12">
            
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-300 text-xs font-mono uppercase tracking-widest">
                <Mail className="w-3.5 h-3.5" />
                <span>Direct Dispatch</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
                Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">Touch</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Have an AI project, smart contract inquiry, or engineering opportunity? Drop a message below.
              </p>
            </div>

            {/* Split Contact Grid: Direct Info & Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Direct Links */}
              <div className="lg:col-span-5 space-y-6">
                
                <div className="p-7 rounded-3xl bg-[#0c122c]/85 backdrop-blur-xl border border-cyan-500/25 shadow-xl space-y-6">
                  <h3 className="text-xl font-bold text-white">Contact Information</h3>
                  
                  <div className="space-y-4">
                    <a 
                      href="mailto:bhagatvikas554@gmail.com" 
                      className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-400/40 hover:bg-cyan-950/20 transition-all group"
                    >
                      <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 font-mono">Personal Email</div>
                        <div className="text-sm font-semibold text-white group-hover:text-cyan-300">
                          bhagatvikas554@gmail.com
                        </div>
                      </div>
                    </a>

                    <a 
                      href="https://github.com/vikas-bhagat233" 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-400/40 hover:bg-purple-950/20 transition-all group"
                    >
                      <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
                        <Github className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 font-mono">GitHub Profile</div>
                        <div className="text-sm font-semibold text-white group-hover:text-purple-300">
                          github.com/vikas-bhagat233
                        </div>
                      </div>
                    </a>

                    <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/5">
                      <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 font-mono">Location & Campus</div>
                        <div className="text-sm font-semibold text-white">
                          Mumbai, Maharashtra • DBIT ’27
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Right Column: Clean Form */}
              <div className="lg:col-span-7">
                <form 
                  onSubmit={handleFormSubmit}
                  className="p-7 sm:p-9 rounded-3xl bg-[#0c122c]/85 backdrop-blur-xl border border-white/10 shadow-2xl space-y-5"
                >
                  <h3 className="text-xl font-bold text-white flex items-center justify-between">
                    <span>Send a Dispatch</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300">Your Name *</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Vikas / Recruiter / Collaborator"
                        className="w-full px-4 py-3 rounded-xl bg-[#070b1e] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300">Your Email *</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#070b1e] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Subject</label>
                    <input 
                      type="text" 
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Collaboration / Project / Full-Stack & AI Role"
                      className="w-full px-4 py-3 rounded-xl bg-[#070b1e] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300">Message *</label>
                    <textarea 
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Vikas, I was impressed by your AMD MI300X RAG and Ethereum smart contracts work..."
                      className="w-full px-4 py-3 rounded-xl bg-[#070b1e] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                    />
                  </div>

                  {/* Feedback Notification */}
                  {formStatus.message && (
                    <div className={`p-3.5 rounded-xl text-xs font-mono flex items-center gap-2 ${
                      formStatus.state === 'success' 
                        ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-300' 
                        : formStatus.state === 'error'
                        ? 'bg-red-950/60 border border-red-500/50 text-red-300'
                        : 'bg-cyan-950/60 border border-cyan-500/50 text-cyan-300'
                    }`}>
                      {formStatus.state === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      <span>{formStatus.message}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formStatus.state === 'loading'}
                    className="w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{formStatus.state === 'loading' ? 'Sending...' : 'Dispatch Message'}</span>
                  </button>
                </form>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-[#04060f] py-10 px-4 sm:px-8 text-center text-slate-400 text-xs font-mono relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
            VIKAS BHAGAT • PORTFOLIO
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <a href="https://github.com/vikas-bhagat233" target="_blank" rel="noreferrer" className="hover:text-cyan-400">GitHub</a>
            <span>•</span>
            <a href="mailto:bhagatvikas554@gmail.com" className="hover:text-cyan-400">Email</a>
            <span>•</span>
            <a href="#home" className="hover:text-cyan-400">Back to Top ↑</a>
          </div>
        </div>
      </footer>

      {/* PROJECT DETAILS MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-3xl bg-[#0d1433] border border-cyan-400/50 p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">{selectedProject.tag}</span>
                <h3 className="text-2xl font-bold text-white mt-1">{selectedProject.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <img 
              src={selectedProject.img} 
              alt={selectedProject.title} 
              className="w-full h-56 rounded-2xl object-cover border border-white/10"
            />

            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase text-slate-400">Architecture & Engineering:</h4>
              <p className="text-slate-200 text-sm leading-relaxed">{selectedProject.details}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase text-slate-400">Technologies Employed:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg text-xs font-mono bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 border border-white/10 text-white hover:bg-white/10 flex items-center gap-1.5"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>

              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 flex items-center gap-1.5"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live Application</span>
              </a>
            </div>

          </div>
        </div>
      )}

      {/* CERTIFICATE VIEWER MODAL */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-3xl bg-[#0c122c] border border-emerald-400/50 p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-emerald-400">{selectedCert.issuer}</span>
                <h3 className="text-2xl font-bold text-white mt-1">{selectedCert.title}</h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">Credential ID: {selectedCert.credentialId}</p>
              </div>
              <button 
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-emerald-500/40 p-2 bg-[#060917]">
              <img 
                src={selectedCert.imgPlaceholder} 
                alt={selectedCert.title} 
                className="w-full h-64 object-cover rounded-xl"
              />
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-mono">
              Authenticated under credential identifier <strong>{selectedCert.credentialId}</strong>.
            </p>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20"
              >
                Close Viewer
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}