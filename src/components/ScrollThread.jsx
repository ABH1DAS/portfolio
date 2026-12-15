import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.clearScrollMemory('manual');

const buildResponsivePath = ({
  x0,
  y0,
  xLeft,
  xRight,
  h1Top,
  yCross,
  yBottom,
  gap,
  scale,
  cueBounds,
  isDesktop,
}) => {
  if (!isDesktop) {
    const r = Math.min(24, Math.max(10, gap * 0.4), (xRight - xLeft) * 0.22);
    const k = 0.4477;
    const dropEndY = Math.max(y0 + 36, yCross - r);

    // If the scroll cue sits on the bottom-right (tablet), curve left around it before sweeping right
    const cueOnRight = cueBounds && cueBounds.left > xLeft + 80 && cueBounds.right > xRight - 140;
    if (cueOnRight && y0 < cueBounds.bottom) {
      const bendX = Math.max(xLeft + 48, Math.min(x0, cueBounds.left - 24));
      const bendY = Math.min(dropEndY - 24, Math.max(y0 + 48, cueBounds.bottom + 20));
      const dropStartY = Math.min(dropEndY, Math.max(bendY + 20, h1Top));
      const cp1Y = y0 + (bendY - y0) * 0.45;
      const cp2Y = Math.min(cueBounds.top - 14, y0 + (bendY - y0) * 0.65);
      const dy2 = Math.max(20, dropStartY - bendY);

      return [
        `M ${x0} ${y0}`,
        `C ${x0} ${cp1Y}, ${bendX} ${cp2Y}, ${bendX} ${bendY}`,
        `C ${bendX} ${bendY + dy2 * 0.4}, ${xRight} ${bendY + dy2 * 0.45}, ${xRight} ${dropStartY}`,
        `L ${xRight} ${dropEndY}`,
        `C ${xRight} ${yCross - r * k}, ${xRight - r * k} ${yCross}, ${xRight - r} ${yCross}`,
        `L ${xLeft + r} ${yCross}`,
        `C ${xLeft + r * k} ${yCross}, ${xLeft} ${yCross + r * k}, ${xLeft} ${yCross + r}`,
        `L ${xLeft} ${Math.max(yCross + r + 16, yBottom)}`,
      ].join(' ');
    }

    // Mobile (scroll cue on left): detour along the right margin past the heading
    const dropStartY = Math.min(dropEndY, Math.max(y0 + 28, h1Top));
    const dyCurve = Math.max(24, dropStartY - y0);

    return [
      `M ${x0} ${y0}`,
      `C ${x0} ${y0 + dyCurve * 0.5}, ${xRight} ${y0 + dyCurve * 0.4}, ${xRight} ${dropStartY}`,
      `L ${xRight} ${dropEndY}`,
      `C ${xRight} ${yCross - r * k}, ${xRight - r * k} ${yCross}, ${xRight - r} ${yCross}`,
      `L ${xLeft + r} ${yCross}`,
      `C ${xLeft + r * k} ${yCross}, ${xLeft} ${yCross + r * k}, ${xLeft} ${yCross + r}`,
      `L ${xLeft} ${Math.max(yCross + r + 16, yBottom)}`,
    ].join(' ');
  }

  // Exact Figma proportions (at 1440x900: x0=903, xRight=1263, xLeft=121, yCross=581.68, yBottom=1240.68)
  const spanY = Math.max(80, yCross - y0);
  const spanX = Math.max(120, xRight - x0);
  const sx = spanX / 360;
  const sy = spanY / 581.5;
  const r = Math.min(60 * scale, spanY * 0.22, (xRight - xLeft) * 0.2);
  const rk = r / 60;

  const maxCueX = cueBounds ? cueBounds.left - 24 : Infinity;
  const minCueY = cueBounds ? cueBounds.bottom + 20 : 0;

  const bendX = Math.max(xLeft + 60, Math.min(x0 + 63 * sx, maxCueX));
  const bendY = Math.min(yCross - r - 28, Math.max(y0 + 127.5 * sy, minCueY));

  const cp1X = x0 > maxCueX ? x0 : Math.min(x0 + 4.667 * sx, bendX);
  const cp2X = x0 > maxCueX ? bendX : Math.min(x0 + 23.8 * sx, bendX);
  const cp1Y = y0 + (bendY - y0) * 0.28;
  const cp2Y =
    cueBounds && x0 > maxCueX
      ? Math.min(cueBounds.top - 14, y0 + (bendY - y0) * 0.65)
      : y0 + (bendY - y0) * 0.69;

  const dropStartY = Math.min(yCross - r, Math.max(bendY + 36, y0 + 350.5 * sy));
  const dropEndY = Math.max(dropStartY, yCross - r);
  const dy2 = Math.max(24, dropStartY - bendY);
  const cp3X = Math.max(bendX, Math.min(xRight, x0 + 112 * sx));
  const cp3Y = Math.min(dropStartY, Math.max(bendY + dy2 * 0.35, y0 + 177 * sy));
  const cp4Y = Math.min(dropStartY, Math.max(cp3Y, bendY + dy2 * 0.55));

  return [
    `M ${x0} ${y0}`,
    `C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${bendX} ${bendY}`,
    `C ${cp3X} ${cp3Y}, ${xRight} ${cp4Y}, ${xRight} ${dropStartY}`,
    `L ${xRight} ${dropEndY}`,
    `C ${xRight - 1.333 * rk} ${yCross - 39.834 * rk}, ${xRight - 15.6 * rk} ${yCross - 1.2 * rk}, ${xRight - r} ${yCross}`,
    `L ${xLeft + r} ${yCross}`,
    `C ${xLeft + 40.167 * rk} ${yCross + 2.333 * rk}, ${xLeft + 1.2 * rk} ${yCross + 18.8 * rk}, ${xLeft} ${yCross + r}`,
    `L ${xLeft} ${Math.max(yCross + r + 24, yBottom)}`,
  ].join(' ');
};

