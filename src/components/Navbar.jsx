import { useRef } from 'react';
import { navLinks } from '../../constants/index.js';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isMobilePerfDevice } from '../utils/motionConfig';

gsap.registerPlugin(ScrollTrigger);

export const Navbar = () => {
  const navRef = useRef(null);

  useGSAP(() => {
    const mobilePerf = isMobilePerfDevice();
    gsap.fromTo(
      navRef.current,
      {
        backgroundColor: 'rgba(0, 0, 0, 0)',
        backdropFilter: 'blur(0px)',
        WebkitBackdropFilter: 'blur(0px)',
        borderBottom: '1px solid rgba(239, 236, 228, 0)',
      },
      {
        backgroundColor: mobilePerf ? 'rgba(0, 0, 0, 0.82)' : 'rgba(0, 0, 0, 0.35)',
        backdropFilter: mobilePerf ? 'blur(0px)' : 'blur(5px)',
        WebkitBackdropFilter: mobilePerf ? 'blur(0px)' : 'blur(5px)',
        borderBottom: '1px solid rgba(239, 236, 228, 0.06)',
        duration: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          start: 10,
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  return (
    <nav ref={navRef} className="site-navbar">
      <div>
        <a href="#hero" className="flex items-center gap-2">
          <p>AD</p>
        </a>

        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;