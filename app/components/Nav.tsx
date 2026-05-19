'use client';
import { useEffect, useState } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      padding: '20px 48px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      transition: 'background .4s, border-color .4s',
      borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,.07)' : 'transparent'}`,
      background: scrolled ? 'rgba(0,0,0,.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(24px)' : 'none',
    }}>
      <a href="#" style={{ display:'flex', alignItems:'center', gap:10, fontFamily:'var(--font-orbitron)', fontWeight:900, fontSize:18, letterSpacing:3, color:'#fff', textDecoration:'none' }}>
        <svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="none" stroke="#555" strokeWidth="1.2"/><path d="M1 14 Q1 1 14 1 Q27 1 27 14" fill="#CC0000"/><path d="M1 14 Q1 27 14 27 Q27 27 27 14" fill="#eee"/><line x1="1" y1="14" x2="27" y2="14" stroke="#555" strokeWidth="1.5"/><circle cx="14" cy="14" r="4.5" fill="#eee" stroke="#555" strokeWidth="1.5"/></svg>
        POKÉMON
      </a>

      <ul style={{ display:'flex', gap:36, listStyle:'none' }}>
        {['World','Pokédex','Battle','Trainers'].map(l => (
          <li key={l}><a href="#features" style={{ color:'rgba(255,255,255,.65)', textDecoration:'none', fontSize:13, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase' }}>{l}</a></li>
        ))}
      </ul>

      <a href="#cta" style={{ background:'#CC0000', color:'#fff', padding:'11px 26px', borderRadius:50, fontFamily:'var(--font-orbitron)', fontSize:12, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', textDecoration:'none' }}>
        Begin Journey
      </a>
    </nav>
  );
}
