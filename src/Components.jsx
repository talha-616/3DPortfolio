import React, { useRef, useEffect, useState } from 'react';

export function GlassCard({ className = '', children, style }) {
  return (
    <div
      className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl shadow-[0_8px_60px_-15px_rgba(0,0,0,0.6)] transition-all duration-500 hover:shadow-[0_8px_80px_-10px_rgba(62,198,255,0.15)] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children, color = '#3EC6FF' }) {
  return (
    <span
      className="font-mono text-[11px] tracking-[0.25em] uppercase relative"
      style={{ color }}
    >
      <span className="mr-2 opacity-60">◆</span>
      {children}
    </span>
  );
}

export function Tag({ children, color = '#3EC6FF' }) {
  return (
    <span
      className="font-mono text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-full border transition-all duration-300"
      style={{ color, borderColor: `${color}40`, background: `${color}10` }}
    >
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, eyebrowColor }) {
  return (
    <div className="mb-10">
      <Eyebrow color={eyebrowColor}>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">{title}</h2>
    </div>
  );
}

// Animated counter for stats
export function AnimatedCounter({ target, suffix = '', label }) {
  const [count, setCount] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = target / 40;
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 30);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return (
    <div ref={ref} className="text-center">
      <p className="text-3xl font-bold text-[#3EC6FF]">{count}{suffix}</p>
      <p className="font-mono text-[10px] tracking-widest uppercase text-white/40 mt-1">{label}</p>
    </div>
  );
}

// Skill bar with animated fill
export function SkillBar({ name, level, color = '#3EC6FF' }) {
  const [width, setWidth] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setWidth(level), 100);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);
  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="text-xs text-white/60">{name}</span>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%`, background: `linear-gradient(90deg, ${color}80, ${color})` }}
        />
      </div>
    </div>
  );
}

// Magnetic hover button
export function MagneticButton({ href, download, children, className = '', primary = false }) {
  const ref = useRef();
  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };
  const handleLeave = () => {
    ref.current.style.transform = 'translate(0, 0)';
  };
  return (
    <a
      ref={ref}
      href={href}
      download={download}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-200 ${className}`}
    >
      {children}
    </a>
  );
}

export function NavBar({ email }) {
  const links = ['About', 'Experience', 'Skills', 'Projects', 'Blogs', 'Contact'];
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { threshold: 0.3 });
    links.forEach(l => {
      const el = document.getElementById(l.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-lg bg-[#070809]/80 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'backdrop-blur-sm bg-[#070809]/20 border-b border-white/5'
      }`}
    >
      {/* Logo */}
      <a href="#hero" className="group flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-[#3EC6FF]/10 border border-[#3EC6FF]/30 flex items-center justify-center group-hover:bg-[#3EC6FF]/20 transition-all duration-300">
          <span className="font-mono text-[10px] font-bold text-[#3EC6FF]">TM</span>
        </div>
        <span className="font-mono text-sm tracking-[0.2em] text-white/70 group-hover:text-white transition-colors">
          talha<span className="text-[#3EC6FF]">.</span>
        </span>
      </a>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-1">
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className={`relative font-mono text-[11px] tracking-[0.15em] uppercase px-3 py-2 rounded-lg transition-all duration-300 ${
              activeSection === l.toLowerCase()
                ? 'text-[#3EC6FF] bg-[#3EC6FF]/10'
                : 'text-white/50 hover:text-[#3EC6FF] hover:bg-white/5'
            }`}
          >
            {l}
            {activeSection === l.toLowerCase() && (
              <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#3EC6FF]" />
            )}
          </a>
        ))}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <a
          href={`mailto:${email}`}
          className="hidden md:flex font-mono text-xs tracking-[0.15em] uppercase px-4 py-2 rounded-full border border-[#3EC6FF]/30 text-[#3EC6FF]/70 hover:text-[#3EC6FF] hover:border-[#3EC6FF]/60 hover:bg-[#3EC6FF]/5 transition-all duration-300"
        >
          Say Hello
        </a>
        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={`w-5 h-0.5 bg-white/60 transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-white/60 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-white/60 transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#070809]/95 backdrop-blur-lg border-b border-white/10 py-4 px-6 flex flex-col gap-2">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-sm tracking-widest uppercase text-white/60 hover:text-[#3EC6FF] transition-colors py-2 border-b border-white/5"
            >
              {l}
            </a>
          ))}
          <a href={`mailto:${email}`} className="font-mono text-sm text-[#3EC6FF] mt-2">{email}</a>
        </div>
      )}
    </header>
  );
}
