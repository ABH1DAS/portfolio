import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

const VALID_VARIANTS = new Set(['default', 'fill', 'go', 'talk', 'view']);

function resolveCursorVariant(target) {
  if (!(target instanceof Element)) return 'default';

  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return 'text';
  }

  const explicit = target.closest('[data-cursor]');
  if (explicit) {
    const val = explicit.getAttribute('data-cursor');
    if (val && VALID_VARIANTS.has(val)) return val;
  }

  if (target.closest('a[href], button:not(:disabled), [role="button"]')) {
    return 'go';
  }

  return 'default';
}

export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const scaleWrapRef = useRef(null);
  const ringRef = useRef(null);
  const badgeRefs = useRef({ go: null, talk: null, view: null });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: no-preference)');

    let cleanupActive = null;

    const teardown = () => {
      cleanupActive?.();
      cleanupActive = null;
      document.documentElement.classList.remove('has-custom-cursor');
    };

    const setup = () => {
      teardown();
      if (!pointerQuery.matches || !motionQuery.matches) return;

      const rootEl = cursorRef.current;
      const scaleWrapEl = scaleWrapRef.current;
      const ringEl = ringRef.current;
      if (!rootEl || !scaleWrapEl || !ringEl) return;

      document.documentElement.classList.add('has-custom-cursor');

      gsap.set(rootEl, { xPercent: -50, yPercent: -50, opacity: 0 });
      gsap.set(scaleWrapEl, { scale: 1 });
      gsap.set(ringEl, { scale: 1, opacity: 1 });
      Object.values(badgeRefs.current).forEach((el) => {
        if (el) gsap.set(el, { scale: 0.45, opacity: 0 });
      });

      const quickX = gsap.quickTo(rootEl, 'x', { duration: 0.14, ease: 'power3.out' });
      const quickY = gsap.quickTo(rootEl, 'y', { duration: 0.14, ease: 'power3.out' });

      let visible = false;
      let activeVariant = 'default';
      let lastX = -100;
      let lastY = -100;
      let scrollRaf = 0;

      const applyVariant = (nextVariant) => {
        if (nextVariant === activeVariant) return;
        activeVariant = nextVariant;

        if (nextVariant === 'text') {
          gsap.to(rootEl, { opacity: 0, duration: 0.15, ease: 'power2.out', overwrite: 'auto' });
          return;
        }

        if (visible) {
          gsap.to(rootEl, { opacity: 1, duration: 0.18, ease: 'power2.out', overwrite: 'auto' });
        }

        const isDefaultOrFill = nextVariant === 'default' || nextVariant === 'fill';
        gsap.to(ringEl, {
          scale: nextVariant === 'fill' ? 1.15 : isDefaultOrFill ? 1 : 0.55,
          opacity: isDefaultOrFill ? 1 : 0,
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });

        const ringCircle = ringEl.querySelector('circle');
        if (ringCircle) {
          gsap.to(ringCircle, {
            fillOpacity: nextVariant === 'fill' ? 1 : 0,
            duration: 0.2,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }

        ['go', 'talk', 'view'].forEach((key) => {
          const badgeEl = badgeRefs.current[key];
          if (!badgeEl) return;
          const isMatch = nextVariant === key;
          gsap.to(badgeEl, {
            scale: isMatch ? 1 : 0.45,
            opacity: isMatch ? 1 : 0,
            duration: isMatch ? 0.24 : 0.16,
            ease: isMatch ? 'back.out(1.7)' : 'power2.out',
            overwrite: 'auto',
          });
        });
      };

      const handlePointerMove = (event) => {
        if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
          return;
        }
        lastX = event.clientX;
        lastY = event.clientY;

        if (!visible) {
          visible = true;
          gsap.set(rootEl, { x: lastX, y: lastY });
          if (activeVariant !== 'text') {
            gsap.to(rootEl, { opacity: 1, duration: 0.18, ease: 'power2.out' });
          }
        } else {
          quickX(lastX);
          quickY(lastY);
        }

        applyVariant(resolveCursorVariant(event.target));
      };

      const handlePointerOver = (event) => {
        if (!visible) return;
        applyVariant(resolveCursorVariant(event.target));
      };

      const handlePointerDown = () => {
        if (!visible || activeVariant === 'text') return;
        gsap.to(scaleWrapEl, { scale: 0.88, duration: 0.1, ease: 'power2.out', overwrite: 'auto' });
      };

      const handlePointerUp = () => {
        if (!visible) return;
        gsap.to(scaleWrapEl, { scale: 1, duration: 0.2, ease: 'back.out(2)', overwrite: 'auto' });
      };

      const handleHide = () => {
        visible = false;
        gsap.to(rootEl, { opacity: 0, duration: 0.18, ease: 'power2.out', overwrite: 'auto' });
      };

      const handleScroll = () => {
        if (!visible || scrollRaf) return;
        scrollRaf = window.requestAnimationFrame(() => {
          scrollRaf = 0;
          const underCursor = document.elementFromPoint(lastX, lastY);
          applyVariant(resolveCursorVariant(underCursor));
        });
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerover', handlePointerOver, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      window.addEventListener('pointerup', handlePointerUp, { passive: true });
      document.addEventListener('mouseleave', handleHide);
      window.addEventListener('blur', handleHide);
      window.addEventListener('scroll', handleScroll, { passive: true });

      cleanupActive = () => {
        if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerover', handlePointerOver);
        window.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('pointerup', handlePointerUp);
        document.removeEventListener('mouseleave', handleHide);
        window.removeEventListener('blur', handleHide);
        window.removeEventListener('scroll', handleScroll);
        gsap.killTweensOf([
          rootEl,
          scaleWrapEl,
          ringEl,
          ...Object.values(badgeRefs.current).filter(Boolean),
        ]);
      };
    };

    setup();
    pointerQuery.addEventListener('change', setup);
    motionQuery.addEventListener('change', setup);

    return () => {
      pointerQuery.removeEventListener('change', setup);
      motionQuery.removeEventListener('change', setup);
      teardown();
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={cursorRef}
      data-custom-cursor
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] size-[68px] opacity-0 will-change-transform select-none"
    >
      <div ref={scaleWrapRef} className="relative size-full">
        {/* Default hollow circle cursor / solid red fill over skills */}
        <svg
          ref={ringRef}
          viewBox="0 0 68 68"
          fill="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          <circle cx="34" cy="34" r="13.5" stroke="#FF1D22" strokeWidth="2" fill="#FF1D22" fillOpacity="0" />
        </svg>

        {/* GO cursor state */}
        <svg
          ref={(el) => {
            badgeRefs.current.go = el;
          }}
          viewBox="0 0 68 68"
          fill="none"
          className="absolute inset-0 size-full opacity-0"
        >
          <circle cx="34" cy="34" r="33" fill="#FF1D22" />
          <g transform="translate(-128.206 -45)">
            <path
              d="M160.762 77.5C160.702 77.2292 160.6 76.9674 160.457 76.7148C160.314 76.4596 160.13 76.2305 159.906 76.0273C159.685 75.8216 159.424 75.6589 159.125 75.5391C158.828 75.4193 158.495 75.3594 158.125 75.3594C157.56 75.3594 157.059 75.5078 156.621 75.8047C156.186 76.099 155.845 76.5195 155.598 77.0664C155.353 77.6107 155.23 78.2552 155.23 79C155.23 79.737 155.353 80.3789 155.598 80.9258C155.842 81.4727 156.185 81.8958 156.625 82.1953C157.068 82.4922 157.582 82.6406 158.168 82.6406C158.691 82.6406 159.155 82.5195 159.559 82.2773C159.965 82.0352 160.281 81.6888 160.508 81.2383C160.734 80.7878 160.845 80.2487 160.84 79.6211L161.012 79.7031H158.293V79.25H161.316V79.7031C161.316 80.4089 161.181 81.0169 160.91 81.5273C160.642 82.0352 160.27 82.4258 159.793 82.6992C159.319 82.9727 158.777 83.1094 158.168 83.1094C157.48 83.1094 156.88 82.9388 156.367 82.5977C155.854 82.2565 155.456 81.7786 155.172 81.1641C154.891 80.5469 154.75 79.8255 154.75 79C154.75 78.3802 154.831 77.8177 154.992 77.3125C155.154 76.8073 155.384 76.375 155.684 76.0156C155.983 75.6536 156.34 75.3763 156.754 75.1836C157.168 74.9883 157.625 74.8906 158.125 74.8906C158.578 74.8906 158.986 74.9661 159.348 75.1172C159.71 75.2656 160.022 75.4661 160.285 75.7188C160.551 75.9687 160.766 76.2487 160.93 76.5586C161.094 76.8659 161.204 77.1797 161.262 77.5H160.762ZM169.662 79C169.662 79.8255 169.519 80.5469 169.232 81.1641C168.946 81.7786 168.548 82.2565 168.037 82.5977C167.529 82.9388 166.943 83.1094 166.279 83.1094C165.613 83.1094 165.024 82.9388 164.514 82.5977C164.006 82.2539 163.609 81.7747 163.322 81.1602C163.036 80.543 162.893 79.8229 162.893 79C162.893 78.1745 163.036 77.4544 163.322 76.8398C163.611 76.2253 164.01 75.7474 164.518 75.4062C165.025 75.0625 165.613 74.8906 166.279 74.8906C166.943 74.8906 167.529 75.0612 168.037 75.4023C168.548 75.7435 168.946 76.2227 169.232 76.8398C169.519 77.4544 169.662 78.1745 169.662 79ZM169.186 79C169.186 78.2578 169.061 77.6146 168.811 77.0703C168.563 76.526 168.221 76.1055 167.783 75.8086C167.346 75.5091 166.844 75.3594 166.279 75.3594C165.714 75.3594 165.213 75.5078 164.775 75.8047C164.338 76.099 163.994 76.5195 163.744 77.0664C163.497 77.6107 163.373 78.2552 163.373 79C163.373 79.737 163.495 80.3789 163.74 80.9258C163.988 81.4701 164.33 81.8919 164.768 82.1914C165.205 82.4909 165.709 82.6406 166.279 82.6406C166.844 82.6406 167.346 82.4922 167.783 82.1953C168.221 81.8958 168.563 81.474 168.811 80.9297C169.061 80.3854 169.186 79.7422 169.186 79Z"
              fill="black"
            />
          </g>
        </svg>

        {/* TALK cursor state */}
        <svg
          ref={(el) => {
            badgeRefs.current.talk = el;
          }}
          viewBox="0 0 68 68"
          fill="none"
          className="absolute inset-0 size-full opacity-0"
        >
          <circle cx="34" cy="34" r="33" fill="#FF1D22" />
          <g transform="translate(-128.956 -121.364)">
            <path
              d="M151.568 152.139V151.727H156.664V152.139H154.338V159H153.894V152.139H151.568ZM157.151 159H156.683L159.307 151.727H159.818L162.443 159H161.974L159.58 152.299H159.545L157.151 159ZM157.816 156.262H161.31V156.674H157.816V156.262ZM163.799 159V151.727H164.243V158.588H167.794V159H163.799ZM169.424 159V151.727H169.868V155.95H169.918L173.753 151.727H174.343L171.186 155.168L174.314 159H173.76L170.901 155.488L169.868 156.631V159H169.424Z"
              fill="black"
            />
          </g>
        </svg>

        {/* VIEW cursor state */}
        <svg
          ref={(el) => {
            badgeRefs.current.view = el;
          }}
          viewBox="0 0 68 68"
          fill="none"
          className="absolute inset-0 size-full opacity-0"
        >
          <circle cx="34" cy="34" r="33" fill="#FF1D22" />
          <g transform="translate(-213.978 -46.364)">
            <path
              d="M236.771 76.7273L239.157 83.4283H239.207L241.593 76.7273H242.062L239.438 84H238.926L236.302 76.7273H236.771ZM243.862 76.7273V84H243.418V76.7273H243.862ZM245.967 84V76.7273H250.015V77.1392H246.411V80.1541H249.799V80.5661H246.411V83.5881H250.101V84H245.967ZM253.063 84L251.064 76.7273H251.526L253.301 83.3146H253.344L255.091 76.7273H255.631L257.378 83.3146H257.42L259.196 76.7273H259.654L257.655 84H257.143L255.379 77.4553H255.339L253.575 84H253.063Z"
              fill="black"
            />
          </g>
        </svg>
      </div>
    </div>,
    document.body
  );
};

export default CustomCursor;
