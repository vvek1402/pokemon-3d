import Nav from './components/Nav';
import HeroCanvas from './components/HeroCanvas';
import Marquee from './components/Marquee';
import Features from './components/Features';
import StickyBall from './components/StickyBall';
import Pokeball3DLoader from './components/Pokeball3DLoader';
import Stats from './components/Stats';
import Legendary from './components/Legendary';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <HeroCanvas />
      <Marquee />
      <Features />
      <StickyBall />
      <Pokeball3DLoader />
      <Stats />
      <Legendary />
      <CTA />
      <Footer />
    </>
  );
}
