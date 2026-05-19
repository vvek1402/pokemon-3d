'use client';
import { useRef, useEffect, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  MotionValue,
} from 'framer-motion';

const STEPS = [
  {
    tag: '01 — Battle',
    title: 'Fight\nFor Glory',
    body: 'Challenge trainers across all regions. Master type matchups and forge an unbreakable bond with your Pokémon.',
    stat: '800+',
    statLabel: 'Unique Moves',
    statSub: 'Across every generation',
  },
  {
    tag: '02 — Explore',
    title: 'Seek The\nLegendary',
    body: 'Track mythical Pokémon hidden in the world\'s most remote corners. Only the bold and patient find them.',
    stat: '59',
    statLabel: 'Legendaries',
    statSub: 'Waiting to be captured',
  },
  {
    tag: '03 — Discover',
    title: 'Every\nBiome Awaits',
    body: 'Blazing volcanoes, frozen tundras, deep ocean trenches — 900+ Pokémon inhabit the world\'s vast biomes.',
    stat: '900+',
    statLabel: 'Pokémon',
    statSub: 'Across 10 unique regions',
  },
];

function PokeballSVG({ rotate, scale }: { rotate: MotionValue<number>; scale: MotionValue<number> }) {
  return (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
      <div className="ball-float" style={{ position: 'relative' }}>
        <motion.div style={{ rotate, scale }}>
          <svg
            viewBox="0 0 200 200"
            style={{
              width: 'clamp(180px, 22vw, 300px)',
              height: 'clamp(180px, 22vw, 300px)',
              filter: 'drop-shadow(0 8px 48px rgba(204,0,0,.35)) drop-shadow(0 0 80px rgba(204,0,0,.15))',
              display: 'block',
            }}
          >
            <defs>
              <radialGradient id="sbTop" cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#ff4444" />
                <stop offset="100%" stopColor="#880000" />
              </radialGradient>
              <radialGradient id="sbBot" cx="62%" cy="68%" r="68%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#c8c8c8" />
              </radialGradient>
              <clipPath id="sbClip">
                <circle cx="100" cy="100" r="93" />
              </clipPath>
            </defs>
            {/* Base circle */}
            <circle cx="100" cy="100" r="93" fill="#0a0a0a" />
            {/* Top red hemisphere */}
            <path d="M7,100 A93,93 0 0,1 193,100" fill="url(#sbTop)" clipPath="url(#sbClip)" />
            {/* Bottom white hemisphere */}
            <path d="M7,100 A93,93 0 0,0 193,100" fill="url(#sbBot)" clipPath="url(#sbClip)" />
            {/* Band */}
            <rect x="7" y="88" width="186" height="24" fill="#111" clipPath="url(#sbClip)" />
            {/* Highlight gloss */}
            <ellipse cx="66" cy="56" rx="22" ry="14" fill="rgba(255,255,255,.2)" clipPath="url(#sbClip)" />
            {/* Center button dark ring */}
            <circle cx="100" cy="100" r="22" fill="#111" />
            {/* Center button white */}
            <circle cx="100" cy="100" r="15" fill="#f0f0f0" />
            {/* Center dot */}
            <circle cx="100" cy="100" r="8" fill="#cccccc" />
            {/* Outer stroke */}
            <circle cx="100" cy="100" r="93" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
          </svg>
        </motion.div>
        {/* Glow shadow below ball */}
        <div className="ball-glow" />
      </div>
    </div>
  );
}

function LeftContent({ step }: { step: typeof STEPS[0] }) {
  return (
    <>
      <p style={{
        fontFamily: 'var(--font-orbitron)',
        fontSize: 10,
        letterSpacing: 5,
        color: '#CC0000',
        textTransform: 'uppercase',
        marginBottom: 20,
      }}>
        {step.tag}
      </p>
      <h3 style={{
        fontFamily: 'var(--font-orbitron)',
        fontSize: 'clamp(30px, 3.5vw, 58px)',
        fontWeight: 900,
        color: '#fff',
        lineHeight: 1.05,
        textTransform: 'uppercase',
        whiteSpace: 'pre-line',
        marginBottom: 24,
        letterSpacing: 1,
      }}>
        {step.title}
      </h3>
      <p style={{
        fontSize: 15,
        color: 'rgba(255,255,255,.42)',
        lineHeight: 1.85,
        fontFamily: 'var(--font-nunito)',
        maxWidth: 340,
      }}>
        {step.body}
      </p>
    </>
  );
}

