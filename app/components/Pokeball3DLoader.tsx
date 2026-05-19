'use client';
import dynamic from 'next/dynamic';

const Pokeball3D = dynamic(() => import('./Pokeball3D'), { ssr: false });

export default function Pokeball3DLoader() {
  return <Pokeball3D />;
}
