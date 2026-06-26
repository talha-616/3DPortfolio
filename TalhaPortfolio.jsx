'use client';

import React, { useRef, useEffect, useMemo, useCallback } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Scene, usePointerParallax } from './src/Scene3D';
import { GlassCard, Eyebrow, Tag, NavBar } from './src/Components';
import {
  PROFILE, BIO, EXPERIENCE, EDUCATION, SKILLS, PROJECTS, BLOGS, ACCENTS,
} from './src/portfolioData';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

/* ---------- Animated section wrapper ---------- */
function FadeSection({ id, refProp, side = 'left', children, className = '' }) {
  const inner = useRef();
  useEffect(() => {
    if (!inner.current) return;
    gsap.fromTo(inner.current,
      { opacity: 0, x: side === 'left' ? -60 : 60 },
      {
        opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: inner.current, start: 'top 80%', toggleActions: 'play none none reverse' },
      });
  }, [side]);
  return (
    <section id={id} ref={refProp} className={`min-h-screen flex items-center px-6 md:px-16 ${className}`}>
      <div ref={inner} className="w-full">{children}</div>
    </section>
  );
}

/* ---------- Hero ---------- */
function HeroSection({ refProp, email, cvPath }) {
  const h1 = useRef(); const tag = useRef(); const btns = useRef();
  const photoRef = useRef();
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(tag.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 })
      .fromTo(h1.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.3')
      .fromTo(btns.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
      .fromTo(photoRef.current, { opacity: 0, x: 60, scale: 0.9 }, { opacity: 1, x: 0, scale: 1, duration: 1, ease: 'power3.out' }, '-=1');
  }, []);
  return (
    <section id="hero" ref={refProp} className="min-h-screen flex items-center px-6 md:px-16">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full max-w-6xl">
        {/* Left: Text */}
        <div className="flex-1 min-w-0">
          <div ref={tag}>
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#3EC6FF]">Portfolio · 2026</span>
          </div>
          <h1 ref={h1} className="mt-5 text-5xl md:text-7xl font-bold tracking-tight leading-[1.02]">
            {PROFILE.name}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-[#3EC6FF] font-medium">{PROFILE.role}</p>
          <p className="mt-4 text-sm md:text-base text-white/55 leading-relaxed max-w-lg">{PROFILE.tagline}</p>
          <div ref={btns} className="mt-8 flex flex-wrap gap-4">
            <a
              href={cvPath}
              download
              className="group flex items-center gap-2 px-6 py-3 rounded-full font-mono text-xs tracking-widest uppercase text-[#070809] bg-[#3EC6FF] hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(62,198,255,0.4)]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M12 16v-8m0 8l-3-3m3 3l3-3M4 20h16"/></svg>
              Download CV
            </a>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2 px-6 py-3 rounded-full font-mono text-xs tracking-widest uppercase text-white/70 border border-white/20 hover:border-[#3EC6FF] hover:text-[#3EC6FF] transition-all duration-300"
            >
              Say Hello
            </a>
          </div>
          <div className="mt-8 flex items-center gap-5 font-mono text-xs text-white/30">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-[#3EC6FF] transition-colors">GitHub</a>
            <span>·</span>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#9D5CFF] transition-colors">LinkedIn</a>
          </div>
        </div>

        {/* Right: Photo */}
        <div ref={photoRef} className="relative flex-shrink-0 flex items-center justify-center">
          {/* Outer glow rings */}
          <div className="absolute w-80 h-80 md:w-96 md:h-96 rounded-full border border-[#3EC6FF]/15 animate-spin" style={{ animationDuration: '12s' }} />
          <div className="absolute w-72 h-72 md:w-[22rem] md:h-[22rem] rounded-full border border-[#9D5CFF]/15 animate-spin" style={{ animationDuration: '8s', animationDirection: 'reverse' }} />
          <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full border border-[#3EC6FF]/10 animate-pulse" />
          {/* Glow backdrop */}
          <div className="absolute w-60 h-60 md:w-72 md:h-72 rounded-full bg-[#3EC6FF]/5 blur-2xl" />
          {/* Photo */}
          <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-[#3EC6FF]/50 shadow-[0_0_60px_rgba(62,198,255,0.3),0_0_120px_rgba(62,198,255,0.1)]">
            <img
              src="/assets/pic1.png"
              alt="Talha Munawar"
              className="w-full h-full object-cover object-top scale-110 hover:scale-105 transition-transform duration-700"
            />
            {/* overlay shimmer */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#070809]/40 via-transparent to-transparent" />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-2 -right-2 md:bottom-2 md:right-0 backdrop-blur-md bg-white/5 border border-white/10 rounded-xl px-3 py-2">
            <p className="font-mono text-[10px] tracking-widest uppercase text-[#3EC6FF]">Available</p>
            <p className="font-mono text-[9px] text-white/40 mt-0.5">For Work</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function AboutSection({ refProp }) {
  return (
    <FadeSection id="about" refProp={refProp} side="right">
      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-5xl ml-auto">
        {/* Text */}
        <GlassCard className="p-8 md:p-10 flex-1">
          <Eyebrow color={ACCENTS.about}>About Me</Eyebrow>
          <h2 className="mt-4 text-2xl md:text-4xl font-semibold tracking-tight">Engineering with intent</h2>
          <p className="mt-5 text-sm md:text-base text-white/65 leading-relaxed">{BIO}</p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {[
              { label: 'Experience', value: '1+ Years' },
              { label: 'Company', value: 'TR Innovatech' },
              { label: 'Location', value: 'Lahore, PK' },
              { label: 'Degree', value: 'BSCS — UET' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white/5 border border-white/10 p-3">
                <p className="font-mono text-[10px] tracking-widest uppercase text-white/30">{s.label}</p>
                <p className="mt-1 text-sm font-medium text-white/85">{s.value}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </FadeSection>
  );
}

/* ---------- Experience ---------- */
function ExperienceSection({ refProp }) {
  return (
    <FadeSection id="experience" refProp={refProp} side="left">
      <div className="max-w-3xl">
        <Eyebrow color={ACCENTS.experience}>Experience</Eyebrow>
        <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight mb-10">Where I've worked</h2>
        {EXPERIENCE.map((exp) => (
          <GlassCard key={exp.company} className="p-8 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-white/90">{exp.role}</h3>
                <p className="mt-1 text-[#3EC6FF] font-mono text-sm">{exp.company}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-xs text-white/40">{exp.period}</p>
                <p className="font-mono text-xs text-white/30 mt-0.5">{exp.location}</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {exp.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-sm text-white/60 leading-relaxed">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[#3EC6FF] flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </FadeSection>
  );
}

/* ---------- Education ---------- */
function EducationSection({ refProp }) {
  return (
    <FadeSection id="education" refProp={refProp} side="right">
      <div className="max-w-3xl ml-auto">
        <Eyebrow color={ACCENTS.education}>Education</Eyebrow>
        <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight mb-10">Foundations</h2>
        <div className="space-y-5">
          {EDUCATION.map((edu, i) => (
            <GlassCard key={edu.school} className="p-7 flex gap-6 items-start group hover:border-[#3EC6FF]/30 transition-colors duration-300">
              <div className="font-mono text-2xl font-bold text-white/10 group-hover:text-[#3EC6FF]/20 transition-colors">0{i + 1}</div>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-base font-semibold text-white/90">{edu.school}</span>
                  <span className="font-mono text-[11px] text-[#3EC6FF]">{edu.degree}</span>
                </div>
                <p className="font-mono text-[11px] text-white/35 mt-0.5">{edu.period}</p>
                {edu.detail && <p className="text-sm text-white/50 mt-2 leading-relaxed">{edu.detail}</p>}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </FadeSection>
  );
}

/* ---------- Skills ---------- */
function SkillsSection({ refProp }) {
  return (
    <FadeSection id="skills" refProp={refProp} side="left">
      <div className="max-w-4xl">
        <Eyebrow color={ACCENTS.skills}>Skills</Eyebrow>
        <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight mb-10">Capability stack</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((group) => (
            <GlassCard key={group.label} className="p-6 group hover:border-white/20 hover:-translate-y-1 transition-all duration-300 cursor-default">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: group.color }}>{group.label}</p>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/70">
                    <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: group.color }} />
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </div>
    </FadeSection>
  );
}

/* ---------- Projects ---------- */
function ProjectsSection({ refProp }) {
  return (
    <FadeSection id="projects" refProp={refProp} side="right">
      <div className="max-w-5xl ml-auto">
        <Eyebrow color={ACCENTS.projects}>Projects</Eyebrow>
        <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight mb-10">Shipped work</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((p, i) => (
            <GlassCard key={p.name} className="p-7 flex flex-col group hover:border-white/20 hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Tag color={p.accent}>{p.tag}</Tag>
                  <h3 className="mt-3 text-lg font-semibold text-white/90 group-hover:text-white transition-colors">{p.name}</h3>
                </div>
                <span className="font-mono text-xs text-white/20 mt-1">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <p className="mt-3 text-sm text-white/55 leading-relaxed flex-1">{p.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/45">{t}</span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 self-start font-mono text-xs tracking-widest uppercase transition-colors"
                style={{ color: p.accent }}
              >
                View Project →
              </a>
            </GlassCard>
          ))}
        </div>
      </div>
    </FadeSection>
  );
}

/* ---------- Blogs ---------- */
function BlogsSection({ refProp }) {
  return (
    <FadeSection id="blogs" refProp={refProp} side="left">
      <div className="max-w-4xl">
        <Eyebrow color={ACCENTS.blogs}>Blogs</Eyebrow>
        <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight mb-10">Thoughts & Insights</h2>
        <div className="space-y-5">
          {BLOGS.map((b) => (
            <GlassCard key={b.title} className="p-7 group hover:border-white/20 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <Tag color={b.accent}>{b.tag}</Tag>
                <span className="font-mono text-[11px] text-white/30">{b.date}</span>
              </div>
              <h3 className="text-base md:text-lg font-semibold text-white/90 group-hover:text-white transition-colors">{b.title}</h3>
              <p className="mt-2 text-sm text-white/50 leading-relaxed">{b.desc}</p>
              <span className="mt-4 inline-block font-mono text-xs tracking-widest uppercase transition-colors" style={{ color: b.accent }}>
                Read More →
              </span>
            </GlassCard>
          ))}
        </div>
      </div>
    </FadeSection>
  );
}

/* ---------- Contact ---------- */
function ContactSection({ refProp }) {
  return (
    <FadeSection id="contact" refProp={refProp} side="right">
      <div className="max-w-xl ml-auto text-right">
        <Eyebrow color={ACCENTS.contact}>Contact</Eyebrow>
        <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">Let's build something</h2>
        <p className="mt-4 text-sm text-white/50 leading-relaxed">
          Open to freelance projects, collaborations, and full-time opportunities. Let's connect and create something meaningful.
        </p>
        <div className="mt-8 flex flex-col items-end gap-4">
          <a href={`mailto:${PROFILE.email}`} className="font-mono text-sm text-[#9D5CFF] hover:text-[#3EC6FF] transition-colors">
            {PROFILE.email}
          </a>
          <p className="font-mono text-xs text-white/30">{PROFILE.location}</p>
          <div className="flex gap-5 mt-2">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="font-mono text-xs uppercase tracking-widest text-white/40 hover:text-[#3EC6FF] transition-colors">GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="font-mono text-xs uppercase tracking-widest text-white/40 hover:text-[#9D5CFF] transition-colors">LinkedIn</a>
            <a href={PROFILE.website} target="_blank" rel="noreferrer" className="font-mono text-xs uppercase tracking-widest text-white/40 hover:text-[#3EC6FF] transition-colors">Website</a>
          </div>
        </div>
      </div>
    </FadeSection>
  );
}

/* ================================================================== */
/*  ROOT COMPONENT                                                      */
/* ================================================================== */
export default function TalhaPortfolio() {
  const pointer = usePointerParallax();
  const groupRef = useRef(); const materialRef = useRef();
  const wireRef = useRef(); const pointLightRef = useRef();

  const heroRef = useRef(); const aboutRef = useRef();
  const experienceRef = useRef(); const educationRef = useRef();
  const skillsRef = useRef(); const projectsRef = useRef();
  const blogsRef = useRef(); const contactRef = useRef();

  const sections = useMemo(() => [
    { ref: heroRef,       accent: ACCENTS.hero,       rotation: { x: 0,    y: 0   }, scale: 1,    distort: 0.35 },
    { ref: aboutRef,      accent: ACCENTS.about,      rotation: { x: 0.6,  y: 1.1 }, scale: 1.15, distort: 0.55 },
    { ref: experienceRef, accent: ACCENTS.experience, rotation: { x: -0.3, y: 2.0 }, scale: 0.9,  distort: 0.3  },
    { ref: educationRef,  accent: ACCENTS.education,  rotation: { x: -0.4, y: 2.8 }, scale: 0.85, distort: 0.2  },
    { ref: skillsRef,     accent: ACCENTS.skills,     rotation: { x: 0.9,  y: 3.6 }, scale: 1.3,  distort: 0.7  },
    { ref: projectsRef,   accent: ACCENTS.projects,   rotation: { x: -0.7, y: 4.9 }, scale: 1.05, distort: 0.4  },
    { ref: blogsRef,      accent: ACCENTS.blogs,      rotation: { x: 0.5,  y: 5.6 }, scale: 0.95, distort: 0.3  },
    { ref: contactRef,    accent: ACCENTS.contact,    rotation: { x: 0,    y: 6.2 }, scale: 0.9,  distort: 0.25 },
  ], []);

  const setupScrollTriggers = useCallback(() => {
    if (!groupRef.current || !materialRef.current || !pointLightRef.current) return;
    sections.forEach((s) => {
      if (!s.ref.current) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: s.ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
      const c = new THREE.Color(s.accent);
      tl.to(groupRef.current.rotation, { x: s.rotation.x, y: s.rotation.y, ease: 'none' }, 0)
        .to(groupRef.current.scale, { x: s.scale, y: s.scale, z: s.scale, ease: 'none' }, 0)
        .to(materialRef.current, { distort: s.distort, ease: 'none' }, 0)
        .to(materialRef.current.color, { r: c.r, g: c.g, b: c.b, ease: 'none' }, 0)
        .to(wireRef.current.material.color, { r: c.r, g: c.g, b: c.b, ease: 'none' }, 0)
        .to(pointLightRef.current.color, { r: c.r, g: c.g, b: c.b, ease: 'none' }, 0);
    });
  }, [sections]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => { setupScrollTriggers(); ScrollTrigger.refresh(); });
    return () => { cancelAnimationFrame(raf); ScrollTrigger.getAll().forEach((t) => t.kill()); };
  }, [setupScrollTriggers]);

  return (
    <div className="relative w-full bg-[#070809] text-white selection:bg-[#3EC6FF]/30">
      {/* Fixed 3D background */}
      <div className="fixed inset-0 z-0">
        <Scene groupRef={groupRef} materialRef={materialRef} wireRef={wireRef} pointLightRef={pointLightRef} pointer={pointer} />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(7,8,9,0.88)_100%)]" />
      </div>

      {/* Nav */}
      <NavBar email={PROFILE.email} />

      {/* Sections */}
      <main className="relative z-10 pt-20">
        <HeroSection refProp={heroRef} email={PROFILE.email} cvPath="/assets/Talha Munawar CV.pdf" />
        <AboutSection refProp={aboutRef} />
        <ExperienceSection refProp={experienceRef} />
        <EducationSection refProp={educationRef} />
        <SkillsSection refProp={skillsRef} />
        <ProjectsSection refProp={projectsRef} />
        <BlogsSection refProp={blogsRef} />
        <ContactSection refProp={contactRef} />
        <footer className="text-center py-10 font-mono text-xs text-white/20 border-t border-white/5">
          © 2026 Talha Munawar · All Rights Reserved
        </footer>
      </main>
    </div>
  );
}
