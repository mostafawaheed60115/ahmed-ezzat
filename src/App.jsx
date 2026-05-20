import { useState, useEffect, useRef } from 'react';

/* ────────────────────────── CERTIFICATES DATA ────────────────────────── */
const CERTIFICATES = [
  {
    id: 'ibm_ai_skillsbuild',
    title: 'Artificial Intelligence - SkillsBuild',
    issuer: 'IBM SkillsBuild & EFE-Egypt',
    date: '2025',
    category: 'ai_ds',
    file: '/certificates/ibm_ai_skillsbuild.pdf',
    description: 'Comprehensive digital training program focused on Artificial Intelligence fundamentals, covering neural networks, deep learning concepts, and practical AI applications.',
    skills: ['Artificial Intelligence', 'Neural Networks', 'Machine Learning Foundations'],
    verifiedUrl: null
  },
  {
    id: 'generative_ai_udacity',
    title: 'Introducing Generative AI with AWS',
    issuer: 'Udacity & AWS',
    date: 'August 2025',
    category: 'genai',
    file: '/certificates/generative_ai_udacity.pdf',
    description: 'Verified professional certificate for completing AWS GenAI curriculum. Focused on prompt engineering, Foundation Models, LLM fine-tuning, and deploying generative AI workloads on AWS.',
    skills: ['Generative AI', 'AWS Cloud Services', 'Foundation Models', 'Prompt Engineering'],
    verifiedUrl: 'https://www.udacity.com/certificate/e/03f00e1c-3ccc-11f0-97a3-bbd38e3e5f25'
  },
  {
    id: 'ibm_ai_fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild (Credly)',
    date: 'May 18, 2025',
    category: 'ai_ds',
    file: '/certificates/ibm_ai_fundamentals.pdf',
    description: 'Official credential covering core AI concepts, history, machine learning algorithms, and natural language processing basics. Verified via Credly.',
    skills: ['AI Fundamentals', 'Machine Learning', 'Natural Language Processing', 'AI Ethics'],
    verifiedUrl: 'https://www.credly.com/badges/ae851b52-9d11-48d3-95a2-bf97bfb3c3a5'
  },
  {
    id: 'ibm_data_science_depi',
    title: 'AI & Data Science - IBM Data Scientist',
    issuer: 'Digital Egypt Pioneers Program (DEPI)',
    date: 'April – October 2024',
    category: 'ai_ds',
    file: '/certificates/ibm_data_science_depi.pdf',
    description: 'An intensive 6-month hands-on professional specialization program in Applied Machine Learning, Data Science pipelines, and predictive analytics, sponsored by Egypt\'s MCIT.',
    skills: ['Data Science', 'Applied Machine Learning', 'Data Pipelines', 'Predictive Modeling'],
    verifiedUrl: 'https://www.credly.com/users/ahmed-ezat-rafallah'
  },
  {
    id: 'ccna_cisco',
    title: 'Cisco CCNA & Professional Skills',
    issuer: 'National Telecommunication Institute (NTI)',
    date: 'July – August 2022',
    category: 'core_eng',
    file: '/certificates/ccna_cisco.pdf',
    description: '120-hour intensive summer program covering CCNA routing & switching, networking fundamentals, along with critical professional soft skills, freelancing, and information security.',
    skills: ['Networking Fundamentals', 'Cisco CCNA', 'Information Security', 'Communication & Leadership'],
    verifiedUrl: null
  },
  {
    id: 'hackerrank_problem_solving',
    title: 'Problem Solving (Basic) Certificate',
    issuer: 'HackerRank',
    date: '2022',
    category: 'core_eng',
    file: '/certificates/hackerrank_problem_solving.pdf',
    description: 'Verified assessment credential validating skills in core algorithms, data structures, and efficient programming techniques.',
    skills: ['Problem Solving', 'Data Structures', 'Algorithms', 'Software Engineering'],
    verifiedUrl: 'https://www.hackerrank.com/certificates/c6328ee6d552'
  }
];

