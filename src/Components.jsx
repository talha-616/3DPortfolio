import React from 'react';

export function GlassCard({ className = '', children, style }) {
  return (
    <div
      className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl shadow-[0_8px_60px_-15px_rgba(0,0,0,0.6)] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children, color = '#3EC6FF' }) {
  return (
    <span className="font-mono text-[11px] tracking-[0.25em] uppercase" style={{ color }}>
      {children}
    </span>
  );
}

export function Tag({ children, color = '#3EC6FF' }) {
  return (
    <span
      className="font-mono text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-full border"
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

export function NavBar({ email }) {
  const links = ['About', 'Experience', 'Skills', 'Projects', 'Blogs', 'Contact'];
  return (
    <header className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-12 py-5 backdrop-blur-sm bg-[#070809]/40 border-b border-white/5">
      <span className="font-mono text-sm tracking-[0.2em] text-white/70">
        TM<span className="text-[#3EC6FF]">.</span>
      </span>
      <nav className="hidden md:flex items-center gap-6">
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="font-mono text-[11px] tracking-[0.15em] uppercase text-white/50 hover:text-[#3EC6FF] transition-colors"
          >
            {l}
          </a>
        ))}
      </nav>
      <a
        href={`mailto:${email}`}
        className="font-mono text-xs tracking-[0.15em] uppercase text-white/60 hover:text-[#3EC6FF] transition-colors"
      >
        Say Hello
      </a>
    </header>
  );
}
