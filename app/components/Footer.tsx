export default function Footer() {
  return (
    <footer style={{ background:'#000', borderTop:'1px solid rgba(255,255,255,.06)', padding:'36px 48px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
      <div style={{ fontFamily:'var(--font-orbitron)', fontSize:15, fontWeight:900, letterSpacing:3, color:'rgba(255,255,255,.25)' }}>POKÉMON</div>
      <div style={{ fontSize:12, color:'rgba(255,255,255,.2)' }}>© 2026 Pokémon. Fan-made concept. All rights reserved.</div>
    </footer>
  );
}
