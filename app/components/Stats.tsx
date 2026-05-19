'use client';
import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring, motion } from 'framer-motion';

const stats = [
  { value: 900,  suffix: '+', label: 'Pokémon' },
  { value: 10,   suffix: '',  label: 'Regions' },
  { value: 27,   suffix: ' YRS', label: 'Legacy' },
  { value: 1000, suffix: 'M+', label: 'Trainers' },
];

function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 60, damping: 20 });
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-60px' });

  useEffect(() => {
    if (inView) motionVal.set(value);
  }, [inView, motionVal, value]);

  useEffect(() => {
    return spring.on('change', (latest) => {
      if (ref.current) {
        const display = Math.round(latest);
        ref.current.textContent = display + suffix;
      }
    });
  }, [spring, suffix]);

  return (
    <span
      ref={ref}
      style={{
        display: 'block',
        fontFamily: 'var(--font-orbitron)',
        fontSize: 'clamp(36px, 5vw, 72px)',
        fontWeight: 900,
        color: '#fff',
        lineHeight: 1,
        letterSpacing: -1,
      }}
    >
      0{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      style={{
        background: '#000',
        padding: '120px 5%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle top glow line */}
      <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, background: 'linear-gradient(90deg, transparent, #CC0000, transparent)' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 80 }}
        >
          <span
            style={{
              fontFamily: 'var(--font-orbitron)',
              fontSize: 10,
              letterSpacing: 5,
              textTransform: 'uppercase',
              color: '#CC0000',
              border: '1px solid rgba(204,0,0,.3)',
              padding: '5px 18px',
              borderRadius: 50,
            }}
          >
            By The Numbers
          </span>
        </motion.div>

        {/* Stats row */}
        <div className="stats-row">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              style={{
                textAlign: 'center',
                padding: '50px 20px',
                position: 'relative',
                borderRight: i < stats.length - 1 ? '1px solid rgba(204,0,0,.2)' : 'none',
                borderBottom: '1px solid rgba(255,255,255,.04)',
              }}
            >
              {/* Subtle glow per cell */}
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center top, rgba(204,0,0,.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
              <AnimatedStat value={s.value} suffix={s.suffix} label={s.label} />
              <span
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-orbitron)',
                  fontSize: 10,
                  letterSpacing: 4,
                  textTransform: 'uppercase',
                  color: '#CC0000',
                  marginTop: 14,
                }}
              >
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