function RightContent({ step }: { step: typeof STEPS[0] }) {
  return (
    <div style={{
      border: '1px solid rgba(255,255,255,.07)',
      borderRadius: 20,
      background: 'rgba(255,255,255,.025)',
      position: 'relative',
      overflow: 'hidden',
      padding: '40px 36px',
    }}>
      {/* Red top accent bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #CC0000, transparent)' }} />
      <div style={{
        fontFamily: 'var(--font-orbitron)',
        fontSize: 'clamp(48px, 6vw, 80px)',
        fontWeight: 900,
        color: '#fff',
        lineHeight: 1,
        letterSpacing: -2,
        marginBottom: 14,
      }}>
        {step.stat}
      </div>
      <div style={{
        fontFamily: 'var(--font-orbitron)',
        fontSize: 10,
        letterSpacing: 4,
        color: '#CC0000',
        textTransform: 'uppercase',
        marginBottom: 10,
      }}>
        {step.statLabel}
      </div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,.28)', fontFamily: 'var(--font-nunito)' }}>
        {step.statSub}
      </div>
    </div>
  );
}

export default function StickyBall() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    setIsMobile(mq.matches);
    const fn = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 20 });

  useMotionValueEvent(smooth, 'change', (v) => {
    setActiveStep(v < 0.34 ? 0 : v < 0.67 ? 1 : 2);
  });

  // Ball transforms driven by scroll
  const ballRotate = useTransform(smooth, [0, 1], [0, 360]);
  const ballScale  = useTransform(smooth, [0, 0.12, 0.88, 1], [0.82, 1, 1, 0.82]);

  // Per-step fade/slide — all hooks unconditionally at top level
  const op0 = useTransform(smooth, [0,    0.24, 0.33], [1,  1,  0]);
  const y0  = useTransform(smooth, [0,    0.24, 0.33], [0,  0, -28]);
  const op1 = useTransform(smooth, [0.25, 0.33, 0.58, 0.66], [0, 1, 1, 0]);
  const y1  = useTransform(smooth, [0.25, 0.33, 0.58, 0.66], [28, 0, 0, -28]);
  const op2 = useTransform(smooth, [0.58, 0.66, 1.0], [0, 1, 1]);
  const y2  = useTransform(smooth, [0.58, 0.66, 1.0], [28, 0, 0]);

  const anims = [
    { opacity: op0, y: y0 },
    { opacity: op1, y: y1 },
    { opacity: op2, y: y2 },
  ];

  const Dots = () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center' }}>
      {STEPS.map((_, i) => (
        <div
          key={i}
          style={{
            width: i === activeStep ? 22 : 6,
            height: 6,
            borderRadius: 3,
            background: i === activeStep ? '#CC0000' : 'rgba(255,255,255,.18)',
            transition: 'width .35s ease, background .35s ease',
          }}
        />
      ))}
    </div>
  );

  return (
    <div
      ref={containerRef}
      style={{ height: isMobile ? '380vh' : '300vh', position: 'relative', background: '#000' }}
    >
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflow: 'hidden',
        background: '#000',
        display: 'flex',
        alignItems: 'center',
      }}>
        {/* Ambient red glow */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 55% 55% at 50% 50%, rgba(204,0,0,.09) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {isMobile ? (
          /* ── Mobile layout ──────────────────────────────── */
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36, padding: '0 24px' }}>
            <PokeballSVG rotate={ballRotate} scale={ballScale} />
            <Dots />
            <div style={{ position: 'relative', width: '100%', minHeight: 220 }}>
              {STEPS.map((step, i) => (
                <motion.div
                  key={i}
                  style={{
                    position: 'absolute', top: 0, left: 0, right: 0,
                    opacity: anims[i].opacity,
                    y: anims[i].y,
                  }}
                >
                  <LeftContent step={step} />
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          /* ── Desktop layout ─────────────────────────────── */
          <div style={{ width: '100%', display: 'flex', alignItems: 'center' }}>

            {/* LEFT — text content */}
            <div style={{ flex: '0 0 35%', padding: '0 4% 0 7%' }}>
              <div style={{ position: 'relative', minHeight: 280 }}>
                {STEPS.map((step, i) => (
                  <motion.div
                    key={i}
                    style={{
                      position: 'absolute', top: 0, left: 0, right: 0,
                      opacity: anims[i].opacity,
                      y: anims[i].y,
                    }}
                  >
                    <LeftContent step={step} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CENTER — floating pokeball + dots */}
            <div style={{
              flex: '0 0 30%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 36,
              position: 'relative',
            }}>
              {/* Vertical red line left */}
              <div style={{
                position: 'absolute',
                left: 0, top: '20%', bottom: '20%',
                width: 1,
                background: 'linear-gradient(to bottom, transparent, rgba(204,0,0,.4), transparent)',
              }} />
              {/* Vertical red line right */}
              <div style={{
                position: 'absolute',
                right: 0, top: '20%', bottom: '20%',
                width: 1,
                background: 'linear-gradient(to bottom, transparent, rgba(204,0,0,.4), transparent)',
              }} />

              <PokeballSVG rotate={ballRotate} scale={ballScale} />
              <Dots />
            </div>

            {/* RIGHT — stat card */}
            <div style={{ flex: '0 0 35%', padding: '0 7% 0 4%' }}>
              <div style={{ position: 'relative', minHeight: 220 }}>
                {STEPS.map((step, i) => (
                  <motion.div
                    key={i}
                    style={{
                      position: 'absolute', top: 0, left: 0, right: 0,
                      opacity: anims[i].opacity,
                      y: anims[i].y,
                    }}
                  >
                    <RightContent step={step} />
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
