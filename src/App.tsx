import { useState, useEffect, useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import { BentoCard } from './components/BentoCard';
import { Header } from './components/Header';
import { Experience } from './components/Experience';
import {
  MemoryStick, Server, Shield, Atom,
  Link as LinkIcon, Briefcase, Mail,
  Piano, Flower2, BookOpen,
} from 'lucide-react';

/* ─── Cursor glow hook ───────────────────────────────────── */
function useCursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf: number;
    let mx = -999, my = -999;

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    const tick = () => {
      if (glowRef.current) {
        glowRef.current.style.left = mx + 'px';
        glowRef.current.style.top  = my + 'px';
      }
      if (dotRef.current) {
        dotRef.current.style.left = mx + 'px';
        dotRef.current.style.top  = my + 'px';
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return { glowRef, dotRef };
}

/* ─── Variants ───────────────────────────────────────────── */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemVariants: Variants = {
  hidden: { y: 28, opacity: 0, filter: 'blur(10px)' },
  show:   { y: 0, opacity: 1, filter: 'blur(0px)',
    transition: { type: 'spring', damping: 22, stiffness: 90 } },
};

/* ─── Background ─────────────────────────────────────────── */
const Background = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
    <div className="absolute inset-0" style={{
      background: 'linear-gradient(160deg, #0f0e10 0%, #0c0b0d 50%, #100e0f 100%)',
    }} />
    {/* Dusty periwinkle — top-left */}
    <div className="orb-1 absolute rounded-full" style={{
      width: 1000, height: 1000, top: -260, left: -220,
      background: 'radial-gradient(circle at 40% 40%, rgba(148,155,210,0.28) 0%, rgba(120,128,190,0.12) 50%, transparent 70%)',
      filter: 'blur(90px)',
    }} />
    {/* Soft lavender — top-right */}
    <div className="orb-2 absolute rounded-full" style={{
      width: 750, height: 750, top: -80, right: -100,
      background: 'radial-gradient(circle at 55% 38%, rgba(185,165,215,0.24) 0%, rgba(160,140,200,0.10) 50%, transparent 70%)',
      filter: 'blur(80px)',
    }} />
    {/* Dusty teal — mid-left */}
    <div className="orb-3 absolute rounded-full" style={{
      width: 700, height: 700, top: '28%', left: '-100px',
      background: 'radial-gradient(circle at 45% 50%, rgba(130,175,175,0.22) 0%, rgba(100,155,160,0.10) 55%, transparent 72%)',
      filter: 'blur(75px)',
    }} />
    {/* Muted mauve — center-right */}
    <div className="orb-1 absolute rounded-full" style={{
      width: 650, height: 650, top: '22%', right: '2%',
      background: 'radial-gradient(circle at 52% 45%, rgba(205,160,170,0.22) 0%, rgba(185,135,150,0.10) 52%, transparent 70%)',
      filter: 'blur(70px)',
    }} />
    {/* Warm taupe — bottom-center */}
    <div className="orb-2 absolute rounded-full" style={{
      width: 850, height: 850, bottom: '-160px', left: '22%',
      background: 'radial-gradient(circle at 50% 58%, rgba(200,185,160,0.20) 0%, rgba(180,160,135,0.09) 52%, transparent 70%)',
      filter: 'blur(85px)',
    }} />
    {/* Sage — bottom-right */}
    <div className="orb-3 absolute rounded-full" style={{
      width: 600, height: 600, bottom: '-80px', right: '-40px',
      background: 'radial-gradient(circle at 48% 52%, rgba(150,185,165,0.20) 0%, rgba(120,165,145,0.09) 52%, transparent 70%)',
      filter: 'blur(70px)',
    }} />
    {/* Fine grid */}
    <div className="absolute inset-0" style={{
      backgroundImage: `linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)`,
      backgroundSize: '60px 60px',
    }} />
    {/* Diagonal lines */}
    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.06 }}>
      <defs>
        <pattern id="diag" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <line x1="0" y1="0" x2="0" y2="120" stroke="white" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#diag)" />
    </svg>
  </div>
);

/* ─── Reusable atoms ─────────────────────────────────────── */
const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="font-bold uppercase tracking-widest text-xs mb-5 block"
    style={{ color: 'rgba(255,255,255,0.28)' }}>{children}</span>
);

const Tag = ({ children }: { children: React.ReactNode }) => (
  <motion.span whileHover={{ scale: 1.1, y: -2 }}
    className="px-3 py-1 rounded-full text-sm font-bold cursor-default glass-pill relative"
    style={{ color: 'rgba(255,255,255,0.58)' }}>{children}</motion.span>
);

