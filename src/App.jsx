import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Idea from './components/Idea';
import Projects from './components/Projects';
import AquaPulse from './components/AquaPulse';
import Zivan from './components/Zivan';
import About from './components/About';
import Contact from './components/Contact';
import ScrollThread from './components/ScrollThread';
import CustomCursor from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 880px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 2.1,
        effects: false,
        smoothTouch: 0,
      });

      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      smoother.scrollTop(0);

      const handleAnchorClick = (event) => {
        const anchor = event.target.closest?.('a[href^="#"]');
        if (!anchor) return;
        const href = anchor.getAttribute('href');
        if (!href || href.length <= 1) return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        smoother.scrollTo(target, true, 'top top');
      };

      const refreshLayout = () => ScrollTrigger.refresh();
      document.addEventListener('click', handleAnchorClick);
      window.addEventListener('load', refreshLayout);
      document.fonts?.ready?.then(refreshLayout);

      return () => {
        document.removeEventListener('click', handleAnchorClick);
        window.removeEventListener('load', refreshLayout);
        smoother.kill();
      };
    });

    mm.add('(max-width: 879px), (pointer: coarse)', () => {
      const handleAnchorClick = (event) => {
        const anchor = event.target.closest?.('a[href^="#"]');
        if (!anchor) return;
        const href = anchor.getAttribute('href');
        if (!href || href.length <= 1) return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };

      document.addEventListener('click', handleAnchorClick);
      return () => {
        document.removeEventListener('click', handleAnchorClick);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <div id="smooth-wrapper">
        <main id="smooth-content" className="relative">
          <ScrollThread />
          <Hero />
          <Capabilities />
          <Idea />
          <Projects />
          <AquaPulse />
          <Zivan />
          <About />
          <Contact />
        </main>
      </div>
    </>
  );
}