import { useState, useEffect, useRef } from 'react';

/* ────────────────────────── NAVIGATION ────────────────────────── */
function Navbar({ onDownloadCV }) {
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
    { label: 'Credentials', href: '#credentials' },
    { label: 'Education', href: '#education' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0f172a]/95 backdrop-blur-xl shadow-2xl border-b border-white/10'
          : 'bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/5'
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto">
        <div className="text-xl font-black tracking-tighter bg-gradient-to-r from-[#34d399] to-[#6ee7b7] bg-clip-text text-transparent">
          MOSTAFA GAMAL
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              className="text-sm font-semibold uppercase tracking-wider text-slate-200 hover:text-[#34d399] transition-colors duration-300"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onDownloadCV}
            className="bg-[#34d399] text-[#0f172a] font-bold px-6 py-2 rounded-full shadow-md hover:bg-[#6ee7b7] transition-all duration-300 hover:scale-[0.98] text-xs uppercase tracking-wider cursor-pointer"
          >
            Download CV
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-slate-200 hover:text-[#34d399] transition-colors p-2 cursor-pointer"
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
        <div className="md:hidden bg-[#0f172a]/98 backdrop-blur-xl border-t border-white/10 animate-fade-in">
          <div className="flex flex-col px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                className="text-sm font-semibold uppercase tracking-wider text-slate-200 hover:text-[#34d399] transition-colors duration-300 py-2"
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

/* ────────────────────────── HERO SECTION ────────────────────────── */
function HeroSection() {
  return (
    <header className="pt-32 pb-20 px-6 md:px-8 max-w-7xl mx-auto relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-7">
          <div className="space-y-3 animate-fade-in-up">
            <span className="text-[#34d399] font-mono text-xs tracking-[0.2em] font-semibold uppercase border-l-4 border-[#34d399] pl-3">
              Teaching Assistant &amp; Finance Specialist
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1]">
              <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                Mostafa
              </span>
              <br />
              <span className="text-[#34d399]">Gamal</span>
            </h1>
          </div>
          <p className="text-lg text-slate-300 max-w-xl leading-relaxed border-l-2 border-[#34d399]/40 pl-5 animate-fade-in-up stagger-2 opacity-0">
            Passionate educator and finance professional dedicated to enhancing academic experiences and optimizing financial operations.
          </p>
          <div className="flex flex-wrap gap-4 items-center pt-2 animate-fade-in-up stagger-3 opacity-0">
            <ContactPill icon="call" text="010 190 85885" />
            <ContactPill icon="mail" text="mostafa.gamal.hamdy@gmail.com" />
            <ContactPill icon="location_on" text="Assiut, Egypt" />
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-scale-in stagger-2 opacity-0">
          <div className="aspect-[4/5] bg-[#1e293b] rounded-2xl overflow-hidden relative shadow-2xl ring-1 ring-white/10">
            <img
              alt="Mostafa Gamal professional portrait"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 brightness-110 contrast-100"
              src="/mostafa-profile.jpeg"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-[#064e3b]/90 backdrop-blur-md text-white p-5 rounded-xl shadow-2xl border border-white/20 hidden md:block animate-pulse-glow">
            <div className="text-3xl font-black">2+</div>
            <div className="text-[10px] uppercase tracking-widest font-semibold">
              Years Expertise
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ContactPill({ icon, text }) {
  return (
    <div className="flex items-center gap-2 text-slate-200 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm hover:bg-white/20 transition-colors duration-300">
      <span className="material-symbols-outlined text-[#34d399] text-xl">
        {icon}
      </span>
      <span className="text-sm font-medium tracking-wide">{text}</span>
    </div>
  );
}

/* ────────────────────────── ABOUT SECTION ────────────────────────── */
function AboutSection() {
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
    <section
      ref={ref}
      className="py-24 bg-[#1e293b]/40 border-y border-white/10"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-14 items-start transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="space-y-5">
            <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-[#34d399]">
              Professional summary
            </h2>
            <p className="text-2xl font-light text-white leading-snug">
              Leveraging a strong academic foundation to enhance students' educational experience and drive institutional goals.
            </p>
          </div>
          <div className="space-y-5 text-slate-300 leading-relaxed">
            <p>
              I am a dedicated professional holding a Bachelor's degree with Honors in Accounting from <strong className="text-[#34d399] font-semibold">Assiut University</strong>, currently pursuing a Pre-master's in Accounting.
            </p>
            <p>
              My dual expertise spans classroom instruction as a <strong className="text-[#34d399] font-semibold">Teaching Assistant</strong> at Deraya University and practical financial operations as a <strong className="text-[#34d399] font-semibold">Finance Specialist</strong> at LEONI, allowing me to bridge the gap between academic theory and industry practice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── TIMELINE ITEM ────────────────────────── */
function TimelineItem({ date, title, company, description, side, active }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const isLeft = side === 'left';

  return (
    <div
      ref={ref}
      className={`relative flex flex-col md:flex-row${isLeft ? '' : '-reverse'} items-start md:items-center justify-between mb-14 group transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className={`md:w-5/12 text-left ${isLeft ? 'md:text-right' : 'md:text-left'} mb-2 md:mb-0 pl-8 md:pl-0`}>
        <span
          className={`font-mono text-sm font-bold tracking-wider px-3 py-1 rounded-full ${
            active
              ? 'text-[#34d399] bg-[#34d399]/10'
              : 'text-slate-300 bg-white/10'
          }`}
        >
          {date}
        </span>
      </div>
      <div
        className={`absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full ${
          active ? 'bg-[#34d399]' : 'bg-slate-500'
        } ring-4 ring-[#1e293b] timeline-dot z-10`}
      />
      <div
        className={`md:w-5/12 ${
          isLeft ? 'pl-12 md:pl-12 mt-2 md:mt-0' : 'pr-12 md:pr-12 text-left md:text-right mt-2 md:mt-0'
        }`}
      >
        <div
          className={`${
            active
              ? 'bg-[#334155]/80 backdrop-blur-sm'
              : 'bg-[#334155]/60'
          } p-5 rounded-xl border border-white/10 hover:border-[#34d399]/40 transition-all duration-300`}
        >
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="text-[#6ee7b7] text-sm font-medium">{company}</p>
          {description && (
            <p className="mt-3 text-sm text-slate-200 leading-relaxed whitespace-pre-line">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────── EXPERIENCE SECTION ────────────────────────── */
function ExperienceSection() {
  return (
    <section className="py-24" id="experience">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-[#34d399] mb-16 text-center md:text-left">
          Professional Experience
        </h2>
        <div className="relative">
          {/* Central timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[1.5px] bg-[#34d399]/30 hidden md:block" />
          <div className="absolute left-4 md:hidden top-0 bottom-0 w-[1.5px] bg-[#34d399]/30" />

          <TimelineItem
            date="FEB 2025 — PRESENT"
            title="Finance Specialist"
            company="LEONI Wiring System"
            description="Managed comprehensive accounting and finance operations, leveraging SAP for financial reporting and month-end closing processes."
            side="left"
            active
          />
          <TimelineItem
            date="MAR 2022 — AUG 2024"
            title="Teaching Assistant"
            company="Deraya University"
            description="Taught accounting courses, served as International Cooperation Focal Point, and provided academic advising to business administration students."
            side="right"
            active={false}
          />
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── CREDENTIALS SECTION ────────────────────────── */
function CredentialsSection() {
  return (
    <section className="py-24 bg-[#1e293b]/30 border-y border-white/10" id="credentials">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-[#34d399] mb-10">
          Certificates &amp; Courses
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Main Certificates */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#34d399]">workspace_premium</span>
              Professional Achievements
            </h3>
            <div className="space-y-4">
              <CertCard title="Experience Certificate" subtitle="Professional Track" href="/certificates/experience_certificate.pdf" />
              <CertCard title="DEPI" subtitle="Digital Egypt Pioneers Program" href="/certificates/depi.pdf" />
              <CertCard title="McKinsey Forward Program" subtitle="McKinsey & Company" href="/certificates/mckinsey.pdf" />
              <CertCard title="Central Bank" subtitle="Banking & Finance" href="/certificates/central_bank.pdf" />
              <CertCard title="Discovering Entrepreneurship" subtitle="Cisco Co." href="/certificates/discovering_entrepreneurship.pdf" />
              <CertCard title="Elements of AI" subtitle="University of Helsinki" href="/certificates/elements_of_ai.pdf" />
            </div>
          </div>

          {/* Academic Certificates */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#34d399]">school</span>
              Academic Credentials
            </h3>
            <div className="bg-[#334155]/60 rounded-2xl p-6 border border-white/10 hover:border-[#34d399]/40 transition-all duration-300">
              <ul className="space-y-4">
                <AcademicListItem text="AI in higher Education" href="/certificates/ai_in_higher_education.pdf" />
                <AcademicListItem text="UNC teaching certificate" href="/certificates/unc_teaching.pdf" />
                <AcademicListItem text="(E-just) teaching" href="/certificates/e_just_teaching.pdf" />
                <AcademicListItem text="(E-just) writing" href="/certificates/e_just_writing.pdf" />
                <AcademicListItem text="Academic Integrity" href="/certificates/academic_integrity.pdf" />
                <AcademicListItem text="Proposal writing for Master and PhD" href="/certificates/proposal_writing.pdf" />
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CertCard({ title, subtitle, href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="bg-[#334155] p-5 rounded-xl flex gap-4 items-center border border-white/10 transition-all hover:border-[#34d399]/50 hover:bg-[#334155]/80 group block">
      <div className="flex-1 flex gap-4 items-center">
        <div className="w-10 h-10 bg-[#34d399]/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-[#34d399] text-xl">
            verified
          </span>
        </div>
        <div>
          <h4 className="font-bold text-white group-hover:text-[#6ee7b7] transition-colors">{title}</h4>
          <p className="text-xs uppercase tracking-wide text-slate-300 mt-1">
            {subtitle}
          </p>
        </div>
      </div>
      <span className="material-symbols-outlined text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
        open_in_new
      </span>
    </a>
  );
}

function AcademicListItem({ text, href }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
        <span className="material-symbols-outlined text-[#34d399] text-lg mt-0.5 group-hover:scale-110 transition-transform">
          check_circle
        </span>
        <span className="text-slate-200 font-medium group-hover:text-[#6ee7b7] transition-colors">{text}</span>
        <span className="material-symbols-outlined text-slate-400 text-sm mt-1 ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
          open_in_new
        </span>
      </a>
    </li>
  );
}

/* ────────────────────────── EDUCATION SECTION ────────────────────────── */
function EducationSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24" id="education" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#064e3b]/80 to-[#022c22] border border-[#34d399]/30 p-10 md:p-20 shadow-2xl transition-all duration-700 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[18rem] absolute -top-12 -right-12 text-white">
              local_library
            </span>
          </div>
          <div className="relative z-10 max-w-2xl mb-12">
            <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-[#6ee7b7] mb-6">
              Academic Foundation
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
              Pre-master's in Accounting
            </h3>
            <p className="text-xl font-medium text-[#6ee7b7] mb-2">
              Assiut University
            </p>
            <p className="text-slate-200 text-lg">
              2022 — Present
            </p>
          </div>
          
          <div className="relative z-10 max-w-2xl border-t border-white/20 pt-10">
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-4">
              Bachelor of Commerce (English Section)
            </h3>
            <p className="text-xl font-medium text-[#6ee7b7] mb-2">
              Assiut University
            </p>
            <p className="text-slate-200 text-lg">
              Major: Accounting · 2017 — 2021
            </p>
            <p className="text-slate-300 text-md mt-2">
              Cumulative Grade: Very Good (with Honors) 85.5%
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── FOOTER ────────────────────────── */
function Footer() {
  return (
    <footer
      className="bg-[#0f172a] border-t border-white/10 w-full py-10 px-6 md:px-8"
      id="contact"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-5 max-w-7xl mx-auto">
        <div className="text-slate-300 text-sm font-medium">
          © {new Date().getFullYear()} Mostafa Gamal. All rights reserved.
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
          <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">
            Made By <a href="https://nova-4solutions.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-[#34d399] hover:text-[#6ee7b7] transition-colors">Nova Solutions</a>
          </div>
          <a
            className="text-slate-300 hover:text-[#34d399] transition text-sm font-medium"
            href="mailto:mostafa.gamal.hamdy@gmail.com"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────── APP ────────────────────────── */
export default function App() {
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/mostafa-cv.pdf';
    link.download = 'Mostafa_Gamal_CV.pdf';
    link.click();
  };

  return (
    <div className="bg-[#0f172a] text-slate-100 antialiased bg-noise min-h-screen">
      <Navbar onDownloadCV={handleDownloadCV} />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <CredentialsSection />
      <EducationSection />
      <Footer />
    </div>
  );
}
