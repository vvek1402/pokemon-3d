'use client';
import { useEffect, useRef } from 'react';

export default function Legendary() {
  const pokeballRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    let gsap: typeof import('gsap').default;
    let ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;

    import('gsap').then((g) => {
      gsap = g.default;
      return import('gsap/ScrollTrigger');
    }).then((st) => {
      ScrollTrigger = st.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      if (pokeballRef.current) {
        gsap.to(pokeballRef.current, {
          rotation: 120,
          ease: 'none',
          scrollTrigger: {
            trigger: '#legendary-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }
    });

    return () => {
      ScrollTrigger?.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="legendary-section"
      style={{ background: '#0a0a0a', overflow: 'hidden', position: 'relative' }}
    >
      <div className="legendary-inner" style={{ maxWidth: 1400, margin: '0 auto' }}>

        {/* Left: Pokeball SVG outline */}
        <div className="legendary-pokeball-col">
          <svg
            ref={pokeballRef}
            viewBox="0 0 200 200"
            style={{
              width: 'clamp(260px, 38vw, 500px)',
              height: 'clamp(260px, 38vw, 500px)',
              opacity: 0.08,
              flexShrink: 0,
            }}
          >
            <circle cx="100" cy="100" r="98" fill="none" stroke="white" strokeWidth="1.5"/>
            <path d="M2 100 Q2 2 100 2 Q198 2 198 100" fill="none" stroke="white" strokeWidth="1.5"/>
            <path d="M2 100 Q2 198 100 198 Q198 198 198 100" fill="none" stroke="white" strokeWidth="1.5"/>
            <line x1="2" y1="100" x2="198" y2="100" stroke="white" strokeWidth="2"/>
            <circle cx="100" cy="100" r="26" fill="none" stroke="white" strokeWidth="2"/>
            <circle cx="100" cy="100" r="10" fill="none" stroke="white" strokeWidth="1.5"/>
          </svg>
        </div>

        {/* Right: text */}
        <div className="legendary-text-col" style={{ padding: '80px 80px 80px 0' }}>
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-orbitron)',
              fontSize: 10,
              letterSpacing: 5,
              textTransform: 'uppercase',
              color: '#CC0000',
              border: '1px solid rgba(204,0,0,.3)',
              padding: '5px 16px',
              borderRadius: 50,
              marginBottom: 40,
            }}
          >
            Tier: Legendary
          </span>

          <h2
            style={{
              fontFamily: 'var(--font-orbitron)',
              fontSize: 'clamp(32px, 6vw, 88px)',
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: 2,
              textTransform: 'uppercase',
              marginBottom: 0,
            }}
          >
            <span style={{ display: 'block', color: '#fff' }}>LEGENDARY.</span>
            <span style={{ display: 'block', color: '#CC0000' }}>MYTHICAL.</span>
            <span style={{ display: 'block', color: '#fff' }}>UNSTOPPABLE.</span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(13px, 1.4vw, 17px)',
              color: 'rgba(255,255,255,.45)',
              maxWidth: 480,
              lineHeight: 1.85,
              fontFamily: 'var(--font-nunito)',
              marginTop: 36,
              marginBottom: 36,
            }}
          >
            Across every region, legendary Pokémon stand as titans of their world.
            These creatures of myth and power await trainers bold enough to seek them out.
          </p>

          <a
            href="#"
            style={{
              fontFamily: 'var(--font-orbitron)',
              fontSize: 12,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#CC0000',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              borderBottom: '1px solid rgba(204,0,0,.4)',
              paddingBottom: 4,
              transition: 'opacity .2s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = '0.7')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = '1')}
          >
            Explore Legendaries →
          </a>
        </div>

      </div>
    </section>
  );
}
