import type { Metadata, Viewport } from 'next';
import { Orbitron, Nunito } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron', weight: ['400','700','900'] });
const nunito   = Nunito({ subsets: ['latin'], variable: '--font-nunito', weight: ['400','600','800'] });

export const metadata: Metadata = {
  title: 'Pokémon — Choose Your Destiny',
  description: 'A world of wonder awaits.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${nunito.variable}`}>
      <body style={{ fontFamily: 'var(--font-nunito), sans-serif' }}>{children}</body>
    </html>
  );
}
