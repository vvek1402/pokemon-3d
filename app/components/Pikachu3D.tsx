'use client';
import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const ARTWORK_URL = '/pikachu.png';


// ── helpers ────────────────────────────────────────────────────────────────

function zigzag(from: THREE.Vector3, to: THREE.Vector3, segs: number, spread: number) {
  const pts: THREE.Vector3[] = [from.clone()];
  for (let i = 1; i < segs; i++) {
    const p = from.clone().lerp(to, i / segs);
    p.x += (Math.random() - 0.5) * spread;
    p.y += (Math.random() - 0.5) * spread * 0.5;
    p.z += (Math.random() - 0.5) * spread * 0.15;
    pts.push(p);
  }
  pts.push(to.clone());
  return pts;
}

// ── Pikachu sprite (natural colors) ───────────────────────────────────────

function PikachuSprite() {
  const texture = useTexture(ARTWORK_URL);
  const groupRef = useRef<THREE.Group>(null!);
  const { viewport } = useThree();

  // Scale so Pikachu occupies ~55% of viewport width, capped at 2.8 world units
  const size = Math.min(viewport.width * 0.55, 2.8);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.85) * 0.14;
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.07;
  });

  return (
    <group ref={groupRef} position={[0, 0.3, 1.0]}>
      <mesh>
        <planeGeometry args={[size, size]} />
        <meshBasicMaterial map={texture} transparent alphaTest={0.05} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// ── Expanding energy rings (red) ───────────────────────────────────────────

function Ring({ delay }: { delay: number }) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = ((clock.elapsedTime * 0.55 + delay) % 1);
    ref.current.scale.setScalar(0.2 + t * 4.2);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.55;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[1, 0.016, 6, 80]} />
      <meshBasicMaterial
        color="#CC0000"
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function EnergyRings() {
  return (
    <group position={[0, 0.3, -0.5]}>
      <Ring delay={0} />
      <Ring delay={0.25} />
      <Ring delay={0.5} />
      <Ring delay={0.75} />
    </group>
  );
}

// ── Ground glow ────────────────────────────────────────────────────────────

function GroundGlow() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const bob = Math.sin(clock.elapsedTime * 0.85) * 0.14;
    const s   = 1 - bob * 0.45;
    ref.current.scale.set(s * 1.4, s * 0.55, 1);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.32 - bob * 0.1;
  });

  return (
    <mesh ref={ref} position={[0, -2.1, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[1, 48]} />
      <meshBasicMaterial
        color="#CC0000"
        transparent
        opacity={0.28}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

// ── Lightning bolts (white core + red glow) ────────────────────────────────

function Lightning() {
  const BOLTS = 8;

  const cores = useMemo(() =>
    Array.from({ length: BOLTS }, () => {
      const geo = new THREE.BufferGeometry();
      const mat = new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 1 });
      return new THREE.Line(geo, mat);
    }), []);

  const glows = useMemo(() =>
    Array.from({ length: BOLTS }, () => {
      const geo = new THREE.BufferGeometry();
      const mat = new THREE.LineBasicMaterial({
        color: '#CC0000',
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
      });
      return new THREE.Line(geo, mat);
    }), []);

  const origins = useMemo<THREE.Vector3[]>(() => [
    new THREE.Vector3(-0.60, 0.38, 0.14),
    new THREE.Vector3(-0.55, 0.22, 0.14),
    new THREE.Vector3(-0.58, 0.52, 0.14),
    new THREE.Vector3(-0.50, 0.08, 0.14),
    new THREE.Vector3( 0.60, 0.38, 0.14),
    new THREE.Vector3( 0.55, 0.22, 0.14),
    new THREE.Vector3( 0.58, 0.52, 0.14),
    new THREE.Vector3( 0.50, 0.08, 0.14),
  ], []);

  const tick   = useRef(0);
  const bobRef = useRef(0.3);

  useFrame(({ clock }) => {
    bobRef.current = Math.sin(clock.elapsedTime * 0.85) * 0.14 + 0.3;
    tick.current++;
    if (tick.current % 3 !== 0) return;

    for (let i = 0; i < BOLTS; i++) {
      const coreMat = cores[i].material as THREE.LineBasicMaterial;
      const glowMat = glows[i].material as THREE.LineBasicMaterial;

      if (Math.random() > 0.22) {
        const side   = i < 4 ? -1 : 1;
        const origin = origins[i].clone();
        origin.y    += bobRef.current - 0.3;
        const end    = new THREE.Vector3(
          side * (2.2 + Math.random() * 1.8),
          bobRef.current - 0.5 + Math.random() * 1.2,
          0.05 + Math.random() * 0.5,
        );
        const pts = zigzag(origin, end, 10, 0.22);
        (cores[i].geometry as THREE.BufferGeometry).setFromPoints(pts);
        (glows[i].geometry as THREE.BufferGeometry).setFromPoints(pts);
        const alpha    = 0.8 + Math.random() * 0.2;
        coreMat.opacity = alpha;
        glowMat.opacity = alpha * 0.6;
      } else {
        coreMat.opacity = 0;
        glowMat.opacity = 0;
      }
      coreMat.needsUpdate = true;
      glowMat.needsUpdate = true;
    }
  });

  return (
    <group>
      {cores.map((l, i) => <primitive key={`c${i}`} object={l} />)}
      {glows.map((g, i) => <primitive key={`g${i}`} object={g} />)}
    </group>
  );
}

// ── Flashing red/white electric light ─────────────────────────────────────