const FTag = ({ children }: { children: React.ReactNode }) => (
  <span className="text-xs px-2.5 py-0.5 rounded-md font-semibold glass-pill relative"
    style={{ color: 'rgba(255,255,255,0.42)' }}>{children}</span>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="text-xs font-bold px-2.5 py-1 rounded-full glass-pill relative"
    style={{ color: 'rgba(255,255,255,0.35)' }}>{children}</span>
);

/* Chrome rule between sections */
const Rule = () => (
  <div className="md:col-span-12 chrome-rule my-1" />
);

/* ─── Project card index number ──────────────────────────── */
const ProjectIndex = ({ n }: { n: string }) => (
  <span
    aria-hidden
    className="absolute select-none pointer-events-none font-black"
    style={{
      fontSize: 120,
      lineHeight: 1,
      bottom: -12,
      right: 16,
      color: 'transparent',
      WebkitTextStroke: '1px rgba(255,255,255,0.06)',
      zIndex: 0,
      letterSpacing: '-0.04em',
    }}
  >{n}</span>
);

/* ─── Footer ─────────────────────────────────────────────── */
const Footer = ({ variants }: { variants: Variants }) => (
  <motion.footer variants={variants} className="md:col-span-12 mt-6">
    <div className="chrome-rule mb-5" />
    <div
      className="glass rounded-2xl px-6 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-4"
    >
      {/* Left */}
      <span className="text-xs font-semibold tracking-widest uppercase"
        style={{ color: 'rgba(255,255,255,0.22)' }}>
        © 2025 Bishal Sen
      </span>
      {/* Center nav */}
      <div className="flex items-center gap-6">
        {[
          { label: 'GitHub',   href: 'https://github.com/Sen-Bishal' },
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bshlsn' },
          { label: 'Email',    href: 'mailto:bishalsenwork@gmail.com' },
        ].map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-widest transition-colors duration-200 hover:text-white"
            style={{ color: 'rgba(255,255,255,0.28)' }}>
            {label}
          </a>
        ))}
      </div>
      {/* Right */}
      <div className="flex items-center gap-2">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50"
            style={{ background: '#86efac' }} />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5"
            style={{ background: '#4ade80' }} />
        </span>
        <span className="text-xs tracking-widest uppercase font-semibold"
          style={{ color: 'rgba(134,239,172,0.55)' }}>
          Open to work
        </span>
      </div>
    </div>
  </motion.footer>
);

