'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });

    const mq = window.matchMedia('(max-width: 767px)');
    const onResize = (e: MediaQueryListEvent | MediaQueryList) => setIsMobile(e.matches);
    onResize(mq);
    mq.addEventListener('change', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      mq.removeEventListener('change', onResize);
    };
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 200,
        padding: isMobile ? '16px 20px' : '20px 48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background .4s, border-color .4s, backdrop-filter .4s',
        borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,.08)' : 'transparent'}`,
        background: scrolled ? 'rgba(0,0,0,.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
      }}
    >
      {/* Logo */}
      <a
        href="#"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          fontFamily: 'var(--font-orbitron)',
          fontWeight: 900,
          fontSize: 18,
          letterSpacing: 3,
          color: '#fff',
          textDecoration: 'none',
        }}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="13" stroke="rgba(255,255,255,.25)" strokeWidth="1.2" />
          <path d="M1 14 Q1 1 14 1 Q27 1 27 14" fill="#CC0000" />
          <path d="M1 14 Q1 27 14 27 Q27 27 27 14" fill="#f0f0f0" />
          <line x1="1" y1="14" x2="27" y2="14" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" />
          <circle cx="14" cy="14" r="4.5" fill="#f0f0f0" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" />
          <circle cx="14" cy="14" r="2" fill="#ccc" />
        </svg>
        POKÉMON
      </a>

      {/* Desktop links */}
      {!isMobile && (
        <ul style={{ display: 'flex', gap: 36, listStyle: 'none' }}>
          {['World', 'Pokédex', 'Battle', 'Trainers'].map((l) => (
            <li key={l}>
              <a
                href="#features"
                style={{
                  color: 'rgba(255,255,255,.6)',
                  textDecoration: 'none',
                  fontSize: 12,
                  fontFamily: 'var(--font-orbitron)',
                  fontWeight: 700,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  transition: 'color .2s',
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#fff')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,.6)')}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}

      {/* CTA button */}
      <a
        href="#cta"
        style={{
          background: 'linear-gradient(135deg, #CC0000, #e00)',
          color: '#fff',
          padding: isMobile ? '9px 16px' : '11px 26px',
          borderRadius: 50,
          fontFamily: 'var(--font-orbitron)',
          fontSize: isMobile ? 10 : 12,
          fontWeight: 700,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
          textDecoration: 'none',
          boxShadow: '0 0 24px rgba(204,0,0,.35)',
          transition: 'box-shadow .2s, transform .2s',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 36px rgba(204,0,0,.6)';
          (e.currentTarget as HTMLElement).style.transform = 'scale(1.04)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px rgba(204,0,0,.35)';
          (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
        }}
      >
        {isMobile ? 'Begin' : 'Begin Journey'}
      </a>
    </motion.nav>
  );
}
