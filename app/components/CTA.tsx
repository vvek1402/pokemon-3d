'use client';
import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section
      id="cta"
      style={{
        background: '#000',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 5%',
      }}
    >
      {/* Red radial glow behind pokeball */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vmin',
          height: '70vmin',
          background: 'radial-gradient(ellipse, rgba(204,0,0,.28) 0%, rgba(204,0,0,.08) 35%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle top red line */}
      <div style={{ position: 'absolute', top: 0, left: '15%', right: '15%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(204,0,0,.5), transparent)' }} />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: [0.0, 0.0, 0.2, 1.0] }}
        style={{ maxWidth: 760, margin: '0 auto', position: 'relative', zIndex: 1 }}
      >
        {/* Spinning pokeball */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.0, 0.0, 0.2, 1.0] }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: 44 }}
        >
          <svg
            style={{ width: 110, height: 110, animation: 'slow-spin 9s linear infinite' }}
            viewBox="0 0 110 110"
          >
            <circle cx="55" cy="55" r="53" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="2"/>
            <path d="M2 55 Q2 2 55 2 Q108 2 108 55" fill="#CC0000"/>
            <path d="M2 55 Q2 108 55 108 Q108 108 108 55" fill="#f0f0f0"/>
            <line x1="2" y1="55" x2="108" y2="55" stroke="rgba(0,0,0,.3)" strokeWidth="2.5"/>
            <circle cx="55" cy="55" r="15" fill="#f0f0f0" stroke="rgba(0,0,0,.2)" strokeWidth="2.5"/>
            <circle cx="55" cy="55" r="7" fill="#ccc"/>
          </svg>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          style={{
            fontFamily: 'var(--font-orbitron)',
            fontSize: 'clamp(24px, 5vw, 56px)',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: 1,
            lineHeight: 1.1,
            color: '#fff',
            marginBottom: 22,
          }}
        >
          Ready to Become a<br/>
          <em style={{ fontStyle: 'normal', color: '#CC0000' }}>Pokémon Master?</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{
            fontSize: 17,
            color: 'rgba(255,255,255,.45)',
            maxWidth: 460,
            margin: '0 auto 44px',
            lineHeight: 1.8,
            fontFamily: 'var(--font-nunito)',
          }}
        >
          Your journey begins with a single step. Choose your first Pokémon and write your legend.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.65 }}
          style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a
            href="#"
            style={{
              background: 'linear-gradient(135deg, #CC0000, #e00)',
              color: '#fff',
              padding: '16px 44px',
              borderRadius: 50,
              fontFamily: 'var(--font-orbitron)',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: 'uppercase',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 0 40px rgba(204,0,0,.45)',
              transition: 'transform .2s, box-shadow .2s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 0 56px rgba(204,0,0,.65)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px rgba(204,0,0,.45)';
            }}
          >
            Start Your Journey
          </a>
          <a
            href="#"
            style={{
              background: 'transparent',
              color: '#fff',
              padding: '16px 44px',
              borderRadius: 50,
              fontFamily: 'var(--font-orbitron)',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: 'uppercase',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              border: '1px solid rgba(255,255,255,.18)',
              backdropFilter: 'blur(12px)',
              transition: 'border-color .2s, background .2s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,.4)';
              (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,.05)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,.18)';
              (e.currentTarget as HTMLElement).style.background = 'transparent';
            }}
          >
            Watch Trailer
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
