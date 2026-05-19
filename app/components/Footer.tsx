'use client';

const links = [
  { label: 'World', href: '#' },
  { label: 'Pokédex', href: '#' },
  { label: 'Battle', href: '#' },
  { label: 'Trainers', href: '#' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,.07)' }}>
      <div className="footer-root">
        <div className="footer-inner">

          {/* Left: Logo + tagline */}
          <div>
            <a
              href="#"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: 'var(--font-orbitron)',
                fontWeight: 900,
                fontSize: 16,
                letterSpacing: 3,
                color: '#fff',
                textDecoration: 'none',
                marginBottom: 16,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="13" stroke="rgba(255,255,255,.2)" strokeWidth="1.2" />
                <path d="M1 14 Q1 1 14 1 Q27 1 27 14" fill="#CC0000" />
                <path d="M1 14 Q1 27 14 27 Q27 27 27 14" fill="#f0f0f0" />
                <line x1="1" y1="14" x2="27" y2="14" stroke="rgba(255,255,255,.2)" strokeWidth="1.5" />
                <circle cx="14" cy="14" r="4.5" fill="#f0f0f0" stroke="rgba(255,255,255,.2)" strokeWidth="1.5" />
                <circle cx="14" cy="14" r="2" fill="#ccc" />
              </svg>
              POKÉMON
            </a>
            <p
              style={{
                fontSize: 14,
                color: 'rgba(255,255,255,.3)',
                fontFamily: 'var(--font-nunito)',
                lineHeight: 1.7,
                maxWidth: 240,
              }}
            >
              A world of wonder awaits.
            </p>
          </div>

          {/* Right: Links grid */}
          <div className="footer-links">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  fontFamily: 'var(--font-orbitron)',
                  fontSize: 11,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,.4)',
                  textDecoration: 'none',
                  transition: 'color .2s',
                  display: 'block',
                  padding: '6px 0',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#fff')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,.4)')}
              >
                {l.label}
              </a>
            ))}
          </div>

        </div>

        {/* Bottom row */}
        <div
          style={{
            marginTop: 48,
            paddingTop: 24,
            borderTop: '1px solid rgba(255,255,255,.06)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,.2)', fontFamily: 'var(--font-nunito)' }}>
            © 2026 Pokémon. All rights reserved.
          </span>
          <span
            style={{
              fontSize: 11,
              color: 'rgba(255,255,255,.18)',
              fontFamily: 'var(--font-orbitron)',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}
          >
            Fan-made concept
          </span>
        </div>
      </div>
    </footer>
  );
}