export const ScrollThread = () => {
  const wrapperRef = useRef(null);
  const pathRef = useRef(null);
  const glowPathRef = useRef(null);
  const glowGroupRef = useRef(null);
  const glowMaskCircleRef = useRef(null);
  const tipRef = useRef(null);
  const [pathData, setPathData] = useState('');

  useEffect(() => {
    const updatePath = () => {
      const wrapper = wrapperRef.current;
      const parent = wrapper?.offsetParent;
      const heroSvg = document.querySelector('#hero .hero-svg');
      const heroThread = document.querySelector('#hero .hero-thread');
      const capEl = document.getElementById('capabilities');
      const capCanvas = capEl?.firstElementChild;

      if (!parent || !heroSvg || !heroThread || !capEl || !capCanvas) return;

      const parentRect = parent.getBoundingClientRect();
      const svgRect = heroSvg.getBoundingClientRect();
      const capRect = capCanvas.getBoundingClientRect();
      const vb = heroSvg.viewBox.baseVal;
      const cx = 813.231;
      const cy = 601;

      // Compute dot center from SVG viewBox coordinates so CSS scale(0) transitions never shift the origin
      const x0 = svgRect.left - parentRect.left + ((cx - vb.x) / vb.width) * svgRect.width;
      const y0 = svgRect.top - parentRect.top + ((cy - vb.y) / vb.height) * svgRect.height;

      const isDesktop = window.matchMedia('(min-width: 880px)').matches;
      const isTablet = window.matchMedia('(min-width: 600px)').matches;
      const scale = capRect.width / 1440;
      const capLeft = capRect.left - parentRect.left;
      const capTop = capRect.top - parentRect.top;

      const h1El = capEl.querySelector('h1');
      const rows = capEl.querySelectorAll('section[aria-label]');
      const firstRow = rows[0];
      const lines = capEl.querySelectorAll('[data-timeline-line]');
      const firstLine = lines[0];
      const scrollCueEl = document.querySelector('#hero .scroll-cue');
      const scrollCueBox =
        scrollCueEl?.parentElement?.getBoundingClientRect() ??
        scrollCueEl?.getBoundingClientRect();
      const cueBounds = scrollCueBox
        ? {
            left: scrollCueBox.left - parentRect.left,
            top: scrollCueBox.top - parentRect.top,
            right: scrollCueBox.right - parentRect.left,
            bottom: scrollCueBox.bottom - parentRect.top,
          }
        : null;

      if (isDesktop) {
        const xLeft = firstLine
          ? firstLine.getBoundingClientRect().left - parentRect.left
          : capLeft + 121 * scale;
        const xRight = Math.min(parentRect.width - 12, capLeft + 1263 * scale);
        const yCross =
          h1El && firstRow
            ? (() => {
                const h1Bottom = h1El.getBoundingClientRect().bottom - parentRect.top;
                const firstRowTop = firstRow.getBoundingClientRect().top - parentRect.top;
                return h1Bottom + (firstRowTop - h1Bottom) * 0.42;
              })()
            : capTop + 300.5 * scale;
        const yBottom = capEl.getBoundingClientRect().bottom - parentRect.top + 1;

        setPathData(
          buildResponsivePath({
            x0,
            y0,
            xLeft,
            xRight,
            h1Top: 0,
            yCross,
            yBottom,
            gap: 0,
            scale,
            cueBounds,
            isDesktop: true,
          })
        );
      } else {
        const markers = capEl.querySelectorAll('[data-capability-marker]');
        const firstMarker = markers[0];

        const xLeft =
          isTablet && firstLine
            ? firstLine.getBoundingClientRect().left - parentRect.left
            : firstMarker
              ? (() => {
                  const rect = firstMarker.getBoundingClientRect();
                  return rect.left + rect.width / 2 - parentRect.left;
                })()
              : capLeft + 31;

        const h1Rect = h1El?.getBoundingClientRect();
        const h1Top = h1Rect ? h1Rect.top - parentRect.top : capTop + 64;
        const h1Bottom = h1Rect ? h1Rect.bottom - parentRect.top : capTop + 140;
        const firstRowTop = firstRow
          ? firstRow.getBoundingClientRect().top - parentRect.top
          : h1Bottom + 40;
        const gap = Math.max(24, firstRowTop - h1Bottom);
        const yCross = h1Bottom + gap * 0.45;
        const xRight = Math.min(
          parentRect.width - 12,
          Math.max(xLeft + 80, capRect.right - parentRect.left - (isTablet ? 20 : 12))
        );

        const yBottom = capEl.getBoundingClientRect().bottom - parentRect.top + 1;

        setPathData(
          buildResponsivePath({
            x0,
            y0,
            xLeft,
            xRight,
            h1Top,
            yCross,
            yBottom,
            gap,
            scale: 1,
            cueBounds,
            isDesktop: false,
          })
        );
      }
    };

    updatePath();

    const ro = new ResizeObserver(updatePath);
    if (wrapperRef.current?.offsetParent) {
      ro.observe(wrapperRef.current.offsetParent);
    }
    const heroEl = document.getElementById('hero');
    const capEl = document.getElementById('capabilities');
    if (heroEl) ro.observe(heroEl);
    if (capEl) ro.observe(capEl);

    window.addEventListener('resize', updatePath);
    document.fonts?.ready?.then(updatePath);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updatePath);
    };
  }, []);

  useEffect(() => {
    const pathEl = pathRef.current;
    const glowEl = glowPathRef.current;
    const glowGroupEl = glowGroupRef.current;
    const glowMaskCircleEl = glowMaskCircleRef.current;
    const tipEl = tipRef.current;
    const heroEl = document.getElementById('hero');
    const capEl = document.getElementById('capabilities');
    if (!pathEl || !heroEl || !capEl || !pathData) return;

    const totalLength = pathEl.getTotalLength();
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const emitDraw = () => {
        const dashOffset = Number(gsap.getProperty(pathEl, 'strokeDashoffset'));
        const offsetVal = Number.isFinite(dashOffset) ? dashOffset : totalLength;
        const drawnLen = Math.max(0, totalLength - offsetVal);
        const visibleOpacity = drawnLen > 0.5 ? '1' : '0';
        const edgeFade = Math.min(
          1,
          Math.max(0, (drawnLen - 0.5) / 14),
          Math.max(0, (totalLength - 1 - drawnLen) / 28)
        );
        const tipPt =
          edgeFade > 0.01 ? pathEl.getPointAtLength(Math.min(totalLength, drawnLen)) : null;

        pathEl.style.opacity = visibleOpacity;

        if (glowEl && glowGroupEl) {
          if (tipPt) {
            const trailStart = Math.max(0, drawnLen - 150);
            const glowLen = drawnLen - trailStart;
            glowEl.style.strokeDasharray = `${glowLen.toFixed(2)} ${(totalLength + 200).toFixed(2)}`;
            glowEl.style.strokeDashoffset = `${(-trailStart).toFixed(2)}`;
            glowMaskCircleEl?.setAttribute(
              'transform',
              `translate(${tipPt.x.toFixed(2)} ${tipPt.y.toFixed(2)})`
            );
            glowGroupEl.style.opacity = edgeFade.toFixed(3);
          } else {
            glowGroupEl.style.opacity = '0';
          }
        }

        if (tipEl) {
          if (tipPt) {
            tipEl.setAttribute('transform', `translate(${tipPt.x.toFixed(2)} ${tipPt.y.toFixed(2)})`);
            tipEl.style.opacity = edgeFade.toFixed(3);
          } else {
            tipEl.style.opacity = '0';
          }
        }

        window.dispatchEvent(
          new CustomEvent('scrollthread:draw', {
            detail: { pathEl, pathData, drawnLen, totalLength },
          })
        );
      };

      gsap.set(pathEl, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
        opacity: 0,
      });
      if (glowGroupEl) {
        glowGroupEl.style.opacity = '0';
      }
      if (tipEl) {
        tipEl.style.opacity = '0';
      }

      const tween = gsap.to(pathEl, {
        strokeDashoffset: 0,
        ease: 'none',
        onUpdate: emitDraw,
        scrollTrigger: {
          trigger: heroEl,
          start: 'top+=4 top',
          endTrigger: capEl,
          end: 'bottom bottom',
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            heroEl.classList.toggle('thread-continued', self.progress > 0.002);
          },
        },
      });

      ScrollTrigger.refresh();
      emitDraw();
      window.addEventListener('scrollthread:request-draw', emitDraw);

      return () => {
        window.removeEventListener('scrollthread:request-draw', emitDraw);
        tween.scrollTrigger?.kill();
        tween.kill();
        heroEl.classList.remove('thread-continued');
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const emitFull = () => {
        window.dispatchEvent(
          new CustomEvent('scrollthread:draw', {
            detail: { pathEl, pathData, drawnLen: totalLength, totalLength },
          })
        );
      };
      gsap.set(pathEl, { strokeDasharray: 'none', strokeDashoffset: 0, opacity: 1 });
      if (glowGroupEl) glowGroupEl.style.opacity = '0';
      if (tipEl) tipEl.style.opacity = '0';
      heroEl.classList.add('thread-continued');
      emitFull();
      window.addEventListener('scrollthread:request-draw', emitFull);
      return () => {
        window.removeEventListener('scrollthread:request-draw', emitFull);
        heroEl.classList.remove('thread-continued');
      };
    });

    return () => mm.revert();
  }, [pathData]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {pathData && (
        <svg
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="geometricPrecision"
          className="absolute inset-0 size-full overflow-visible"
        >
          <defs>
            <radialGradient id="scrollthread-tip-glow">
              <stop offset="0%" stopColor="#FF1D22" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#FF1D22" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FF1D22" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="scrollthread-tail-fade">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="35%" stopColor="white" stopOpacity="0.55" />
              <stop offset="70%" stopColor="white" stopOpacity="0.15" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask
              id="scrollthread-tail-mask"
              maskUnits="userSpaceOnUse"
              x="-500"
              y="-500"
              width="6000"
              height="8000"
            >
              <circle
                ref={glowMaskCircleRef}
                r="125"
                fill="url(#scrollthread-tail-fade)"
              />
            </mask>
          </defs>
          <g ref={glowGroupRef} mask="url(#scrollthread-tail-mask)" style={{ opacity: 0 }}>
            <path
              ref={glowPathRef}
              d={pathData}
              stroke="#FF3B3F"
              strokeOpacity="0.7"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 6px rgba(255, 29, 34, 0.85))' }}
            />
          </g>
          <path
            ref={pathRef}
            d={pathData}
            stroke="#FF1D22"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g ref={tipRef} style={{ opacity: 0 }}>
            <circle r="16" fill="url(#scrollthread-tip-glow)" />
            <circle
              r="7.5"
              fill="none"
              stroke="#FF1D22"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <circle r="3.75" fill="#FF2A2F" />
          </g>
        </svg>
      )}
    </div>
  );
};

export default ScrollThread;