/* ────────────────────────── SKILLS DATA ────────────────────────── */
const SKILL_CATEGORIES = [
  { id: 'all', name: 'All Skills' },
  { id: 'genai', name: 'Generative AI & LLMs' },
  { id: 'ml_nlp', name: 'ML, Deep Learning & NLP' },
  { id: 'mlops_sys', name: 'MLOps, Backend & Tools' }
];

const SKILLS = [
  // GenAI & LLMs
  { name: 'Large Language Models (LLMs)', level: 'Advanced', category: 'genai', icon: 'psychology' },
  { name: 'Retrieval-Augmented Generation (RAG)', level: 'Advanced', category: 'genai', icon: 'quick_reference_all' },
  { name: 'AI Agents & Multi-Agent Orchestration', level: 'Intermediate', category: 'genai', icon: 'hub' },
  { name: 'LangChain & LangGraph', level: 'Advanced', category: 'genai', icon: 'link' },
  { name: 'LlamaIndex & CrewAI', level: 'Intermediate', category: 'genai', icon: 'group_work' },
  { name: 'LLMOps & Prompt Engineering', level: 'Advanced', category: 'genai', icon: 'terminal' },
  { name: 'LLM Evaluation & Benchmarking', level: 'Intermediate', category: 'genai', icon: 'rule' },

  // ML, Deep Learning & NLP
  { name: 'Natural Language Processing (NLP)', level: 'Advanced', category: 'ml_nlp', icon: 'translate' },
  { name: 'AraBERT Fine-tuning', level: 'Advanced', category: 'ml_nlp', icon: 'tune' },
  { name: 'Speech-to-Text (Whisper, Vosk)', level: 'Intermediate', category: 'ml_nlp', icon: 'record_voice_over' },
  { name: 'Time Series & Forecasting (GluonTS, Darts)', level: 'Intermediate', category: 'ml_nlp', icon: 'timeline' },
  { name: 'Recommendation Systems (TorchRec, Merlin)', level: 'Intermediate', category: 'ml_nlp', icon: 'favorite' },
  { name: 'PyTorch & TensorFlow', level: 'Advanced', category: 'ml_nlp', icon: 'memory' },
  { name: 'scikit-learn & Data Science', level: 'Advanced', category: 'ml_nlp', icon: 'analytics' },

  // MLOps, Backend & Tools
  { name: 'FastAPI & Streamlit', level: 'Advanced', category: 'mlops_sys', icon: 'api' },
  { name: 'Docker & Containerization', level: 'Advanced', category: 'mlops_sys', icon: 'dock' },
  { name: 'Vector Databases (FAISS, Pinecone)', level: 'Advanced', category: 'mlops_sys', icon: 'database' },
  { name: 'PostgreSQL & SQL Databases', level: 'Intermediate', category: 'mlops_sys', icon: 'storage' },
  { name: 'Git & CI/CD Pipelines', level: 'Advanced', category: 'mlops_sys', icon: 'grid_view' },
  { name: 'AWS & Azure Cloud Services', level: 'Intermediate', category: 'mlops_sys', icon: 'cloud' },
  { name: 'System Design & Distributed Systems', level: 'Intermediate', category: 'mlops_sys', icon: 'schema' }
];

