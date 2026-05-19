export default function Marquee() {
  const text = 'POKÉMON · BATTLE · EXPLORE · CAPTURE · TRAIN · EVOLVE · ';
  const repeated = text.repeat(8);

  return (
    <div style={{ background: '#0a0a0a', overflow: 'hidden', position: 'relative' }}>
      {/* Top red line */}
      <div style={{ height: 1, background: '#CC0000', opacity: 0.7 }} />

      <div style={{ padding: '18px 0', overflow: 'hidden' }}>
        <div className="marquee-track">
          <span
            style={{
              fontFamily: 'var(--font-orbitron)',
              fontSize: 'clamp(11px, 1.1vw, 14px)',
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,.55)',
              whiteSpace: 'nowrap',
              paddingRight: 0,
            }}
          >
            {repeated}
          </span>
          <span
            aria-hidden="true"
            style={{
              fontFamily: 'var(--font-orbitron)',
              fontSize: 'clamp(11px, 1.1vw, 14px)',
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,.55)',
              whiteSpace: 'nowrap',
            }}
          >
            {repeated}
          </span>
        </div>
      </div>

      {/* Bottom red line */}
      <div style={{ height: 1, background: '#CC0000', opacity: 0.7 }} />
    </div>
  );
}
