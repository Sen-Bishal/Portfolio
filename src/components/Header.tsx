import { motion } from 'framer-motion';

export const Header = () => {
  const letters = 'BISHAL'.split('');

  return (
    <header className="mb-10 cursor-default relative" style={{ overflow: 'visible' }}>

      {/* Top chrome line */}
      <div className="w-full h-px mb-8" style={{
        background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 20%, rgba(255,255,255,0.06) 70%, transparent 100%)',
      }} />

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">

        {/* Giant name — left-anchored, clips intentionally on small screens */}
        <div className="relative overflow-hidden">
          {/* Giant ghost monogram behind the letters */}
          <span
            aria-hidden
            className="absolute select-none pointer-events-none font-black"
            style={{
              fontSize: 'clamp(160px, 22vw, 320px)',
              lineHeight: 1,
              top: '-18%',
              left: '-2%',
              color: 'transparent',
              WebkitTextStroke: '1px rgba(255,255,255,0.04)',
              zIndex: 0,
              letterSpacing: '-0.04em',
              userSelect: 'none',
            }}
          >
            B
          </span>

          <h1
            className="relative flex tracking-[-0.04em] font-extrabold"
            style={{
              fontSize: 'clamp(72px, 12vw, 160px)',
              lineHeight: 0.9,
              color: 'rgba(255,255,255,0.92)',
              zIndex: 1,
            }}
          >
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', damping: 14, stiffness: 100, delay: i * 0.07 }}
                whileHover={{
                  color: '#ffffff',
                  textShadow: '0 0 60px rgba(255,255,255,0.5)',
                  transition: { type: 'spring', stiffness: 320, damping: 12 },
                }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </h1>
        </div>

        {/* Right-side counter-block */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="flex flex-col items-start md:items-end gap-1.5 pb-2 shrink-0"
        >
          <p className="text-sm font-semibold tracking-[0.25em] uppercase"
            style={{ color: 'rgba(255,255,255,0.28)' }}>
            Software Architect
          </p>
          <p className="text-sm font-semibold tracking-[0.25em] uppercase"
            style={{ color: 'rgba(255,255,255,0.18)' }}>
            Systems Engineer · 23
          </p>
          {/* Available dot */}
          <div className="flex items-center gap-2 mt-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                style={{ background: '#86efac' }} />
              <span className="relative inline-flex rounded-full h-2 w-2"
                style={{ background: '#4ade80' }} />
            </span>
            <span className="text-xs tracking-widest uppercase font-semibold"
              style={{ color: 'rgba(134,239,172,0.7)' }}>
              Open to opportunities
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom chrome line */}
      <div className="w-full h-px mt-8" style={{
        background: 'linear-gradient(90deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 60%, transparent 100%)',
      }} />
    </header>
  );
};
