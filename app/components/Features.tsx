'use client';
import { motion } from 'framer-motion';

const features = [
  {
    num: '01',
    title: 'Epic Battles',
    desc: 'Challenge trainers from across the world in heart-pounding tactical battles. Every move matters. Every bond counts.',
  },
  {
    num: '02',
    title: 'Legendary Encounters',
    desc: 'Track down mythical Pokémon hidden across vast landscapes. Only the most skilled trainers earn their trust.',
  },
  {
    num: '03',
    title: 'Vast Open World',
    desc: 'From volcanic mountains to deep ocean trenches — over 900 unique Pokémon await discovery in every biome.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18 } },
};
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.0, 0.0, 0.2, 1.0] as const } },
};

export default function Features() {
  return (
    <section
      id="features"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#111',
        padding: '140px 5% 120px',
      }}
    >
      {/* Decorative pokeball outline */}
      <svg
        style={{ position: 'absolute', right: -200, top: '50%', transform: 'translateY(-50%)', opacity: .04, width: 560, pointerEvents: 'none' }}
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="98" fill="none" stroke="white" strokeWidth="1.5"/>
        <path d="M2 100 Q2 2 100 2 Q198 2 198 100" fill="none" stroke="white" strokeWidth="1.5"/>
        <path d="M2 100 Q2 198 100 198 Q198 198 198 100" fill="none" stroke="white" strokeWidth="1.5"/>
        <line x1="2" y1="100" x2="198" y2="100" stroke="white" strokeWidth="2"/>
        <circle cx="100" cy="100" r="26" fill="none" stroke="white" strokeWidth="2"/>
      </svg>

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', gap: '8%', alignItems: 'flex-start', flexWrap: 'wrap' }}>

          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ flex: '0 0 clamp(280px, 35%, 400px)' }}
          >
            <span
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-orbitron)',
                fontSize: 10,
                letterSpacing: 4,
                textTransform: 'uppercase',
                color: '#CC0000',
                border: '1px solid rgba(204,0,0,.3)',
                padding: '5px 16px',
                borderRadius: 50,
                marginBottom: 28,
              }}
            >
              The Pokémon World
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-orbitron)',
                fontSize: 'clamp(28px, 4vw, 52px)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: 1,
                textTransform: 'uppercase',
                color: '#fff',
                marginBottom: 24,
              }}
            >
              A New Era of<br/>
              <em style={{ fontStyle: 'normal', color: '#CC0000' }}>Adventure</em>
            </h2>

            <p
              style={{
                fontSize: 16,
                color: 'rgba(255,255,255,.45)',
                lineHeight: 1.8,
                maxWidth: 380,
                fontFamily: 'var(--font-nunito)',
              }}
            >
              Step into a universe where every corner holds a new discovery.
              Battle, explore, and form bonds that last a lifetime.
            </p>
          </motion.div>

          {/* Right column: editorial list */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            style={{ flex: '1 1 400px' }}
          >
            {features.map((f, i) => (
              <motion.div key={f.num} variants={item}>
                <div
                  style={{
                    display: 'flex',
                    gap: 32,
                    alignItems: 'flex-start',
                    padding: '40px 0',
                    borderTop: i === 0 ? '1px solid rgba(255,255,255,.08)' : 'none',
                    borderBottom: '1px solid rgba(255,255,255,.08)',
                  }}
                >
                  {/* Big red number */}
                  <span
                    style={{
                      fontFamily: 'var(--font-orbitron)',
                      fontSize: 'clamp(40px, 5vw, 72px)',
                      fontWeight: 900,
                      color: '#CC0000',
                      lineHeight: 1,
                      opacity: 0.85,
                      flexShrink: 0,
                      minWidth: 72,
                    }}
                  >
                    {f.num}
                  </span>
                  <div style={{ paddingTop: 8 }}>
                    <h3
                      style={{
                        fontFamily: 'var(--font-orbitron)',
                        fontSize: 'clamp(15px, 1.8vw, 20px)',
                        fontWeight: 700,
                        letterSpacing: 1,
                        color: '#fff',
                        textTransform: 'uppercase',
                        marginBottom: 12,
                      }}
                    >
                      {f.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 14,
                        color: 'rgba(255,255,255,.45)',
                        lineHeight: 1.8,
                        fontFamily: 'var(--font-nunito)',
                        maxWidth: 440,
                      }}
                    >
                      {f.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
