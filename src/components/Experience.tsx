import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const experiences = [
  {
    role: 'Full-stack Developer',
    company: 'Aura',
    type: 'Full-time',
    period: 'Sep 2025 – Jan 2026',
    duration: '7 mos',
    location: 'Boston, Massachusetts · Remote',
    skills: ['Software Architecture', 'Rust', 'MFA/2FA', 'Axum'],
    bullets: [
      'Developing a robust authentication API featuring Multi-Factor Authentication (MFA/2FA) and secure session management to streamline system entry points.',
      'Built multi-layered administrative windows with hierarchical access controls, enabling precise permission management across different user tiers.',
      'Optimizing identity verification workflows to handle high-concurrency requests while maintaining strict security compliance and minimal response times.',
    ],
  },
  {
    role: 'Full-stack Developer',
    company: 'Increff',
    type: 'Internship',
    period: 'Oct 2024 – Apr 2025',
    duration: '7 mos',
    location: 'Bengaluru, Karnataka · Hybrid',
    skills: ['MERN Stack', 'TypeScript', 'Next.js', 'DBMS'],
    bullets: [
      'Developed and maintained robust, scalable web applications using the MERN Stack and TypeScript.',
      'Helped architect and implement a secure authentication system from scratch, significantly enhancing user data security and session management.',
      'Gained thorough experience in enterprise-level software development lifecycles, focusing on task compartmentalization and efficiency.',
    ],
  },
  {
    role: 'Computer Science R&D Fellowship',
    company: 'Bangalore University',
    type: 'Internship',
    period: '2024 – 2025',
    duration: '1 yr',
    location: 'Bengaluru, Karnataka · On-site',
    skills: ['Python', 'MATLAB', 'NumPy', 'scikit-learn', 'LLMs'],
    bullets: [
      'Data analysis on large-scale datasets using Python, MATLAB, NumPy, pandas, and scikit-learn.',
      'Optimized performance vectors of several test LLMs by implementing model compression techniques and reducing inference time.',
      'Gained insights on team management and understanding professional workflow with peers and seniors.',
    ],
  },
];

const itemVariants: Variants = {
  hidden: { y: 24, opacity: 0, filter: 'blur(8px)' },
  show: {
    y: 0, opacity: 1, filter: 'blur(0px)',
    transition: { type: 'spring' as const, damping: 22, stiffness: 90 },
  },
};

export const Experience = () => (
  <section className="md:col-span-12 mt-2">
    {/* Section label */}
    <motion.div variants={itemVariants} className="flex items-center gap-4 mb-5">
      <span
        className="font-bold uppercase tracking-widest text-xs"
        style={{ color: 'rgba(255,255,255,0.3)' }}
      >
        Work Experience
      </span>
      <div
        className="flex-1 h-px"
        style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.12) 0%, transparent 100%)' }}
      />
    </motion.div>

    <div className="flex flex-col gap-4">
      {experiences.map((exp, i) => (
        <motion.div
          key={i}
          variants={itemVariants}
          whileHover={{ scale: 1.004, y: -2 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="glass glass-hover-shimmer rounded-3xl p-6 md:p-8 group relative overflow-hidden"
        >
          <div className="shimmer-layer" />

          {/* Faint hover glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 10% 50%, rgba(255,255,255,0.04) 0%, transparent 60%)' }}
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
            {/* Left: title + meta */}
            <div className="md:w-64 shrink-0">
              <h3
                className="text-lg font-black leading-tight mb-1"
                style={{ color: 'rgba(255,255,255,0.88)' }}
              >
                {exp.role}
              </h3>

              <div className="flex items-center gap-2 mb-3">
                <span className="font-bold text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                  {exp.company}
                </span>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-semibold glass-pill relative"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  {exp.type}
                </span>
              </div>

              <p className="text-xs font-medium mb-1" style={{ color: 'rgba(255,255,255,0.3)' }}>
                {exp.period} · {exp.duration}
              </p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
                {exp.location}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {exp.skills.map(skill => (
                  <span
                    key={skill}
                    className="text-xs px-2.5 py-1 rounded-lg font-semibold glass-pill relative"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div
              className="hidden md:block w-px self-stretch shrink-0"
              style={{ background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.1) 20%, rgba(255,255,255,0.1) 80%, transparent)' }}
            />

            {/* Right: bullets */}
            <ul className="flex-1 space-y-3">
              {exp.bullets.map((bullet, j) => (
                <li
                  key={j}
                  className="flex gap-3 text-sm leading-relaxed"
                  style={{ color: 'rgba(255,255,255,0.45)' }}
                >
                  <span
                    className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: 'rgba(255,255,255,0.35)' }}
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);