/* ────────────────────────── NAVIGATION ────────────────────────── */
function Navbar({ activeSection, onDownloadCV }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030712]/90 backdrop-blur-xl shadow-2xl border-b border-sky-500/10 py-3'
          : 'bg-transparent border-b border-white/0 py-5'
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col">
          <span className="text-lg font-black tracking-tight bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
            AHMED EZZAT
          </span>
          <span className="text-[9px] text-sky-400/70 font-mono tracking-widest uppercase">
            AI & Applied ML Engineer
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.label}
                className={`text-xs font-semibold uppercase tracking-wider transition-colors duration-300 ${
                  isActive
                    ? 'text-sky-400 font-bold border-b border-sky-400/50 pb-1'
                    : 'text-slate-400 hover:text-sky-300'
                }`}
                href={link.href}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onDownloadCV}
            className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold px-5 py-2 rounded-lg shadow-lg shadow-sky-500/15 hover:shadow-sky-500/30 hover:from-sky-400 hover:to-blue-500 transition-all duration-300 hover:scale-[1.02] text-xs uppercase tracking-wider cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm font-bold">download</span>
            CV
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-slate-300 hover:text-sky-400 transition-colors p-2 cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#030712]/98 backdrop-blur-2xl border-t border-sky-500/15 animate-fade-in absolute w-full left-0 shadow-2xl">
          <div className="flex flex-col px-6 py-5 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                className="text-sm font-semibold uppercase tracking-wider text-slate-300 hover:text-sky-400 transition-colors duration-300 py-2 border-b border-slate-900"
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                onDownloadCV();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold py-3 rounded-lg shadow-md hover:from-sky-400 hover:to-blue-500 transition-all duration-300 text-sm uppercase tracking-wider cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">download</span>
              Download CV
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ────────────────────────── HERO SECTION ────────────────────────── */
function HeroSection({ onDownloadCV }) {
  return (
    <header className="pt-32 md:pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-sky-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-1/4 -right-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="space-y-4 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-full text-sky-400 text-xs font-mono tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              Available for Remote &amp; On-site Opportunities
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
              <span className="text-white block">Ahmed Ezzat</span>
              <span className="bg-gradient-to-r from-sky-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                AI &amp; Applied ML Engineer
              </span>
            </h1>
            <p className="text-sky-400/90 font-mono text-sm tracking-widest uppercase">
              AKA AHMED RAFALLAH
            </p>
          </div>

          <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed border-l-2 border-sky-500/40 pl-5 animate-fade-in-up stagger-1">
            Building production-grade intelligent systems. Specializing in LLM Orchestration, Multi-Agent Systems, Advanced RAG architectures, and custom AraBERT optimizations.
          </p>

          {/* Socials & Call to Action */}
          <div className="flex flex-wrap gap-4 items-center pt-2 animate-fade-in-up stagger-2">
            <a
              href="#contact"
              className="bg-white text-slate-900 font-bold px-6 py-3 rounded-lg hover:bg-sky-400 hover:text-slate-950 transition-all duration-300 hover:scale-[1.02] text-xs uppercase tracking-wider cursor-pointer"
            >
              Get In Touch
            </a>
            <button
              onClick={onDownloadCV}
              className="border border-slate-700 text-slate-200 hover:border-sky-400 hover:text-sky-300 font-bold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] text-xs uppercase tracking-wider cursor-pointer flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              Download Resume
            </button>
          </div>

          {/* Contact Details Grid */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-900 animate-fade-in-up stagger-3">
            <ContactPill icon="call" text="+20 1029288839" href="tel:+201029288839" />
            <ContactPill icon="mail" text="rafallah.ai@gmail.com" href="mailto:rafallah.ai@gmail.com" />
            <ContactPill icon="location_on" text="Cairo, Egypt" />
          </div>

          {/* Links Pills */}
          <div className="flex flex-wrap gap-3 pt-2 animate-fade-in-up stagger-4">
            <SocialLinkPill icon="link" label="LinkedIn" href="https://linkedin.com/in/ahmed-ezzat-5a5259221" />
            <SocialLinkPill icon="verified" label="Credly Profile" href="https://credly.com/users/ahmed-ezat-rafallah" />
            <SocialLinkPill icon="code" label="GitHub" href="https://github.com" />
          </div>
        </div>

        {/* Profile Image container */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end animate-scale-in stagger-1">
          <div className="relative w-72 sm:w-80 md:w-96 aspect-square max-w-full">
            {/* Glowing Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-blue-600 rounded-2xl rotate-3 scale-95 blur-sm opacity-20" />
            {/* Image Border wrapper */}
            <div className="w-full h-full bg-[#0f172a] rounded-2xl p-2.5 border border-slate-800 shadow-2xl relative z-10 group overflow-hidden">
              <div className="w-full h-full rounded-xl overflow-hidden relative bg-slate-950">
                <img
                  alt="Ahmed Ezzat professional portrait"
                  className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105 group-hover:brightness-105"
                  src="/ahmed-profile.jpeg"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop";
                  }}
                />
                {/* Visual Skyblue Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/50 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
            {/* Small floating status board */}
            <div className="absolute -bottom-5 -left-5 bg-[#0f172a]/95 backdrop-blur-md text-white px-5 py-4 rounded-xl shadow-2xl border border-sky-500/20 z-20 hidden sm:block animate-pulse-glow">
              <div className="text-2xl font-black text-sky-400">5+</div>
              <div className="text-[9px] uppercase tracking-widest font-mono font-semibold text-slate-300">
                End-to-End AI Systems
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ContactPill({ icon, text, href }) {
  const content = (
    <div className="flex items-center gap-2 text-slate-300 bg-slate-900/60 border border-slate-800 px-4 py-2.5 rounded-lg hover:border-sky-500/25 transition-colors duration-300">
      <span className="material-symbols-outlined text-sky-400 text-lg">
        {icon}
      </span>
      <span className="text-xs sm:text-sm font-medium tracking-wide">{text}</span>
    </div>
  );

  return href ? (
    <a href={href} className="block transition-transform hover:scale-[0.98]">
      {content}
    </a>
  ) : (
    content
  );
}

function SocialLinkPill({ icon, label, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1.5 text-slate-400 bg-slate-950 border border-slate-900 hover:border-sky-500/40 hover:text-sky-300 px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-300"
    >
      <span className="material-symbols-outlined text-sm">{icon}</span>
      <span>{label}</span>
      <span className="material-symbols-outlined text-[10px] opacity-60">open_in_new</span>
    </a>
  );
}

/* ────────────────────────── ABOUT SECTION ────────────────────────── */
function AboutSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-24 bg-gradient-to-b from-transparent to-slate-950/40 border-y border-slate-900/80"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Header Col */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-sky-400">
                Professional Profile
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Architecting Practical Artificial Intelligence
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-sky-400 to-blue-500 rounded" />
              
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="bg-[#0f172a]/50 p-4 rounded-xl border border-slate-900">
                  <div className="text-2xl font-black text-sky-400">GenAI</div>
                  <div className="text-[10px] text-slate-400 font-mono tracking-wider uppercase mt-1">Specialization</div>
                </div>
                <div className="bg-[#0f172a]/50 p-4 rounded-xl border border-slate-900">
                  <div className="text-2xl font-black text-sky-400">AraBERT</div>
                  <div className="text-[10px] text-slate-400 font-mono tracking-wider uppercase mt-1">Domain Fine-Tuning</div>
                </div>
              </div>
            </div>

            {/* Right Content Col */}
            <div className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed text-left">
              <p className="text-lg font-light text-slate-100">
                AI &amp; Applied Machine Learning Engineer with hands-on experience building production-grade intelligent systems, specializing in LLM applications, AI Agents, and Retrieval-Augmented Generation (RAG) systems.
              </p>
              <p>
                My professional experience spans from deploying production-grade document classification systems with fine-tuned Arabic transformers (AraBERT) for the <strong className="text-sky-300 font-medium">Egyptian Air Forces</strong>, to developing intelligent LLM orchestration services for international clients via <strong className="text-sky-300 font-medium">Upwork</strong>.
              </p>
              <p>
                I focus on translating complex business and operational problems into scalable AI pipelines. By utilizing frameworks like <strong className="text-sky-300 font-medium">LangChain, LangGraph, and PyTorch</strong>, I build systems that deliver measurable business impact, automate workflows, and improve decision-making pipelines.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── EXPERIENCE SECTION ────────────────────────── */
function ExperienceSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      date: "Apr 2025 — Present",
      title: "AI & Applied ML Engineer",
      company: "Upwork (Remote / Freelance)",
      bullets: [
        "Design and deploy end-to-end AI systems for international clients, solving problems in language processing, predictive modeling, and intelligent automation.",
        "Develop LLM-powered systems, autonomous AI Agents, and custom retrieval-based (RAG) architectures to enable scalable knowledge access and workflow optimization.",
        "Build recommendation engines and time-series forecasting models to support data-driven decision-making and business intelligence dashboards.",
        "Deliver production-grade AI services with scalable API architectures using FastAPI and Docker, ensuring reliability and performance."
      ],
      tags: ["LLMs", "AI Agents", "RAG", "FastAPI", "Docker", "Recommendation Systems"],
      active: true
    },
    {
      date: "May 2025 — Apr 2026",
      title: "AI Engineer & NLP Specialist",
      company: "Egyptian Air Forces",
      bullets: [
        "Designed and deployed a production-grade intelligent document classification and routing system for automated text processing.",
        "Developed and fine-tuned AraBERT on domain-specific Arabic military data to achieve high performance in operational environments.",
        "Built end-to-end AI system architecture covering data pipelines, model training workflows, and production deployment.",
        "Delivered scalable AI services integrated into core operational workflows via REST APIs built with FastAPI.",
        "Implemented speech-to-text systems using modern ASR frameworks (Vosk, Whisper) to automate transcription workflows, reducing manual transcription effort."
      ],
      tags: ["AraBERT", "FastAPI", "ASR (Whisper/Vosk)", "Fine-Tuning", "NLP", "Arabic NLP"],
      active: true
    },
    {
      date: "Sep 2024 — Jan 2025",
      title: "AI Solutions & Data Annotation Engineer",
      company: "Outlier (Remote)",
      bullets: [
        "Evaluated and annotated LLM outputs across advanced natural language processing, logical reasoning, and math tasks.",
        "Assessed model quality using metrics of truthfulness, relevance, and instruction-following to improve overall model safety.",
        "Contributed to LLM fine-tuning datasets and reinforcement learning feedback optimization pipelines."
      ],
      tags: ["LLM Evaluation", "Reinforcement Learning", "Data Annotation", "Model Safety"],
      active: false
    },
    {
      date: "Apr 2024 — Oct 2024",
      title: "Data Scientist Intern",
      company: "DEPI (Digital Egypt Pioneers Program)",
      bullets: [
        "Built end-to-end machine learning models for regression, classification, and clustering tasks.",
        "Applied robust feature engineering, exploratory data analysis (EDA), and statistical modeling to improve predictive performance.",
        "Delivered a Used Car Price Prediction capstone project achieving over 90% accuracy."
      ],
      tags: ["Data Science", "Machine Learning", "EDA", "Feature Engineering", "Predictive Analytics"],
      active: false
    },
    {
      date: "Mar 2024 (1 Month)",
      title: "Machine Learning Intern",
      company: "Mentorness (Remote)",
      bullets: [
        "Completed 3 end-to-end machine learning projects covering data preprocessing, model training, and performance validation.",
        "Applied hyperparameter tuning techniques to optimize model performance metrics."
      ],
      tags: ["Model Optimization", "Data Preprocessing", "Supervised Learning"],
      active: false
    }
  ];

  return (
    <section ref={ref} className="py-24" id="experience">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-sky-400">
            Career Timeline
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
            Professional Experience
          </h2>
          <p className="text-slate-400 mt-3 text-sm">
            Bridging cutting-edge AI research with reliable production engineering.
          </p>
        </div>

        <div className="relative">
          {/* Center Line for desktop, side line for mobile */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-slate-800" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? '' : 'md:flex-row-reverse'
                  } items-start md:items-center justify-between transition-all duration-700 ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${idx * 0.1}s` }}
                >
                  {/* Date Column */}
                  <div className={`md:w-5/12 pl-12 md:pl-0 ${isEven ? 'md:text-right' : 'md:text-left'} mb-2 md:mb-0`}>
                    <span className="font-mono text-xs font-bold tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-1.5 rounded-full">
                      {exp.date}
                    </span>
                  </div>

                  {/* Bullet Marker */}
                  <div className="absolute left-3.5 md:left-1/2 transform -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-sky-500 border border-[#030712] ring-4 ring-slate-900 z-10" />

                  {/* Card Column */}
                  <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${isEven ? 'md:pl-8' : 'md:pr-8'}`}>
                    <div className="bg-[#0f172a]/60 backdrop-blur-sm p-6 rounded-xl border border-slate-900 hover:border-sky-500/20 transition-all duration-300 text-left">
                      <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-sky-400 font-mono text-xs mt-1 font-semibold">{exp.company}</p>
                      
                      <ul className="mt-4 space-y-2">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                            <span className="text-sky-400 mt-1 text-xs font-bold">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-slate-900/60">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-slate-950 text-slate-400 text-[10px] font-mono px-2 py-0.5 rounded border border-slate-900"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── SKILLS SECTION ────────────────────────── */
