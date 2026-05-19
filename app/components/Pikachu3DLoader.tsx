'use client';
import dynamic from 'next/dynamic';

const Pikachu3D = dynamic(() => import('./Pikachu3D'), { ssr: false });

export default function Pikachu3DLoader() {
  return <Pikachu3D />;
}
