'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const N = 40;

export default function HeroCanvas() {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const heroCopy   = useRef<HTMLDivElement>(null);
  const scrollCue  = useRef<HTMLDivElement>(null);
  const imgs       = useRef<HTMLImageElement[]>(Array(N).fill(null));
  const loaded     = useRef(0);
  const lastIdx    = useRef(-1);
  const prevP      = useRef(-1);
  const lfRef      = useRef<HTMLDivElement>(null);
  const loaderRef  = useRef<HTMLDivElement>(null);

  function clamp01(v: number) { return Math.max(0, Math.min(1, v)); }
  function remap(v: number, lo: number, hi: number) { return clamp01((v - lo) / (hi - lo)); }
  function easeOut3(t: number) { return 1 - Math.pow(1 - t, 3); }

  function forceFrame(i: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const img = imgs.current[i];
    if (!img?.complete || !img.naturalWidth) return;
    const ctx = canvas.getContext('2d', { alpha: true })!;
    const W = canvas.width, H = canvas.height;
    const ia = img.naturalWidth / img.naturalHeight;
    const ca = W / H;
    let dw, dh, dx, dy;
    if (ia > ca) { dh = H; dw = H * ia; dx = (W - dw) / 2; dy = 0; }
    else         { dw = W; dh = W / ia; dx = 0; dy = (H - dh) / 2; }
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function drawFrame(fi: number) {
    const i = Math.round(Math.max(0, Math.min(N - 1, fi)));
    if (i === lastIdx.current) return;
    lastIdx.current = i;
    forceFrame(i);
  }

  function tick(p: number) {
    if (Math.abs(p - prevP.current) < 0.0005) return;
    prevP.current = p;
    drawFrame(Math.round(p * (N - 1)));
    if (scrollCue.current) scrollCue.current.style.opacity = String(clamp01(1 - remap(p, 0, .03) * 34));
    if (heroCopy.current) {
      heroCopy.current.style.opacity = String(1 - easeOut3(remap(p, .06, .20)));
      heroCopy.current.style.transform = `translateX(-50%) translateY(${-p * 60}px)`;
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current!;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = Math.round(window.innerWidth  * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width  = window.innerWidth  + 'px';
      canvas.style.height = window.innerHeight + 'px';
      if (lastIdx.current >= 0) forceFrame(lastIdx.current);
    }
    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < N; i++) {
      const img = new Image();
      const num = String(i + 1).padStart(3, '0');
      img.src = `/frames/ezgif-frame-${num}.png`;
      const idx = i;
      img.onload = img.onerror = () => {
        if (img.complete && img.naturalWidth) imgs.current[idx] = img;
        loaded.current++;
        if (lfRef.current) lfRef.current.style.width = (loaded.current / N * 100) + '%';
        if (idx === 0 && img.naturalWidth) forceFrame(0);
        if (loaded.current === N) ready();
      };
    }

    function ready() {
      // Reset prevP so tick() always re-evaluates after load, then sync to
      // the actual scroll position instead of blindly showing frame 0.
      prevP.current = -1;
      onScroll();
      setTimeout(() => {
        if (loaderRef.current) {
          loaderRef.current.style.opacity = '0';
          loaderRef.current.style.visibility = 'hidden';
        }
        const tag = document.querySelector('.hero-tag') as HTMLElement;
        const h1  = document.querySelector('.hero-h1')  as HTMLElement;
        const sub = document.querySelector('.hero-sub') as HTMLElement;
        if (tag) { tag.style.transition = 'opacity 1s .3s, transform 1s .3s'; tag.style.opacity = '1'; tag.style.transform = 'translateY(0)'; }
        if (h1)  { h1.style.transition  = 'opacity 1s .55s, transform 1s .55s'; h1.style.opacity = '1'; h1.style.transform = 'translateY(0)'; }
        if (sub) { sub.style.transition = 'opacity 1s .8s, transform 1s .8s'; sub.style.opacity = '1'; sub.style.transform = 'translateY(0)'; }
      }, 400);
    }

    const sec = document.getElementById('scroll-section')!;
    let raf = false;
    function onScroll() {
      if (raf) return;
      raf = true;
      requestAnimationFrame(() => {
        const top    = sec.getBoundingClientRect().top + window.scrollY;
        const height = sec.offsetHeight - window.innerHeight;
        tick(clamp01((window.scrollY - top) / height));
        raf = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    tick(0);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      {/* Loader */}
      <div
        ref={loaderRef}
        style={{
          position: 'fixed', inset: 0,
          background: '#000',
          zIndex: 9999,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          transition: 'opacity .8s, visibility .8s',
        }}
      >
        <svg style={{ width: 80, height: 80, animation: 'spin 1s linear infinite' }} viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="37" fill="none" stroke="#222" strokeWidth="2"/>
          <path d="M3 40 Q3 3 40 3 Q77 3 77 40" fill="#CC0000"/>
          <path d="M3 40 Q3 77 40 77 Q77 77 77 40" fill="#e8e8e8"/>
          <line x1="3" y1="40" x2="77" y2="40" stroke="#222" strokeWidth="2.5"/>
          <circle cx="40" cy="40" r="10" fill="#e8e8e8" stroke="#222" strokeWidth="2.5"/>
          <circle cx="40" cy="40" r="5" fill="#ccc"/>
        </svg>
        <div style={{ width: 220, height: 3, background: 'rgba(255,255,255,.12)', borderRadius: 2, marginTop: 28, overflow: 'hidden' }}>
          <div ref={lfRef} style={{ height: '100%', background: 'linear-gradient(90deg,#CC0000,#ff3333)', width: '0%', transition: 'width .1s' }}/>
        </div>
        <p style={{ marginTop: 14, fontFamily: 'var(--font-orbitron)', fontSize: 11, letterSpacing: 4, color: 'rgba(255,255,255,.4)', textTransform: 'uppercase' }}>Loading World</p>
      </div>

      {/* Hero scroll section */}
      <div id="scroll-section" style={{ height: '1000vh', position: 'relative' }}>
        <div id="pin-hero" style={{ position: 'sticky', top: 0, height: '100vh', width: '100%', overflow: 'hidden', background: '#000' }}>

          {/* Background breathe */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 50% 40%, rgba(20,20,20,.9) 0%, transparent 70%), #000', animation: 'bg-breathe 8s ease-in-out infinite alternate' }}/>

          {/* Red glow behind canvas center */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '70vw', height: '70vh', background: 'radial-gradient(ellipse at center, rgba(204,0,0,.18) 0%, rgba(204,0,0,.06) 40%, transparent 70%)', pointerEvents: 'none', zIndex: 1 }}/>

          {/* Stars */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: .5, backgroundImage: 'radial-gradient(1px 1px at 12% 8%, rgba(255,255,255,.7) 0%, transparent 100%), radial-gradient(1px 1px at 28% 15%, rgba(255,255,255,.5) 0%, transparent 100%), radial-gradient(1px 1px at 44% 5%, rgba(255,255,255,.6) 0%, transparent 100%), radial-gradient(1px 1px at 60% 12%, rgba(255,255,255,.4) 0%, transparent 100%), radial-gradient(1px 1px at 75% 6%, rgba(255,255,255,.7) 0%, transparent 100%), radial-gradient(2px 2px at 33% 22%, rgba(255,255,255,.8) 0%, transparent 100%), radial-gradient(2px 2px at 67% 28%, rgba(255,255,255,.7) 0%, transparent 100%), radial-gradient(1px 1px at 88% 18%, rgba(255,255,255,.5) 0%, transparent 100%), radial-gradient(1px 1px at 5% 25%, rgba(255,255,255,.4) 0%, transparent 100%), radial-gradient(1px 1px at 92% 35%, rgba(255,255,255,.6) 0%, transparent 100%)' }}/>

          {/* POKÉMON watermark */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontFamily: 'var(--font-orbitron)', fontSize: 'clamp(80px, 20vw, 280px)', fontWeight: 900, letterSpacing: 8, color: 'rgba(255,255,255,.03)', textTransform: 'uppercase', whiteSpace: 'nowrap', pointerEvents: 'none', zIndex: 1, userSelect: 'none' }}>
            POKÉMON
          </div>

          {/* Ground fade */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%', background: 'linear-gradient(to top, rgba(0,0,0,.8) 0%, rgba(0,0,0,.3) 40%, transparent 100%)', pointerEvents: 'none', zIndex: 2 }}/>

          {/* Canvas */}
          <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', willChange: 'transform', zIndex: 2 }}/>

          {/* Hero copy */}
          <div
            ref={heroCopy}
            style={{
              position: 'absolute', bottom: '9%', left: '50%',
              transform: 'translateX(-50%)',
              textAlign: 'center', zIndex: 10, pointerEvents: 'none', width: '90%',
            }}
          >
            <span
              className="hero-tag"
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-orbitron)',
                fontSize: 11,
                letterSpacing: 6,
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,.45)',
                opacity: 0,
                transform: 'translateY(18px)',
                marginBottom: 14,
                border: '1px solid rgba(255,255,255,.12)',
                padding: '5px 18px',
                borderRadius: 50,
              }}
            >
              The Adventure Begins
            </span>
            <span
              className="hero-h1"
              style={{
                display: 'block',
                fontFamily: 'var(--font-orbitron)',
                fontSize: 'clamp(38px,8vw,96px)',
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: '#fff',
                filter: 'drop-shadow(0 0 60px rgba(204,0,0,.5))',
                opacity: 0,
                transform: 'translateY(28px)',
                marginTop: 14,
              }}
            >
              Choose Your<br/>Destiny
            </span>
            <span
              className="hero-sub"
              style={{
                display: 'block',
                fontSize: 'clamp(13px,1.8vw,18px)',
                color: 'rgba(255,255,255,.5)',
                letterSpacing: 3,
                marginTop: 16,
                opacity: 0,
                transform: 'translateY(18px)',
                fontFamily: 'var(--font-nunito)',
              }}
            >
              A World of Wonder Awaits
            </span>
          </div>

          {/* Scroll cue */}
          <div
            ref={scrollCue}
            style={{
              position: 'absolute', bottom: '3.5%', left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              zIndex: 10, pointerEvents: 'none', transition: 'opacity .4s',
            }}
          >
            <div style={{ width: 22, height: 34, border: '2px solid rgba(255,255,255,.28)', borderRadius: 11, position: 'relative' }}>
              <div style={{ position: 'absolute', top: 5, left: '50%', transform: 'translateX(-50%)', width: 3, height: 8, background: 'rgba(255,255,255,.6)', borderRadius: 2, animation: 'mouse-scroll 1.6s ease-in-out infinite' }}/>
            </div>
            <span style={{ fontFamily: 'var(--font-orbitron)', fontSize: 10, letterSpacing: 3, color: 'rgba(255,255,255,.4)', textTransform: 'uppercase' }}>Scroll to Begin</span>
          </div>

        </div>
      </div>
    </>
  );
}