/* ═══════════════════════════════════════════════════════════
   APP
═══════════════════════════════════════════════════════════ */
export default function App() {
  const { glowRef, dotRef } = useCursorGlow();

  return (
    <div className="relative min-h-screen" style={{ background: '#0c0b0d' }}>
      {/* Cursor */}
      <div ref={glowRef} className="cursor-glow" />
      <div ref={dotRef}  className="cursor-dot" />

      <Background />

      <div className="relative max-w-[1400px] mx-auto p-6 md:p-12"
        style={{ zIndex: 1, fontFamily: '"Plus Jakarta Sans", sans-serif' }}>

        <Header />

        <motion.div variants={containerVariants} initial="hidden" animate="show"
          className="grid grid-cols-1 md:grid-cols-12 gap-5">

          {/* ── Hero ── */}
          <BentoCard variants={itemVariants} className="md:col-span-8 justify-center group relative" style={{ minHeight: 220 }}>
            {/* Available status in card */}
            <div className="absolute top-6 right-7 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                  style={{ background: '#86efac' }} />
                <span className="relative inline-flex rounded-full h-2 w-2"
                  style={{ background: '#4ade80' }} />
              </span>
              <span className="text-xs tracking-widest uppercase font-semibold"
                style={{ color: 'rgba(134,239,172,0.65)' }}>
                Available
              </span>
            </div>
            <Label>Systems Philosophy</Label>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight"
              style={{ color: 'rgba(255,255,255,0.88)' }}>
              Architecting at the intersection of{' '}
              <span className="inline-block group-hover:scale-[1.03] transition-transform origin-left"
                style={{ color: '#ffffff', textShadow: '0 0 24px rgba(255,255,255,0.3)' }}>
                low-level precision
              </span>{' '}
              and deterministic design. I build systems where memory safety and
              high-concurrency patterns aren't just features — they are the foundation.
            </h2>
          </BentoCard>

          {/* ── Core Stack ── */}
          <BentoCard variants={itemVariants} variant="bright"
            className="md:col-span-4 justify-between group">
            <Label>Core Stack</Label>
            <div className="flex flex-wrap gap-2.5 relative z-10">
              {['C++', 'Rust', 'C', 'Golang', 'Axum', 'SIMD', 'Arch', 'OpenGL', 'Postgres', 'MySQL'].map(t => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <div className="mt-8 relative z-10">
              <MemoryStick className="w-12 h-12 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-300"
                style={{ color: 'rgba(255,255,255,0.45)' }} />
            </div>
          </BentoCard>

          <Rule />

          {/* ── MCPP ── */}
          <BentoCard variants={itemVariants} as="a"
            href="https://github.com/Sen-Bishal/MCPP" target="_blank" rel="noopener noreferrer"
            className="md:col-span-4 group cursor-pointer" style={{ minHeight: 280 }}>
            <ProjectIndex n="01" />
            <div className="flex items-start justify-between mb-6 relative z-10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center glass group-hover:scale-110 transition-transform">
                <Server className="w-6 h-6" style={{ color: 'rgba(255,255,255,0.65)' }} />
              </div>
              <Badge>C++11</Badge>
            </div>
            <h3 className="text-2xl font-bold mb-2 relative z-10" style={{ color: 'rgba(255,255,255,0.88)' }}>
              MCP Server C++
            </h3>
            <p className="mb-4 text-sm leading-relaxed flex-1 relative z-10" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Production-ready MCP server with rate limiting, response caching, circuit breakers,
              and structured metrics. Multi-threaded with mutex-protected shared state.
            </p>
            <div className="flex flex-wrap gap-1.5 mb-5 relative z-10">
              {['Rate Limiting', 'Circuit Breaker', 'Caching', 'pthread'].map(t => <FTag key={t}>{t}</FTag>)}
            </div>
            <div className="flex items-center gap-2 font-bold text-sm group-hover:translate-x-2 transition-transform relative z-10"
              style={{ color: 'rgba(255,255,255,0.5)' }}>
              <span>View on GitHub</span><span>→</span>
            </div>
          </BentoCard>

          {/* ── GuaRDN ── */}
          <BentoCard variants={itemVariants} as="a"
            href="https://github.com/Sen-Bishal/GuaRDN" target="_blank" rel="noopener noreferrer"
            className="md:col-span-4 group cursor-pointer" style={{ minHeight: 280 }}>
            <ProjectIndex n="02" />
            <div className="flex items-start justify-between mb-6 relative z-10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center glass group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6" style={{ color: 'rgba(255,255,255,0.65)' }} />
              </div>
              <Badge>Rust · ★1</Badge>
            </div>
            <h3 className="text-2xl font-bold mb-2 relative z-10" style={{ color: 'rgba(255,255,255,0.88)' }}>
              GuaRDN
            </h3>
            <p className="mb-4 text-sm leading-relaxed flex-1 relative z-10" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Distributed rate limiter achieving 10M+ req/sec and &lt;100µs latency.
              Lock-free token bucket with Redis backend, Lua atomic scripts, and intelligent batching.
            </p>
            <div className="flex flex-wrap gap-1.5 mb-5 relative z-10">
              {['Token Bucket', 'Redis + Lua', 'gRPC', 'Lock-Free'].map(t => <FTag key={t}>{t}</FTag>)}
            </div>
            <div className="flex items-center gap-2 font-bold text-sm group-hover:translate-x-2 transition-transform relative z-10"
              style={{ color: 'rgba(255,255,255,0.5)' }}>
              <span>View on GitHub</span><span>→</span>
            </div>
          </BentoCard>

          {/* ── Computer Knowledge ── */}
          <BentoCard variants={itemVariants} className="md:col-span-4 group">
            <Label>Computer Knowledge</Label>
            <ul className="space-y-4 font-bold text-lg relative z-10">
              {['OS Internals', 'Memory Management', 'Concurrency Patterns', 'Networking'].map(item => (
                <motion.li key={item} whileHover={{ x: 10 }}
                  className="flex items-center gap-3 cursor-default"
                  style={{ color: 'rgba(255,255,255,0.72)' }}
                  onHoverStart={e => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                  onHoverEnd={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.72)'; }}>
                  <span className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: 'rgba(255,255,255,0.45)', boxShadow: '0 0 6px rgba(255,255,255,0.25)' }} />
                  {item}
                </motion.li>
              ))}
            </ul>
          </BentoCard>

          {/* ── HELIOS — tall feature card ── */}
          <BentoCard variants={itemVariants} as="a"
            href="https://github.com/Sen-Bishal/Helios" target="_blank" rel="noopener noreferrer"
            className="md:col-span-6 !p-0 group cursor-pointer" style={{ minHeight: 360 }}>
            <ProjectIndex n="03" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 80% 15%, rgba(255,255,255,0.05) 0%, transparent 55%)' }} />
            <div className="p-8 relative z-10 h-full flex flex-col justify-between" style={{ minHeight: 360 }}>
              <div className="flex justify-between items-start">
                <Badge>Rust</Badge>
                <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.18)' }}>EUV · Physics</span>
              </div>
              <div>
                <motion.h3 className="text-5xl font-black mb-3"
                  style={{ color: 'rgba(255,255,255,0.9)', textShadow: '0 0 40px rgba(255,255,255,0.15)' }}
                  whileHover={{ y: -4 }}>
                  HELIOS
                </motion.h3>
                <p className="font-medium max-w-md mb-5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  Deterministic simulation engine for EUV lithography written in Rust.
                  Precision modeling of extreme ultraviolet optical systems.
                </p>
                <div className="flex items-center gap-2 font-bold text-sm group-hover:translate-x-2 transition-transform"
                  style={{ color: 'rgba(255,255,255,0.5)' }}>
                  <span>View on GitHub</span><span>→</span>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* ── Atoms — tall feature card ── */}
          <BentoCard variants={itemVariants} as="a"
            href="https://github.com/Sen-Bishal/Atoms" target="_blank" rel="noopener noreferrer"
            className="md:col-span-6 group cursor-pointer" style={{ minHeight: 360 }}>
            <ProjectIndex n="04" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-2 mb-5">
                <Badge>C++20</Badge><Badge>OpenGL 3.3</Badge><Badge>GLSL</Badge>
              </div>
              <h3 className="text-3xl font-black mb-3 transition-colors duration-300"
                style={{ color: 'rgba(255,255,255,0.88)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.88)'; }}>
                Quantum Atom Simulator
              </h3>
              <p className="font-medium text-sm mb-6 flex-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Solves the Schrödinger equation for hydrogen-like atoms, rendering electron
                probability distributions as interactive 3D point clouds. Quantum numbers
                adjustable at runtime via CDF sampling.
              </p>
              <div className="flex items-end justify-between">
                <div className="flex items-center gap-2 font-bold text-sm group-hover:translate-x-2 transition-transform"
                  style={{ color: 'rgba(255,255,255,0.5)' }}>
                  <span>View on GitHub</span><span>→</span>
                </div>
                <motion.div whileHover={{ rotate: 180 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  className="w-24 h-24 rounded-2xl flex items-center justify-center glass shrink-0">
                  <Atom className="w-10 h-10" style={{ color: 'rgba(255,255,255,0.5)' }} />
                </motion.div>
              </div>
            </div>
          </BentoCard>

          <Rule />

          {/* ── Tools ── */}
          <BentoCard variants={itemVariants} className="md:col-span-3">
            <Label>Tools & Frameworks</Label>
            <div className="flex flex-wrap gap-2 relative z-10">
              {['OpenGL', 'LLVM', 'Git', 'Docker', 'Raylib'].map(t => <Tag key={t}>{t}</Tag>)}
            </div>
          </BentoCard>

          {/* ── Interests ── */}
          {[
            { icon: Piano,    label: 'Piano' },
            { icon: Flower2,  label: 'Drums' },
            { icon: BookOpen, label: 'Classic Lit' },
          ].map(({ icon: Icon, label }) => (
            <BentoCard key={label} variants={itemVariants}
              className="md:col-span-3 !flex-row items-center gap-4 group">
              <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 glass transition-all duration-300">
                <Icon className="w-6 h-6 group-hover:scale-110 transition-transform"
                  style={{ color: 'rgba(255,255,255,0.55)' }} />
              </div>
              <span className="font-black text-xl" style={{ color: 'rgba(255,255,255,0.80)' }}>
                {label}
              </span>
            </BentoCard>
          ))}

          <Rule />

          {/* ── Work Experience ── */}
          <Experience />

          <Rule />

          {/* ── Social Links ── */}
          <div className="md:col-span-12 flex flex-col md:flex-row gap-5 mt-1">
            {[
              { icon: LinkIcon,  label: 'GitHub',   href: 'https://github.com/Sen-Bishal' },
              { icon: Briefcase, label: 'LinkedIn',  href: 'https://www.linkedin.com/in/bshlsn' },
            ].map(({ icon: Icon, label, href }) => (
              <BentoCard key={label} variants={itemVariants} as="a" href={href}
                target="_blank" rel="noopener noreferrer"
                variant="bright" className="flex-1 !flex-row items-center justify-center gap-4 group">
                <Icon className="w-5 h-5 group-hover:rotate-12 transition-transform"
                  style={{ color: 'rgba(255,255,255,0.6)' }} />
                <span className="font-bold text-lg" style={{ color: 'rgba(255,255,255,0.78)' }}>{label}</span>
              </BentoCard>
            ))}
            <BentoCard variants={itemVariants} as="a" href="mailto:bishalsenwork@gmail.com"
              variant="link" className="flex-1 !flex-row items-center justify-center gap-4 group">
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform"
                style={{ color: 'rgba(255,255,255,0.5)' }} />
              <span className="font-bold text-lg" style={{ color: 'rgba(255,255,255,0.62)' }}>Email</span>
            </BentoCard>
          </div>

          {/* ── Glass footer panel ── */}
          <Footer variants={itemVariants} />

        </motion.div>
      </div>
    </div>
  );
}