function SkillsSection() {
  const [activeCat, setActiveCat] = useState('all');
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filteredSkills = activeCat === 'all'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeCat);

  return (
    <section ref={ref} className="py-24 bg-slate-950/40 border-y border-slate-900/80" id="skills">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-sky-400">
            Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
            Technical Stack
          </h2>
          <p className="text-slate-400 mt-3 text-sm">
            Practical knowledge applied to neural models, large language frameworks, and robust ML system operations.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all duration-300 cursor-pointer ${
                activeCat === cat.id
                  ? 'bg-sky-500/10 border-sky-400/50 text-sky-300'
                  : 'bg-[#0f172a]/50 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 transition-all duration-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {filteredSkills.map((skill, idx) => (
            <div
              key={skill.name}
              className="bg-[#0f172a]/60 border border-slate-900/80 p-5 rounded-xl hover:border-sky-500/30 transition-all duration-300 group flex items-center gap-4 hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-sky-400 text-xl font-light">
                  {skill.icon}
                </span>
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-bold text-white group-hover:text-sky-300 transition-colors text-sm">
                  {skill.name}
                </h4>
                <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-slate-400 mt-1 block">
                  {skill.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── CREDENTIALS SECTION ────────────────────────── */
function CredentialsSection({ onOpenCertificate }) {
  const [activeCat, setActiveCat] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All Credentials' },
    { id: 'ai_ds', name: 'AI & Data Science' },
    { id: 'genai', name: 'Generative AI' },
    { id: 'core_eng', name: 'Engineering & Core' }
  ];

  const filteredCerts = activeCat === 'all'
    ? CERTIFICATES
    : CERTIFICATES.filter(c => c.category === activeCat);

  return (
    <section className="py-24" id="certificates">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-sky-400">
            Validated Competencies
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
            Certificates &amp; Credentials
          </h2>
          <p className="text-slate-400 mt-3 text-sm">
            Professional specializations issued by leading global cloud providers, academic bodies, and technical training systems.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all duration-300 cursor-pointer ${
                activeCat === cat.id
                  ? 'bg-sky-500/10 border-sky-400/50 text-sky-300'
                  : 'bg-[#0f172a]/50 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="bg-[#0f172a]/60 border border-slate-900 rounded-xl overflow-hidden hover:border-sky-500/30 transition-all duration-300 flex flex-col group h-full justify-between"
            >
              <div className="p-6 text-left flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-sky-500/10 border border-sky-500/20 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-sky-400 text-xl font-light">
                      workspace_premium
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-950 border border-slate-800 px-2 py-0.5 rounded">
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-bold text-white group-hover:text-sky-300 transition-colors text-base leading-snug">
                  {cert.title}
                </h3>
                <p className="text-slate-400 text-xs font-semibold mt-1">{cert.issuer}</p>
                <p className="text-slate-300 text-xs mt-3 leading-relaxed line-clamp-3">
                  {cert.description}
                </p>

                {/* Skills tags */}
                <div className="mt-4 flex flex-wrap gap-1">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-slate-950 text-slate-400 text-[9px] font-mono px-2 py-0.5 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-6 py-4 bg-slate-950/80 border-t border-slate-900/60 flex items-center justify-between gap-3">
                <button
                  onClick={() => onOpenCertificate(cert)}
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm font-bold">visibility</span>
                  View PDF
                </button>
                {cert.verifiedUrl && (
                  <a
                    href={cert.verifiedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-slate-400 hover:text-sky-300 flex items-center gap-1"
                  >
                    Verify
                    <span className="material-symbols-outlined text-[10px]">open_in_new</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── EDUCATION SECTION ────────────────────────── */
function EducationSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-transparent to-slate-950/60 border-t border-slate-900/80" id="education" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-sky-400">
            Education
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
            Academic Foundation
          </h2>
        </div>

        <div className={`bg-[#0f172a]/60 backdrop-blur-md rounded-2xl border border-slate-900 p-8 md:p-12 shadow-2xl relative overflow-hidden text-left transition-all duration-700 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="absolute top-0 right-0 w-48 h-48 opacity-[0.02] pointer-events-none">
            <span className="material-symbols-outlined text-[14rem] absolute -top-10 -right-10 text-white">
              school
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-full text-sky-400 text-xs font-mono tracking-wider uppercase mb-4">
                Bachelor's Degree
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-white">
                Bachelor of Engineering, Electronics &amp; Electrical Communications
              </h3>
              <p className="text-sky-300 font-mono text-sm mt-1">
                Fayoum University, Egypt
              </p>
            </div>
            <div className="text-left md:text-right flex-shrink-0">
              <span className="font-mono text-sm font-bold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-1.5 rounded-full block w-max md:ml-auto">
                2019 — 2024
              </span>
              <p className="text-slate-400 text-xs mt-2 uppercase tracking-widest font-semibold">
                Very Good with Honours
              </p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-900/60">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Relevance to AI &amp; Machine Learning</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Academic training included high-level mathematics, signals and systems, probability theory, statistics, and programming. This engineering foundation provides deep theoretical understanding of optimization algorithms, signal-to-speech processing, and mathematical modeling essential for neural network systems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── CONTACT SECTION ────────────────────────── */
function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section className="py-24 border-t border-slate-900/80" id="contact">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-sky-400">
              Collaboration
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Let's Discuss Your AI Workloads
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Whether you are looking to integrate specialized agent frameworks (LangGraph/CrewAI), deploy advanced RAG workflows, or require custom optimizations for large models—I am available to assist.
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-900">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800">
                  <span className="material-symbols-outlined text-sky-400 text-lg">mail</span>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Email Address</div>
                  <a href="mailto:rafallah.ai@gmail.com" className="text-slate-200 hover:text-sky-300 text-sm font-semibold">
                    rafallah.ai@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800">
                  <span className="material-symbols-outlined text-sky-400 text-lg">call</span>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Mobile Phone</div>
                  <a href="tel:+201029288839" className="text-slate-200 hover:text-sky-300 text-sm font-semibold">
                    +20 1029288839
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800">
                  <span className="material-symbols-outlined text-sky-400 text-lg">location_on</span>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Location</div>
                  <div className="text-slate-200 text-sm font-semibold">Cairo, Egypt</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-[#0f172a]/60 border border-slate-900 p-6 md:p-8 rounded-2xl shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-slate-950 border border-slate-900 focus:border-sky-500/50 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 text-sm outline-none transition-colors duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full bg-slate-950 border border-slate-900 focus:border-sky-500/50 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 text-sm outline-none transition-colors duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Message Detail
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Describe your project or work opportunities..."
                    className="w-full bg-slate-950 border border-slate-900 focus:border-sky-500/50 rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 text-sm outline-none transition-colors duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-sky-500/20 transition-all duration-300 hover:scale-[1.01] text-xs uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : success ? (
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-base">done</span>
                      Message Received!
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm">send</span>
                      Send Message
                    </span>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── FOOTER ────────────────────────── */
function Footer() {
  return (
    <footer className="bg-[#030712] border-t border-slate-900 py-12 px-6 md:px-12 w-full">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
        <div className="text-left">
          <div className="text-base font-black tracking-tight text-white">
            AHMED EZZAT
          </div>
          <div className="text-slate-400 text-xs font-mono mt-1">
            © {new Date().getFullYear()} All rights reserved.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
          <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
            Created By <a href="https://nova-4solutions.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300 transition-colors">Nova Solutions</a>
          </div>
          <a
            className="text-slate-400 hover:text-sky-300 text-xs font-mono"
            href="mailto:rafallah.ai@gmail.com"
          >
            Email
          </a>
          <a
            className="text-slate-400 hover:text-sky-300 text-xs font-mono"
            href="https://linkedin.com/in/ahmed-ezzat-5a5259221"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────── CERTIFICATE VIEW DRAWER/MODAL ────────────────────────── */
function CertificateDrawer({ certificate, onClose }) {
  if (!certificate) return null;

  return (
    <div className="certificate-modal-overlay" onClick={onClose}>
      <div
        className="bg-[#0b0f1d] border border-slate-800 rounded-xl overflow-hidden max-w-4xl w-[90vw] h-[85vh] flex flex-col shadow-2xl relative animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="bg-[#0f172a] border-b border-slate-900 px-6 py-4 flex items-center justify-between">
          <div className="text-left">
            <h3 className="text-base font-extrabold text-white truncate max-w-[60vw]">
              {certificate.title}
            </h3>
            <p className="text-slate-400 text-xs font-mono font-semibold">{certificate.issuer}</p>
          </div>
          
          <div className="flex items-center gap-2">
            <a
              href={certificate.file}
              download
              className="p-2 text-slate-400 hover:text-sky-400 transition-colors flex items-center justify-center rounded-lg hover:bg-slate-900"
              title="Download PDF"
            >
              <span className="material-symbols-outlined text-xl">download</span>
            </a>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-sky-400 transition-colors flex items-center justify-center rounded-lg hover:bg-slate-900 cursor-pointer"
              title="Close Panel"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
        </div>

        {/* Drawer Body - PDF Viewer */}
        <div className="flex-1 bg-slate-950 relative">
          <iframe
            src={`${certificate.file}#toolbar=0&navpanes=0`}
            title={certificate.title}
            className="w-full h-full border-none"
          />
        </div>

        {/* Drawer Footer Info */}
        <div className="bg-[#0f172a]/95 px-6 py-4 border-t border-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
          <div className="max-w-xl">
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              {certificate.description}
            </p>
          </div>
          {certificate.verifiedUrl && (
            <a
              href={certificate.verifiedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-sky-500/10 border border-sky-500/20 text-sky-400 hover:text-sky-300 font-mono text-xs font-bold px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
            >
              Verify Credential
              <span className="material-symbols-outlined text-xs">open_in_new</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────── MAIN APP ────────────────────────── */
export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [selectedCert, setSelectedCert] = useState(null);

  // Download Resume PDF
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Ahmed_Rafallah_CV.pdf';
    link.download = 'Ahmed_Rafallah_CV.pdf';
    link.click();
  };

  // Track active section on scroll
  useEffect(() => {
    const sections = ['about', 'experience', 'skills', 'certificates', 'education', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#030712] text-slate-100 antialiased bg-noise min-h-screen relative selection:bg-sky-500 selection:text-[#030712]">
      <Navbar activeSection={activeSection} onDownloadCV={handleDownloadCV} />
      
      <HeroSection onDownloadCV={handleDownloadCV} />
      
      <div id="about">
        <AboutSection />
      </div>
      
      <div id="experience">
        <ExperienceSection />
      </div>
      
      <div id="skills">
        <SkillsSection />
      </div>
      
      <div id="certificates">
        <CredentialsSection onOpenCertificate={(cert) => setSelectedCert(cert)} />
      </div>
      
      <div id="education">
        <EducationSection />
      </div>
      
      <div id="contact">
        <ContactSection />
      </div>
      
      <Footer />

      {/* Interactive Modal View */}
      {selectedCert && (
        <CertificateDrawer
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </div>
  );
}