function ElectricLight() {
  const ref1 = useRef<THREE.PointLight>(null!);
  const ref2 = useRef<THREE.PointLight>(null!);
  const tick  = useRef(0);

  useFrame(() => {
    tick.current++;
    if (tick.current % 3 === 0) {
      const on = Math.random() > 0.3;
      if (ref1.current) ref1.current.intensity = on ? 5 + Math.random() * 9  : 0.4;
      if (ref2.current) ref2.current.intensity = on ? 2 + Math.random() * 4  : 0.2;
    }
  });

  return (
    <>
      <pointLight ref={ref1} position={[0,  2,  3.5]} color="#ffffff" intensity={4} distance={12} />
      <pointLight ref={ref2} position={[0, -1,  2.5]} color="#CC0000" intensity={2} distance={8}  />
    </>
  );
}

// ── Spark particles (white, additive) ─────────────────────────────────────

function Sparks() {
  const ref   = useRef<THREE.Points>(null!);
  const COUNT = 240;

  const { positions, velocities } = useMemo(() => {
    const positions  = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const side = Math.random() > 0.5 ? -1 : 1;
      const ang  = Math.random() * Math.PI * 2;
      positions[i*3]   = side * (0.48 + Math.random() * 0.22);
      positions[i*3+1] = 0.15 + Math.random() * 0.55;
      positions[i*3+2] = 0.08 + Math.random() * 0.22;
      velocities[i*3]   = Math.cos(ang) * (0.015 + Math.random() * 0.03);
      velocities[i*3+1] = Math.sin(ang) * 0.012 + (Math.random() - 0.4) * 0.018;
      velocities[i*3+2] = Math.random() * 0.014;
    }
    return { positions, velocities };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const pos  = ref.current.geometry.attributes.position.array as Float32Array;
    const bobY = Math.sin(clock.elapsedTime * 0.85) * 0.14 + 0.3;
    for (let i = 0; i < COUNT; i++) {
      pos[i*3]   += velocities[i*3];
      pos[i*3+1] += velocities[i*3+1];
      pos[i*3+2] += velocities[i*3+2];
      const d = Math.sqrt(pos[i*3]**2 + pos[i*3+1]**2 + pos[i*3+2]**2);
      if (d > 3.6) {
        const side = Math.random() > 0.5 ? -1 : 1;
        pos[i*3]   = side * (0.48 + Math.random() * 0.18);
        pos[i*3+1] = bobY  + Math.random() * 0.4 - 0.1;
        pos[i*3+2] = 0.08  + Math.random() * 0.18;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.055}
        transparent opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ── Scene ──────────────────────────────────────────────────────────────────

function Scene() {
  return (
    <>
      <fog attach="fog" args={['#000000', 9, 22]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3,  6,  5]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-3, 0,  3]} intensity={0.5} color="#ff3333" />
      <directionalLight position={[0, -4,  2]} intensity={0.4} color="#CC0000" />
      <ElectricLight />
      <EnergyRings />
      <GroundGlow />
      <Suspense fallback={null}>
        <PikachuSprite />
      </Suspense>
      <Lightning />
      <Sparks />
    </>
  );
}

// ── Section ────────────────────────────────────────────────────────────────

export default function Pikachu3D() {
  return (
    <section
      id="pikachu-section"
      style={{ position: 'relative', height: '100vh', background: '#000', overflow: 'hidden' }}
    >
      {/* Red atmospheric background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: [
          'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(204,0,0,.12) 0%, transparent 62%)',
          'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(180,0,0,.07) 0%, transparent 55%)',
          'radial-gradient(ellipse 100% 45% at 50% 100%, rgba(120,0,0,.1) 0%, transparent 60%)',
        ].join(', '),
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* "PIKA" watermark */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        fontFamily: 'var(--font-orbitron)',
        fontSize: 'clamp(90px,24vw,320px)',
        fontWeight: 900, letterSpacing: 14,
        color: 'rgba(204,0,0,.05)',
        whiteSpace: 'nowrap', pointerEvents: 'none', userSelect: 'none', zIndex: 0,
      }}>PIKA</div>

      {/* Pokédex ghost number */}
      <div style={{
        position: 'absolute', top: '9%', right: '5%',
        fontFamily: 'var(--font-orbitron)', fontWeight: 900,
        fontSize: 'clamp(40px,8vw,110px)',
        color: 'rgba(255,255,255,.04)', letterSpacing: 4,
        userSelect: 'none', zIndex: 0,
      }}>#025</div>

      {/* Red top accent */}
      <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: 1, background: 'linear-gradient(90deg,transparent,#CC0000,transparent)', zIndex: 3 }} />

      {/* R3F canvas */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <Canvas camera={{ position: [0, 0.6, 5.6], fov: 44 }}>
          <Scene />
        </Canvas>
      </div>

      {/* Bottom text */}
      <div style={{
        position: 'absolute', bottom: '7%', left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center', zIndex: 3, pointerEvents: 'none', width: '90%',
      }}>
        <p style={{
          fontFamily: 'var(--font-orbitron)', fontSize: 10,
          letterSpacing: 6, color: '#CC0000', textTransform: 'uppercase', marginBottom: 10,
        }}>
          Electric Type · #025 · Kanto Region
        </p>
        <h2 style={{
          fontFamily: 'var(--font-orbitron)',
          fontSize: 'clamp(28px,7vw,90px)',
          fontWeight: 900, color: '#fff',
          textTransform: 'uppercase', letterSpacing: 4, lineHeight: 1,
          filter: 'drop-shadow(0 0 28px rgba(204,0,0,.6)) drop-shadow(0 0 55px rgba(204,0,0,.25))',
        }}>
          PIKACHU
        </h2>
        <p style={{
          marginTop: 12, fontSize: 'clamp(12px,3vw,16px)',
          color: 'rgba(255,255,255,.38)', fontFamily: 'var(--font-nunito)', letterSpacing: 2,
        }}>
          The world's most iconic Pokémon. Charge up. Strike first.
        </p>
      </div>
    </section>
  );
}
