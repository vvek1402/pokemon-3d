'use client';
import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function PokeballMesh() {
  const groupRef = useRef<THREE.Group>(null!);
  const scrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => { scrollY.current = window.scrollY; };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.5;
    // Subtle tilt on scroll
    const section = document.getElementById('pokeball-section');
    if (section) {
      const rect = section.getBoundingClientRect();
      const progress = 1 - (rect.bottom / (window.innerHeight + rect.height));
      groupRef.current.rotation.x = progress * 0.6 - 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Top hemisphere — red */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.6, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#CC0000" roughness={0.25} metalness={0.3} />
      </mesh>

      {/* Bottom hemisphere — white */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.6, 64, 64, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.25} metalness={0.1} />
      </mesh>

      {/* Equatorial band — dark */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[1.6, 0.09, 24, 128]} />
        <meshStandardMaterial color="#111111" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Center button outer ring */}
      <mesh position={[0, 0, 1.6]}>
        <circleGeometry args={[0.32, 64]} />
        <meshStandardMaterial color="#222222" roughness={0.3} metalness={0.6} side={THREE.DoubleSide} />
      </mesh>

      {/* Center button white */}
      <mesh position={[0, 0, 1.61]}>
        <circleGeometry args={[0.22, 64]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.2} side={THREE.DoubleSide} />
      </mesh>

      {/* Center button inner grey */}
      <mesh position={[0, 0, 1.62]}>
        <circleGeometry args={[0.12, 64]} />
        <meshStandardMaterial color="#cccccc" roughness={0.3} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function Pokeball3D() {
  return (
    <section
      id="pokeball-section"
      style={{
        position: 'relative',
        height: '100vh',
        background: '#0a0a0a',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* R3F Canvas — behind text */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
          <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#ff3333" />
          <pointLight position={[0, 0, 4]} intensity={0.8} color="#ff3333" />
          <PokeballMesh />
          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Canvas>
      </div>

      {/* Red radial glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '60vw', height: '60vw', background: 'radial-gradient(ellipse at center, rgba(204,0,0,.22) 0%, transparent 65%)', pointerEvents: 'none', zIndex: 2 }} />

      {/* Text overlay */}
      <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', padding: '0 5%', pointerEvents: 'none' }}>
        <p
          style={{
            fontFamily: 'var(--font-orbitron)',
            fontSize: 'clamp(8px, 1vw, 11px)',
            letterSpacing: 6,
            textTransform: 'uppercase',
            color: '#CC0000',
            marginBottom: 24,
          }}
        >
          — Pokémon Universe —
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-orbitron)',
            fontSize: 'clamp(26px, 8vw, 96px)',
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: '#fff',
            filter: 'drop-shadow(0 0 60px rgba(0,0,0,.9))',
            marginBottom: 20,
          }}
        >
          Capture Your<br/>Destiny
        </h2>
        <p
          style={{
            fontSize: 'clamp(13px, 1.5vw, 17px)',
            color: 'rgba(255,255,255,.45)',
            maxWidth: 480,
            margin: '0 auto 40px',
            lineHeight: 1.8,
            fontFamily: 'var(--font-nunito)',
          }}
        >
          Every Pokémon is waiting to be found. Every trainer has a destiny to fulfill. Yours starts here.
        </p>
        <a
          href="#cta"
          style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, #CC0000, #e00)',
            color: '#fff',
            padding: '14px 40px',
            borderRadius: 50,
            fontFamily: 'var(--font-orbitron)',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: 'uppercase',
            textDecoration: 'none',
            boxShadow: '0 0 32px rgba(204,0,0,.45)',
            pointerEvents: 'auto',
          }}
        >
          Start Capturing
        </a>
      </div>
    </section>
  );
}
