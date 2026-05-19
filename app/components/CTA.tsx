export default function CTA() {
  return (
    <section id="cta" style={{ background:'#000', padding:'130px 5%', textAlign:'center', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:'80vmin', height:'80vmin', background:'radial-gradient(ellipse,rgba(204,0,0,.14) 0%,transparent 70%)', pointerEvents:'none' }}/>
      <div style={{ maxWidth:760, margin:'0 auto', position:'relative', zIndex:1 }}>
        <svg style={{ width:110, height:110, margin:'0 auto 44px', display:'block', animation:'slow-spin 9s linear infinite' }} viewBox="0 0 110 110">
          <circle cx="55" cy="55" r="53" fill="none" stroke="#333" strokeWidth="2"/>
          <path d="M2 55 Q2 2 55 2 Q108 2 108 55" fill="#CC0000"/>
          <path d="M2 55 Q2 108 55 108 Q108 108 108 55" fill="#e8e8e8"/>
          <line x1="2" y1="55" x2="108" y2="55" stroke="#333" strokeWidth="2.5"/>
          <circle cx="55" cy="55" r="15" fill="#e8e8e8" stroke="#333" strokeWidth="2.5"/>
          <circle cx="55" cy="55" r="7" fill="#ccc"/>
        </svg>

        <h2 style={{ fontFamily:'var(--font-orbitron)', fontSize:'clamp(26px,5vw,54px)', fontWeight:900, textTransform:'uppercase', letterSpacing:2, lineHeight:1.15, marginBottom:22 }}>
          Ready to Become<br/>a{' '}
          <em style={{ fontStyle:'normal', background:'linear-gradient(135deg,#FFD700,#ff8c00)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Pokémon Master?</em>
        </h2>

        <p style={{ fontSize:17, color:'rgba(255,255,255,.5)', maxWidth:480, margin:'0 auto 42px', lineHeight:1.75 }}>Your journey begins with a single step. Choose your first Pokémon and write your legend.</p>

        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
          <a href="#" style={{ background:'linear-gradient(135deg,#CC0000,#ff4444)', color:'#fff', padding:'15px 40px', borderRadius:50, fontFamily:'var(--font-orbitron)', fontSize:13, fontWeight:700, letterSpacing:2, textTransform:'uppercase', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:8 }}>⚡ Start Your Journey</a>
          <a href="#" style={{ background:'transparent', color:'#fff', padding:'15px 40px', borderRadius:50, fontFamily:'var(--font-orbitron)', fontSize:13, fontWeight:700, letterSpacing:2, textTransform:'uppercase', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:8, border:'1px solid rgba(255,255,255,.2)', backdropFilter:'blur(12px)' }}>▷ Watch Trailer</a>
        </div>
      </div>
    </section>
  );
}
