(() => {
  'use strict';

  // =========================================================================
  // API Base Resolution
  // Uses same origin when served by Express (http://localhost:5000),
  // and falls back to http://localhost:5000 if opened via Live Server or file://
  // =========================================================================
  const API_BASE =
    window.location.protocol === 'file:' ||
    (window.location.hostname === '127.0.0.1' && window.location.port !== '5000') ||
    (window.location.hostname === 'localhost' && window.location.port !== '5000')
      ? 'http://localhost:5000'
      : '';

  // =========================================================================
  // Portfolio Data
  // =========================================================================
  const ROLES = [
    'Full-Stack Developer',
    'Ethereum Blockchain Architect',
    'Generative AI & Agentic Engineer',
    'Cloud & Vector RAG Specialist'
  ];

  const SKILL_CATEGORIES = [
    {
      title: 'AI, LLMs & Agentic Systems',
      theme: 'theme-cyan',
      iconColor: 'text-cyan',
      iconSvg:
        '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/></svg>',
      skills: [
        'AMD Instinct MI300X',
        'GPU Computing',
        'Retrieval-Augmented Generation (RAG)',
        'FAISS Vector DB',
        'Google Gemini 2.5',
        'Large Language Models (LLMs)',
        'Agentic AI Workflows',
        'n8n Automation',
        'Prompt Engineering',
        'NLP',
        'Cursor AI'
      ]
    },
    {
      title: 'Blockchain & Web3 Ecosystem',
      theme: 'theme-purple',
      iconColor: 'text-purple',
      iconSvg:
        '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      skills: [
        'Solidity',
        'Ethereum EVM',
        'Smart Contracts',
        'Hardhat',
        'Ethers.js',
        'Web3.js',
        'MetaMask Auth',
        'Cryptographic Hashing',
        'dApp Architecture'
      ]
    },
    {
      title: 'Full-Stack & Cloud Architecture',
      theme: 'theme-emerald',
      iconColor: 'text-emerald',
      iconSvg:
        '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>',
      skills: [
        'React.js',
        'Vite',
        'Node.js',
        'Express.js',
        'Python',
        'FastAPI',
        'Flask',
        'Google Cloud Platform (GCP)',
        'Microsoft Azure',
        'Docker',
        'Tailwind CSS',
        'HTML5 / CSS3'
      ]
    },
    {
      title: 'Databases & Developer Tooling',
      theme: 'theme-amber',
      iconColor: 'text-amber',
      iconSvg:
        '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
      skills: [
        'MongoDB Atlas',
        'PostgreSQL',
        'Cloud Firestore',
        'Firebase',
        'MySQL',
        'XAMPP',
        'Git & GitHub',
        'REST APIs',
        'Socket.IO',
        'JWT Auth'
      ]
    }
  ];

  const PROJECTS = [
    {
      id: 'documind-ai',
      title: 'DocuMind AI — Intelligent Document Q&A',
      tag: 'AI / GenAI',
      summary:
        'High-performance RAG document Q&A engine combining FAISS vector search, local Qwen LLM via vLLM, and accelerated on AMD Instinct MI300X GPU infrastructure.',
      details:
        'Processes multi-format files (PDF, DOCX, TXT) with semantic chunking, vector embeddings, and verified source citations. Engineered with FastAPI, Docker, and React dashboard.',
      tech: ['AMD MI300X', 'FAISS', 'vLLM', 'FastAPI', 'React', 'Sentence Transformers'],
      liveUrl: 'https://documind-ai.vercel.app',
      githubUrl: 'https://github.com/vikas-bhagat233/documind-ai',
      img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'vortex-dapp',
      title: 'Vortex — Decentralized Voting DApp',
      tag: 'Web3',
      summary:
        'Immutable, tamper-proof blockchain voting platform deployed on Ethereum with gas-efficient Solidity smart contracts and MetaMask transaction signing.',
      details:
        'Features wallet-based anti-double-voting validation, real-time election lifecycle status, and a sleek decentralized UI connected through Ethers.js and Hardhat testnets.',
      tech: ['Solidity', 'Ethereum', 'Hardhat', 'Ethers.js', 'MetaMask', 'Web3'],
      liveUrl: 'https://vortex-voting.web.app',
      githubUrl: 'https://github.com/vikas-bhagat233/vortex-voting-dapp',
      img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'voiceforge-ai',
      title: 'VoiceForge AI — Real-Time Agentic Voice Hub',
      tag: 'AI / GenAI',
      summary:
        'Voice-first multi-agent productivity system with real-time barge-in, Qdrant vector retrieval, dynamic Gemini tool routing, and automated calendar/task execution.',
      details:
        'Employs backend credential isolation, live audio streaming, user-scoped vector filtering, and human-in-the-loop approvals for sensitive external operations.',
      tech: ['AssemblyAI', 'Google Gemini', 'Qdrant', 'Node.js', 'WebSockets', 'Tailwind'],
      liveUrl: 'https://voiceforge-ai.pages.dev',
      githubUrl: 'https://github.com/vikas-bhagat233/voiceforge-ai',
      img: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'docusphere',
      title: 'DocuSphere — AI-Powered Document Vault',
      tag: 'Full Stack',
      summary:
        'Secure cloud document repository with intelligent AI context discovery, trash recovery, public portfolio sharing, and Gemini DocuBot conversational assistance.',
      details:
        'Full-stack production setup featuring JWT + Bcrypt protection, Cloudinary asset storage, MongoDB Atlas schema management, and Netlify/Render deployment pipelines.',
      tech: ['React 18', 'Node.js', 'Express', 'MongoDB Atlas', 'Gemini Flash', 'Cloudinary'],
      liveUrl: 'https://docusphere-vault.netlify.app',
      githubUrl: 'https://github.com/vikas-bhagat233/docusphere-document-vault',
      img: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'ai-smart-assistant',
      title: 'AI Smart Assistant Web Application',
      tag: 'AI / GenAI',
      summary:
        'Contextual AI conversational hub with JWT refresh auth, Socket.IO live collaboration, document Q&A, and voice audio input/playback powered by Google Gemini API.',
      details:
        'Equipped with persistent chats, search, pinning, group channels with invitation links, multi-theme customization, and high-concurrency Flask/MongoDB backend.',
      tech: ['Python Flask', 'Socket.IO', 'Gemini API', 'MongoDB Atlas', 'JWT', 'JS'],
      liveUrl: 'https://ai-smart-assistant.onrender.com',
      githubUrl: 'https://github.com/vikas-bhagat233/ai-smart-assistant',
      img: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'intellmeet',
      title: 'IntellMeet — Real-Time AI Workspace',
      tag: 'Full Stack',
      summary:
        'Next-gen collaborative meeting suite integrating WebRTC video conferencing, low-latency Socket.io sync, collaborative notes, and automated AI meeting summaries.',
      details:
        'Features action-item extraction from conversations, live chat, multi-peer video links, cloud media recording, and project-based follow-up task trackers.',
      tech: ['WebRTC', 'Socket.io', 'React', 'Node.js', 'Express', 'MongoDB'],
      liveUrl: 'https://intellmeet-collab.vercel.app',
      githubUrl: 'https://github.com/vikas-bhagat233/intellmeet-platform',
      img: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'personalized-rag',
      title: 'Personalized RAG System',
      tag: 'AI / GenAI',
      summary:
        'Interactive semantic document interrogation pipeline utilizing LangChain, FAISS vector indexing, and Google Gemini for citation-backed query answering.',
      details:
        'Splits PDFs into intelligent segments, indexes embeddings via Sentence Transformers, and streams context-aware answers through an interactive Streamlit UI.',
      tech: ['LangChain', 'Streamlit', 'FAISS', 'PyPDF', 'Gemini API', 'Python'],
      liveUrl: 'https://rag-assistant-vikas.streamlit.app',
      githubUrl: 'https://github.com/vikas-bhagat233/personalized-rag-system',
      img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80'
    }
  ];

  const CERTIFICATIONS = [
    {
      id: 'udemy-n8n',
      title: 'AI Builder: Agents, Voice & n8n Automations',
      issuer: 'Udemy (Ligency & Ed Donner)',
      date: 'Aug 2026',
      credentialId: 'UC-a401c793-1beb-4744-a1c4-650cdab9946e',
      description:
        'Mastered Agentic RAG, MCP tool execution, Voice Agents with ElevenLabs, and multi-model routing via OpenAI, Gemini & Ollama in n8n workflows.',
      issuerClass: 'issuer-cyan',
      imgPlaceholder:
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'oracle-oci-ai',
      title: 'OCI 2025 Certified AI Foundations Associate',
      issuer: 'Oracle University',
      date: 'Oct 2025',
      credentialId: '102821408OCI25AICFA',
      description:
        'Validation of foundational AI/ML architectures, Deep Learning principles, Large Language Models, and Oracle Cloud GenAI cloud services.',
      issuerClass: 'issuer-red',
      imgPlaceholder:
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'udemy-solidity',
      title: 'Ethereum Blockchain Developer Bootcamp',
      issuer: 'Udemy (Solidified Masterclass)',
      date: 'Jan 2026',
      credentialId: 'UC-SOL-ETH-2026-V889',
      description:
        'Rigorous engineering of Solidity smart contracts, EVM security vulnerabilities, Hardhat automated testing, gas optimizations, and Web3 dApp integrations.',
      issuerClass: 'issuer-purple',
      imgPlaceholder:
        'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'lablab-voice',
      title: 'AssemblyAI - Voice Agent Hackathon',
      issuer: 'lablab.ai',
      date: 'Sep 2026',
      credentialId: 'CMUQVOL9P00GNS60151NTNNIO',
      description:
        'Architected and presented VoiceForge AI in high-velocity competitive sprint, achieving top finalist recognition for low-latency streaming agent architecture.',
      issuerClass: 'issuer-emerald',
      imgPlaceholder:
        'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80'
    }
  ];

  // =========================================================================
  // Helpers
  // =========================================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // =========================================================================
  // 1. Interactive Particle Network Canvas (NaN & shadowBlur bugs fixed)
  // =========================================================================
  function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = ['#06b6d4', '#8b5cf6', '#ec4899', '#3b82f6', '#10b981'];
    let particles = [];

    function createParticles() {
      const count = Math.min(Math.floor(width / 18), 80);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.85,
          vy: (Math.random() - 0.5) * 0.85,
          size: Math.random() * 2.6 + 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.55 + 0.25
        });
      }
    }

    createParticles();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      createParticles();
    });

    const mouse = { x: null, y: null, radius: 140 };
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x <= 0 || p.x >= width) {
            p.vx *= -1;
            p.x = Math.max(0, Math.min(width, p.x));
          }
          if (p.y <= 0 || p.y >= height) {
            p.vy *= -1;
            p.y = Math.max(0, Math.min(height, p.y));
          }

          if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            // Guard against dist === 0 to prevent NaN coordinates
            if (dist > 0.01 && dist < mouse.radius) {
              p.x -= (dx / dist) * 1.4;
              p.y -= (dy / dist) * 1.4;
            }
          }
        }

        // Draw glowing node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();

        // Reset shadowBlur before drawing connecting lines for crispness & speed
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
      if (!prefersReducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();
  }

  // =========================================================================
  // 2. Rotating Hero Role & 3D Tilt Holographic Card
  // =========================================================================
  function initHeroEffects() {
    const roleEl = document.getElementById('rotating-role');
    if (roleEl) {
      let roleIdx = 0;
      setInterval(() => {
        roleIdx = (roleIdx + 1) % ROLES.length;
        roleEl.textContent = ROLES[roleIdx];
      }, 3200);
    }

    const holoCard = document.getElementById('holo-card');
    if (holoCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      holoCard.addEventListener('mousemove', (e) => {
        const rect = holoCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        holoCard.style.transform = `rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
      });
      holoCard.addEventListener('mouseleave', () => {
        holoCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }
  }

  // =========================================================================
  // 3. Navigation, Scroll-Spy & Mobile Menu
  // =========================================================================
  function initNavigation() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconMenu = mobileBtn ? mobileBtn.querySelector('.icon-menu') : null;
    const iconClose = mobileBtn ? mobileBtn.querySelector('.icon-close') : null;

    function setMobileMenu(open) {
      if (!mobileMenu || !mobileBtn) return;
      mobileMenu.classList.toggle('hidden', !open);
      mobileBtn.setAttribute('aria-expanded', String(open));
      if (iconMenu) iconMenu.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = mobileMenu && !mobileMenu.classList.contains('hidden');
        setMobileMenu(!isOpen);
      });
    }

    const sectionIds = ['home', 'about', 'education', 'skills', 'projects', 'certifications', 'contact'];
    const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    function setActiveLink(sectionId) {
      allNavLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === sectionId);
      });
    }

    document.querySelectorAll('a[data-section]').forEach((link) => {
      link.addEventListener('click', () => {
        setActiveLink(link.dataset.section);
        setMobileMenu(false);
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) setMobileMenu(false);
    });

    // Scroll spy using IntersectionObserver with fallback
    const observedSections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && observedSections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
      );
      observedSections.forEach((sec) => observer.observe(sec));
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMobileMenu(false);
    });
  }

  // =========================================================================
  // 4. Render Skills Matrix
  // =========================================================================
  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    grid.innerHTML = SKILL_CATEGORIES.map(
      (cat) => `
      <article class="skill-card ${cat.theme}">
        <div class="skill-card-head">
          <div class="skill-icon-box ${cat.iconColor}" aria-hidden="true">${cat.iconSvg}</div>
          <h3 class="skill-card-title">${escapeHtml(cat.title)}</h3>
        </div>
        <div class="skill-tags">
          ${cat.skills.map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join('')}
        </div>
      </article>
    `
    ).join('');
  }

  // =========================================================================
  // 5. Render & Filter Projects + Project Modal
  // =========================================================================
  function renderProjects(category = 'All') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const list = category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tag === category);

    grid.innerHTML = list
      .map(
        (project) => `
      <article class="project-card">
        <div class="project-media">
          <img src="${escapeHtml(project.img)}" alt="${escapeHtml(project.title)}" class="project-img" loading="lazy" />
          <div class="project-media-fade" aria-hidden="true"></div>
          <div class="project-badge">${escapeHtml(project.tag)}</div>
        </div>
        <div class="project-body">
          <div>
            <h3 class="project-title" title="${escapeHtml(project.title)}">${escapeHtml(project.title)}</h3>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
          </div>
          <div>
            <div class="project-tech">
              ${project.tech.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="project-footer">
              <button type="button" class="details-btn" data-project-id="${escapeHtml(project.id)}">
                <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <span>Details</span>
              </button>
              <div class="project-links">
                <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="proj-link proj-link-code">
                  <span>Code</span>
                </a>
                <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="proj-link proj-link-live">
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function initProjectFilters() {
    const filterContainer = document.getElementById('project-filters');
    if (!filterContainer) return;

    filterContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      const category = btn.dataset.category || 'All';

      filterContainer.querySelectorAll('.filter-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      renderProjects(category);
    });
  }

  // =========================================================================
  // 6. Render Certifications
  // =========================================================================
  function renderCertifications() {
    const grid = document.getElementById('certs-grid');
    if (!grid) return;

    grid.innerHTML = CERTIFICATIONS.map(
      (cert) => `
      <article class="cert-card">
        <div>
          <div class="cert-top">
            <span class="cert-issuer ${cert.issuerClass}">${escapeHtml(cert.issuer)}</span>
            <span class="cert-date">Issued: ${escapeHtml(cert.date)}</span>
          </div>
          <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
          <p class="cert-desc">${escapeHtml(cert.description)}</p>
        </div>
        <div class="cert-footer">
          <div class="cred-row">
            <span class="muted">Credential ID:</span>
            <span class="cred-id" title="${escapeHtml(cert.credentialId)}">${escapeHtml(cert.credentialId)}</span>
          </div>
          <button type="button" class="cert-view-btn" data-cert-id="${escapeHtml(cert.id)}">
            <svg class="icon-xs text-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            <span>View Certificate Space</span>
          </button>
        </div>
      </article>
    `
    ).join('');
  }

  // =========================================================================
  // 7. Modals (Project & Certificate)
  // =========================================================================
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('hidden');
    const anyOpen = document.querySelector('.modal-backdrop:not(.hidden)');
    if (!anyOpen) {
      document.body.classList.remove('modal-open');
    }
  }

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    document.getElementById('project-modal-tag').textContent = project.tag;
    document.getElementById('project-modal-title').textContent = project.title;
    const img = document.getElementById('project-modal-img');
    img.src = project.img;
    img.alt = project.title;
    document.getElementById('project-modal-details').textContent = project.details;
    document.getElementById('project-modal-tech').innerHTML = project.tech
      .map((t) => `<span class="modal-tech-tag">${escapeHtml(t)}</span>`)
      .join('');
    document.getElementById('project-modal-github').href = project.githubUrl;
    document.getElementById('project-modal-live').href = project.liveUrl;

    openModal('project-modal');
  }

  function openCertModal(certId) {
    const cert = CERTIFICATIONS.find((c) => c.id === certId);
    if (!cert) return;

    document.getElementById('cert-modal-issuer').textContent = cert.issuer;
    document.getElementById('cert-modal-title').textContent = cert.title;
    document.getElementById('cert-modal-id').textContent = `Credential ID: ${cert.credentialId}`;
    document.getElementById('cert-modal-id-strong').textContent = cert.credentialId;
    const img = document.getElementById('cert-modal-img');
    img.src = cert.imgPlaceholder;
    img.alt = cert.title;

    openModal('cert-modal');
  }

  function initModals() {
    document.addEventListener('click', (e) => {
      const projectBtn = e.target.closest('[data-project-id]');
      if (projectBtn) {
        openProjectModal(projectBtn.dataset.projectId);
        return;
      }

      const certBtn = e.target.closest('[data-cert-id]');
      if (certBtn) {
        openCertModal(certBtn.dataset.certId);
        return;
      }

      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }

      if (e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.id);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('project-modal');
        closeModal('cert-modal');
      }
    });
  }

  // =========================================================================
  // 8. MongoDB Atlas Health Indicator & Real Contact Form Integration
  // =========================================================================
  async function checkDatabaseHealth() {
    const badge = document.getElementById('db-status-badge');
    const text = document.getElementById('db-status-text');
    if (!badge || !text) return;

    try {
      const res = await fetch(`${API_BASE}/api/health`, { method: 'GET' });
      const data = await res.json();
      const state = data?.database?.state;
      if (!state) throw new Error('Health check response is invalid');

      badge.className = 'db-badge';
      if (state === 'connected') {
        badge.classList.add('db-connected');
        text.textContent = 'MongoDB Atlas Connected';
      } else if (state === 'not_configured') {
        badge.classList.add('db-warning');
        text.textContent = 'Atlas URI Not Configured';
      } else {
        badge.classList.add('db-offline');
        text.textContent = 'Atlas Disconnected';
      }
    } catch {
      badge.className = 'db-badge db-offline';
      text.textContent = 'Backend Server Offline';
    }
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');
    const submitBtnText = document.getElementById('submit-btn-text');

    if (!form || !statusBox || !submitBtn || !submitBtnText) return;

    let statusTimer = null;

    function showStatus(type, message, autoClearMs = 0) {
      if (statusTimer) {
        clearTimeout(statusTimer);
        statusTimer = null;
      }
      statusBox.className = `form-status status-${type}`;
      statusBox.textContent = message;
      statusBox.classList.remove('hidden');

      if (autoClearMs > 0) {
        statusTimer = setTimeout(() => {
          statusBox.classList.add('hidden');
        }, autoClearMs);
      }
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        showStatus('error', 'Please fill in all required fields (Name, Email, and Message).');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showStatus('error', 'Please enter a valid email address.');
        return;
      }

      if (message.length < 5) {
        showStatus('error', 'Message must be at least 5 characters long.');
        return;
      }

      submitBtn.disabled = true;
      submitBtnText.textContent = 'Sending...';
      showStatus('loading', 'Dispatching message to Vikas via MongoDB Atlas...');

      try {
        const response = await fetch(`${API_BASE}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message })
        });

        const payload = await response.json().catch(() => ({}));

        if (!response.ok || !payload.success) {
          throw new Error(payload.error || `Request failed with status ${response.status}`);
        }

        showStatus(
          'success',
          payload.message || `Thank you, ${name}! Your message has been received.`,
          7000
        );
        form.reset();
        checkDatabaseHealth();
      } catch (err) {
        const msg =
          err.message === 'Failed to fetch'
            ? 'Cannot reach backend server. Run "npm start" in the project folder to connect to MongoDB Atlas.'
            : err.message;
        showStatus('error', msg);
      } finally {
        submitBtn.disabled = false;
        submitBtnText.textContent = 'Dispatch Message';
      }
    });
  }

  // =========================================================================
  // Bootstrap on DOM Ready
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initParticleCanvas();
    initHeroEffects();
    initNavigation();
    renderSkills();
    renderProjects('All');
    initProjectFilters();
    renderCertifications();
    initModals();
    initContactForm();
    checkDatabaseHealth();
  });
})();
