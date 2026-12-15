import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Idea from './components/Idea';
import ScrollThread from './components/ScrollThread';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function App() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 1.25,
        effects: false,
        smoothTouch: 0.15,
      });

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

      document.addEventListener('click', handleAnchorClick);

      return () => {
        document.removeEventListener('click', handleAnchorClick);
        smoother.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <Navbar />
      <div id="smooth-wrapper">
        <main id="smooth-content">
          <ScrollThread />
          <Hero />
          <Capabilities />
          <Idea />
        </main>
      </div>
    </>
  );
}