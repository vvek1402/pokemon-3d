export default function Features() {
  const cards = [
    { ico: '⚔️', cls: 'r', title: 'Epic Battles', body: 'Challenge trainers from across the world in heart-pounding battles. Every move matters, every bond counts.', link: '→ Enter Battle' },
    { ico: '⚡', cls: 'y', title: 'Legendary Encounters', body: 'Track down mythical Pokémon hidden across vast landscapes. Only the most skilled trainers earn their trust.', link: '→ Explore World' },
    { ico: '🌍', cls: 'b', title: 'Vast Open World', body: 'From volcanic mountains to deep ocean trenches, over 900 unique Pokémon await discovery in every biome.', link: '→ View Pokédex' },
  ];

  const stats = [
    { n: '900+', l: 'Pokémon' }, { n: '10', l: 'Regions' },
    { n: '27 yrs', l: 'Legacy' }, { n: '1B+', l: 'Trainers' },
  ];

  const icoBg: Record<string, string> = {
    r: 'rgba(204,0,0,.18)', y: 'rgba(255,215,0,.12)', b: 'rgba(0,229,255,.1)',
  };
  const icoBorder: Record<string, string> = {
    r: 'rgba(204,0,0,.3)', y: 'rgba(255,215,0,.28)', b: 'rgba(0,229,255,.2)',
  };

  return (
    <section id="features" style={{ position:'relative', overflow:'hidden', background:'#000', padding:'130px 5% 100px' }}>
      {/* Decorative pokeball */}
      <svg style={{ position:'absolute', right:-180, top:'50%', transform:'translateY(-50%)', opacity:.03, width:560, pointerEvents:'none' }} viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="98" fill="none" stroke="white" strokeWidth="2"/>
        <path d="M2 100 Q2 2 100 2 Q198 2 198 100" fill="rgba(204,0,0,.6)"/>
        <path d="M2 100 Q2 198 100 198 Q198 198 198 100" fill="rgba(255,255,255,.4)"/>
        <line x1="2" y1="100" x2="198" y2="100" stroke="rgba(255,255,255,.6)" strokeWidth="3"/>
        <circle cx="100" cy="100" r="26" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="3"/>
      </svg>

      <div style={{ maxWidth:1200, margin:'0 auto', position:'relative', zIndex:2 }}>
        <span style={{ display:'inline-block', fontFamily:'var(--font-orbitron)', fontSize:11, letterSpacing:4, textTransform:'uppercase', color:'#FFD700', background:'rgba(255,215,0,.08)', border:'1px solid rgba(255,215,0,.25)', padding:'6px 18px', borderRadius:50, marginBottom:22 }}>⚡ The Pokémon World</span>

        <h2 style={{ fontFamily:'var(--font-orbitron)', fontSize:'clamp(30px,5vw,60px)', fontWeight:900, lineHeight:1.1, letterSpacing:2, textTransform:'uppercase', marginBottom:16 }}>
          A New Era of<br/>
          <em style={{ fontStyle:'normal', background:'linear-gradient(90deg,#FFD700,#ff8c00)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Adventure</em>
        </h2>

        <p style={{ fontSize:17, color:'rgba(255,255,255,.55)', maxWidth:580, lineHeight:1.75, marginBottom:60 }}>Step into a universe where every corner holds a new discovery. Battle, explore, and form bonds that last a lifetime.</p>

        {/* Cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:20, marginBottom:70 }}>
          {cards.map(c => (
            <div key={c.title} style={{ background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.08)', borderRadius:20, padding:34, position:'relative', overflow:'hidden', cursor:'pointer' }}>
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(255,255,255,.04) 0%,transparent 55%)', borderRadius:20, pointerEvents:'none' }}/>
              <div style={{ width:52, height:52, borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', fontSize:26, marginBottom:18, background:icoBg[c.cls], border:`1px solid ${icoBorder[c.cls]}` }}>{c.ico}</div>
              <h3 style={{ fontFamily:'var(--font-orbitron)', fontSize:17, fontWeight:700, letterSpacing:1, marginBottom:10 }}>{c.title}</h3>
              <p style={{ fontSize:14, color:'rgba(255,255,255,.5)', lineHeight:1.75 }}>{c.body}</p>
              <span style={{ display:'inline-block', marginTop:18, fontFamily:'var(--font-orbitron)', fontSize:11, letterSpacing:1.5, color:'#FFD700', opacity:.6 }}>{c.link}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', border:'1px solid rgba(255,255,255,.07)', borderRadius:16, overflow:'hidden', background:'rgba(255,255,255,.025)' }}>
          {stats.map(s => (
            <div key={s.l} style={{ padding:'30px 20px', textAlign:'center' }}>
              <span style={{ display:'block', fontFamily:'var(--font-orbitron)', fontSize:'clamp(26px,4vw,48px)', fontWeight:900, background:'linear-gradient(135deg,#FFD700,#ff8c00)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', marginBottom:6 }}>{s.n}</span>
              <span style={{ fontSize:12, color:'rgba(255,255,255,.35)', letterSpacing:1.5, textTransform:'uppercase', fontWeight:700 }}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
