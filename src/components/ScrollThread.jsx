import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  buildAboutSegment,
  buildAquaPulseSegment,
  buildCapabilitiesSegment,
  buildContactSegment,
  buildIdeaSegment,
  buildProjectsSegment,
  buildZivanSegment,
} from '../utils/threadPaths'
import { isMobilePerfDevice } from '../utils/motionConfig'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.clearScrollMemory('manual')

const PROJ_CARD_ORDER = ['reported', 'located', 'filed', 'reviewed', 'assigned', 'resolved']
const AQUA_CARD_ORDER = ['gauge', 'processor', 'oled', 'risk', 'sos']
const ZIVAN_CARD_ORDER = ['watch', 'wellness', 'mood', 'sos', 'ambulance']

function measurePathLength(d) {
  if (!d) return 0
  const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  tmp.setAttribute('d', d)
  return tmp.getTotalLength()
}

export const ScrollThread = () => {
  const wrapperRef = useRef(null)
  const pathRef = useRef(null)
  const glowPathRef = useRef(null)
  const glowGroupRef = useRef(null)
  const glowMaskCircleRef = useRef(null)
  const tipRef = useRef(null)
  const contactUntanglingRef = useRef(false)
  const latestEmitRef = useRef(null)
  const [threadState, setThreadState] = useState(null)
  const [liteMode, setLiteMode] = useState(() => isMobilePerfDevice())

  useEffect(() => {
    const handleUntangleToggle = (event) => {
      contactUntanglingRef.current = Boolean(event.detail?.active)
      latestEmitRef.current?.()
    }
    window.addEventListener('scrollthread:contact-untangle', handleUntangleToggle)
    return () => window.removeEventListener('scrollthread:contact-untangle', handleUntangleToggle)
  }, [])

  useEffect(() => {
    const updatePath = () => {
      const wrapper = wrapperRef.current
      const parent = wrapper?.offsetParent
      const heroSvg = document.querySelector('#hero .hero-svg')
      const heroThread = document.querySelector('#hero .hero-thread')
      const capEl = document.getElementById('capabilities')
      const capCanvas = capEl?.firstElementChild
      const ideaEl = document.getElementById('idea')
      const projEl = document.getElementById('projects')
      const aquaEl = document.getElementById('aquapulse')
      const zivanEl = document.getElementById('zivan')
      const aboutEl = document.getElementById('about')
      const contactEl = document.getElementById('contact')

      if (!parent || !heroSvg || !heroThread || !capEl || !capCanvas) return

      const parentRect = parent.getBoundingClientRect()
      const svgRect = heroSvg.getBoundingClientRect()
      const capRect = capCanvas.getBoundingClientRect()
      const vb = heroSvg.viewBox.baseVal
      const cx = 813.231
      const cy = 601

      const x0 = svgRect.left - parentRect.left + ((cx - vb.x) / vb.width) * svgRect.width
      const y0 = svgRect.top - parentRect.top + ((cy - vb.y) / vb.height) * svgRect.height

      const isDesktop = window.matchMedia('(min-width: 880px)').matches
      const isTablet = window.matchMedia('(min-width: 600px)').matches
      const scale = capRect.width / 1440
      const capLeft = capRect.left - parentRect.left
      const capTop = capRect.top - parentRect.top

      const h1El = capEl.querySelector('h1')
      const rows = capEl.querySelectorAll('section[aria-label]')
      const firstRow = rows[0]
      const lines = capEl.querySelectorAll('[data-timeline-line]')
      const firstLine = lines[0]
      const scrollCueEl = document.querySelector('#hero .scroll-cue')
      const scrollCueBox =
        scrollCueEl?.parentElement?.getBoundingClientRect() ??
        scrollCueEl?.getBoundingClientRect()
      const cueBounds = scrollCueBox
        ? {
            left: scrollCueBox.left - parentRect.left,
            top: scrollCueBox.top - parentRect.top,
            right: scrollCueBox.right - parentRect.left,
            bottom: scrollCueBox.bottom - parentRect.top,
          }
        : null

      const ideaRect = ideaEl?.getBoundingClientRect() ?? null
      const projRect = projEl?.getBoundingClientRect() ?? null
      const aquaRect = aquaEl?.getBoundingClientRect() ?? null
      const zivanRect = zivanEl?.getBoundingClientRect() ?? null
      const aboutRect = aboutEl?.getBoundingClientRect() ?? null
      const contactRect = contactEl?.getBoundingClientRect() ?? null

      let xLeft
      let xRight
      let h1Top = 0
      let yCross
      let gap = 0

      if (isDesktop) {
        xLeft = firstLine
          ? firstLine.getBoundingClientRect().left - parentRect.left
          : capLeft + 121 * scale
        xRight = Math.min(parentRect.width - 12, capLeft + 1263 * scale)
        yCross =
          h1El && firstRow
            ? (() => {
                const h1Bottom = h1El.getBoundingClientRect().bottom - parentRect.top
                const firstRowTop = firstRow.getBoundingClientRect().top - parentRect.top
                return h1Bottom + (firstRowTop - h1Bottom) * 0.42
              })()
            : capTop + 300.5 * scale
      } else {
        const markers = capEl.querySelectorAll('[data-capability-marker]')
        const firstMarker = markers[0]
        xLeft =
          isTablet && firstLine
            ? firstLine.getBoundingClientRect().left - parentRect.left
            : firstMarker
              ? (() => {
                  const rect = firstMarker.getBoundingClientRect()
                  return rect.left + rect.width / 2 - parentRect.left
                })()
              : capLeft + 31

        const h1Rect = h1El?.getBoundingClientRect()
        h1Top = h1Rect ? h1Rect.top - parentRect.top : capTop + 64
        const h1Bottom = h1Rect ? h1Rect.bottom - parentRect.top : capTop + 140
        const firstRowTop = firstRow
          ? firstRow.getBoundingClientRect().top - parentRect.top
          : h1Bottom + 40
        gap = Math.max(24, firstRowTop - h1Bottom)
        yCross = h1Bottom + gap * 0.45
        xRight = Math.min(
          parentRect.width - 12,
          Math.max(xLeft + 80, capRect.right - parentRect.left - (isTablet ? 20 : 12))
        )
      }

      const capEndY = ideaRect
        ? ideaRect.top - parentRect.top
        : capEl.getBoundingClientRect().bottom - parentRect.top

      const capSeg = buildCapabilitiesSegment({
        x0,
        y0,
        xLeft,
        xRight,
        h1Top,
        yCross,
        yEnd: capEndY,
        gap,
        scale,
        cueBounds,
        isDesktop,
      })

      let combinedD = capSeg.d
      const capEndLen = measurePathLength(combinedD)

      let ideaEndLen = capEndLen
      let ideaMeta = null
      let seamX = capSeg.endX

      if (ideaEl && ideaRect && ideaRect.width > 0 && ideaRect.height > 0) {
        const bulbBoxEl = ideaEl.querySelector('[data-idea-bulb]')
        const bulbRect = bulbBoxEl?.getBoundingClientRect() ?? ideaRect
        const ideaSeg = buildIdeaSegment({
          seamX,
          topY: ideaRect.top - parentRect.top,
          width: ideaRect.width,
          height: ideaRect.height,
          bulbRect,
          parentLeft: parentRect.left,
          parentTop: parentRect.top,
          isDesktop,
          isTablet,
        })

        if (isDesktop && ideaSeg.ideaLeft != null) {
          ideaEl.style.setProperty('--idea-left', `${ideaSeg.ideaLeft.toFixed(1)}px`)
          ideaEl.style.setProperty('--build-right', `${ideaSeg.buildRight.toFixed(1)}px`)
          ideaEl.style.setProperty('--ship-left', `${ideaSeg.shipLeft.toFixed(1)}px`)
        }

        combinedD += ideaSeg.cmds
        ideaEndLen = measurePathLength(combinedD)
        seamX = ideaSeg.bottomX
        ideaMeta = {
          s: ideaSeg.s,
          originX: ideaSeg.originX,
          originY: ideaSeg.originY,
        }
      }

      let projEndLen = ideaEndLen
      let projMeta = null
      if (projEl && projRect && projRect.width > 0 && projRect.height > 0) {
        const cardEls = PROJ_CARD_ORDER.map((key) =>
          projEl.querySelector(`[data-proj-card="${key}"]`)
        )
        const projSeg = buildProjectsSegment({
          seamX,
          topY: projRect.top - parentRect.top,
          width: projRect.width,
          height: projRect.height,
          parentLeft: parentRect.left,
          parentTop: parentRect.top,
          cardEls,
          isDesktop,
          isTablet,
        })

        combinedD += projSeg.cmds
        projEndLen = measurePathLength(combinedD)
        seamX = projSeg.bottomX
        projMeta = {
          isDesktop,
          waypoints: projSeg.waypoints,
        }
      }

      let aquaEndLen = projEndLen
      let aquaMeta = null
      if (aquaEl && aquaRect && aquaRect.width > 0 && aquaRect.height > 0) {
        const cardEls = AQUA_CARD_ORDER.map((key) =>
          aquaEl.querySelector(`[data-aqua-card="${key}"]`)
        )
        const aquaSeg = buildAquaPulseSegment({
          seamX,
          topY: aquaRect.top - parentRect.top,
          width: aquaRect.width,
          height: aquaRect.height,
          prevHeight: projRect?.height ?? aquaRect.height,
          parentLeft: parentRect.left,
          parentTop: parentRect.top,
          cardEls,
          isDesktop,
          isTablet,
        })

        combinedD += aquaSeg.cmds
        aquaEndLen = measurePathLength(combinedD)
        seamX = aquaSeg.bottomX
        aquaMeta = {
          isDesktop,
          waypoints: aquaSeg.waypoints,
        }
      }

      let zivanEndLen = aquaEndLen
      let zivanMeta = null
      if (zivanEl && zivanRect && zivanRect.width > 0 && zivanRect.height > 0) {
        const cardEls = ZIVAN_CARD_ORDER.map((key) =>
          zivanEl.querySelector(`[data-zivan-card="${key}"]`)
        )
        const zivanSeg = buildZivanSegment({
          seamX,
          topY: zivanRect.top - parentRect.top,
          width: zivanRect.width,
          height: zivanRect.height,
          prevHeight: aquaRect?.height ?? zivanRect.height,
          parentLeft: parentRect.left,
          parentTop: parentRect.top,
          cardEls,
          isDesktop,
          isTablet,
        })

        combinedD += zivanSeg.cmds
        seamX = zivanSeg.bottomX
        zivanEndLen = measurePathLength(combinedD)
        zivanMeta = {
          isDesktop,
          waypoints: zivanSeg.waypoints,
        }
      }

      let seamY = null
      let aboutEndLen = zivanEndLen
      if (aboutEl && aboutRect && aboutRect.width > 0 && aboutRect.height > 0) {
        const stageEl = aboutEl.querySelector('[data-about-fingerprint]')
        const aboutSeg = buildAboutSegment({
          seamX,
          topY: aboutRect.top - parentRect.top,
          width: aboutRect.width,
          height: aboutRect.height,
          parentLeft: parentRect.left,
          parentTop: parentRect.top,
          isDesktop,
          stageEl,
        })

        combinedD += aboutSeg.cmds
        seamX = aboutSeg.bottomX
        seamY = aboutSeg.bottomY
        aboutEndLen = measurePathLength(combinedD)
      }

      let contactMeta = null
      if (contactEl && contactRect && contactRect.width > 0 && contactRect.height > 0) {
        const stageEl = contactEl.querySelector('[data-contact-thread-stage]')
        const contactSeg = buildContactSegment({
          seamX,
          seamY,
          topY: contactRect.top - parentRect.top,
          width: contactRect.width,
          height: contactRect.height,
          stageRect: stageEl?.getBoundingClientRect() ?? null,
          parentLeft: parentRect.left,
          parentTop: parentRect.top,
          isDesktop,
        })

        combinedD += contactSeg.cmds
        contactMeta = contactSeg.contactMeta
      }

      setThreadState((prev) =>
        prev &&
        prev.d === combinedD &&
        prev.aboutEndLen === aboutEndLen &&
        prev.capEndLen === capEndLen
          ? prev
          : {
              d: combinedD,
              capEndLen,
              ideaEndLen,
              projEndLen,
              aquaEndLen,
              zivanEndLen,
              aboutEndLen,
              ideaMeta,
              projMeta,
              aquaMeta,
              zivanMeta,
              contactMeta,
            }
      )
    }

    updatePath()

    let lastWidth = window.innerWidth
    let rafId = 0
    const scheduleUpdate = (force = false) => {
      const currWidth = window.innerWidth
      if (!force && isMobilePerfDevice() && Math.abs(currWidth - lastWidth) < 2) return
      lastWidth = currWidth
      setLiteMode(isMobilePerfDevice())
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        rafId = 0
        updatePath()
      })
    }

    const onResize = () => scheduleUpdate(false)
    const ro = new ResizeObserver(() => scheduleUpdate(false))
    if (wrapperRef.current?.offsetParent) {
      ro.observe(wrapperRef.current.offsetParent)
    }
    ;['hero', 'capabilities', 'idea', 'projects', 'aquapulse', 'zivan', 'about', 'contact'].forEach(
      (id) => {
        const el = document.getElementById(id)
        if (el) ro.observe(el)
      }
    )

    window.addEventListener('resize', onResize)
    document.fonts?.ready?.then(() => scheduleUpdate(true))

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useLayoutEffect(() => {
    const pathEl = pathRef.current
    const glowEl = glowPathRef.current
    const glowGroupEl = glowGroupRef.current
    const glowMaskCircleEl = glowMaskCircleRef.current
    const tipEl = tipRef.current
    const heroEl = document.getElementById('hero')
    const capEl = document.getElementById('capabilities')
    const ideaEl = document.getElementById('idea')
    const projEl = document.getElementById('projects')
    const aquaEl = document.getElementById('aquapulse')
    const zivanEl = document.getElementById('zivan')
    const aboutEl = document.getElementById('about')
    const contactEl = document.getElementById('contact')

    if (!pathEl || !heroEl || !capEl || !threadState?.d) return

    const totalLength = pathEl.getTotalLength()
    const SAMPLES = 360
    const lut = new Float32Array((SAMPLES + 1) * 2)
    for (let i = 0; i <= SAMPLES; i += 1) {
      const pt = pathEl.getPointAtLength((totalLength * i) / SAMPLES)
      lut[i * 2] = pt.x
      lut[i * 2 + 1] = pt.y
    }
    const samplePoint = (len) => {
      const clamped = len < 0 ? 0 : len > totalLength ? totalLength : len
      const f = totalLength > 0 ? (clamped / totalLength) * SAMPLES : 0
      const idx = Math.min(SAMPLES - 1, Math.floor(f))
      const frac = f - idx
      const i0 = idx * 2
      const i1 = (idx + 1) * 2
      return {
        x: lut[i0] + (lut[i1] - lut[i0]) * frac,
        y: lut[i0 + 1] + (lut[i1 + 1] - lut[i0 + 1]) * frac,
      }
    }

    const {
      capEndLen,
      ideaEndLen,
      projEndLen,
      aquaEndLen,
      zivanEndLen,
      aboutEndLen = totalLength,
      ideaMeta,
      projMeta,
      aquaMeta,
      zivanMeta,
      contactMeta,
      d,
    } = threadState
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const anim = { drawnLen: 0 }

      const emitDraw = () => {
        const rawDrawnLen = Math.max(0, Math.min(totalLength, anim.drawnLen))
        const handOffActive = contactUntanglingRef.current && Boolean(contactMeta)
        const effectiveDrawnLen = handOffActive
          ? Math.min(rawDrawnLen, aboutEndLen)
          : rawDrawnLen
        const offset = Math.max(0, totalLength - effectiveDrawnLen)
        const visibleOpacity = effectiveDrawnLen > 0.5 ? '1' : '0'
        const edgeFade = Math.min(1, Math.max(0, (effectiveDrawnLen - 0.5) / 14))
        const tailEndFade = contactMeta
          ? Math.min(1, Math.max(0, (totalLength - effectiveDrawnLen) / 28))
          : 1
        const tipFade =
          handOffActive && rawDrawnLen > aboutEndLen - 1 ? 0 : edgeFade * tailEndFade
        const tipPt = tipFade > 0.01 ? samplePoint(effectiveDrawnLen) : null

        pathEl.style.strokeDashoffset = String(offset)
        pathEl.style.opacity = visibleOpacity

        if (glowEl && glowGroupEl) {
          if (tipPt) {
            const trailStart = Math.max(0, effectiveDrawnLen - 150)
            const glowLen = effectiveDrawnLen - trailStart
            glowEl.style.strokeDasharray = `${glowLen.toFixed(2)} ${(totalLength + 200).toFixed(2)}`
            glowEl.style.strokeDashoffset = `${(-trailStart).toFixed(2)}`
            glowMaskCircleEl?.setAttribute(
              'transform',
              `translate(${tipPt.x.toFixed(2)} ${tipPt.y.toFixed(2)})`
            )
            glowGroupEl.style.opacity = tipFade.toFixed(3)
          } else {
            glowGroupEl.style.opacity = '0'
          }
        }

        if (tipEl) {
          if (tipPt) {
            tipEl.setAttribute('transform', `translate(${tipPt.x.toFixed(2)} ${tipPt.y.toFixed(2)})`)
            tipEl.style.opacity = tipFade.toFixed(3)
          } else {
            tipEl.style.opacity = '0'
          }
        }

        window.dispatchEvent(
          new CustomEvent('scrollthread:draw', {
            detail: {
              pathEl,
              pathData: d,
              drawnLen: rawDrawnLen,
              totalLength,
              capEndLen,
              ideaEndLen,
              projEndLen,
              aquaEndLen,
              zivanEndLen,
              aboutEndLen,
              ideaMeta,
              projMeta,
              aquaMeta,
              zivanMeta,
              contactMeta,
            },
          })
        )
      }

      latestEmitRef.current = emitDraw

      gsap.set(pathEl, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
        opacity: 0,
      })
      if (glowGroupEl) glowGroupEl.style.opacity = '0'
      if (tipEl) tipEl.style.opacity = '0'

      const parent = wrapperRef.current?.offsetParent
      const parentTop = parent?.getBoundingClientRect().top ?? 0
      const vh = window.innerHeight
      const bottomOffset = Math.round(Math.min(189, vh * 0.24))

      const heroScrollStart = heroEl.getBoundingClientRect().top - parentTop + 4
      const capScrollEnd = capEl.getBoundingClientRect().bottom - parentTop - (vh - bottomOffset)
      const ideaScrollEnd = ideaEl
        ? ideaEl.getBoundingClientRect().bottom - parentTop - (vh - bottomOffset)
        : capScrollEnd
      const projEndAnchor = aquaEl ? vh - bottomOffset : vh
      const projScrollEnd = projEl
        ? projEl.getBoundingClientRect().bottom - parentTop - projEndAnchor
        : ideaScrollEnd
      const aquaEndAnchor = zivanEl ? vh - bottomOffset : vh
      const aquaScrollEnd = aquaEl
        ? aquaEl.getBoundingClientRect().bottom - parentTop - aquaEndAnchor
        : projScrollEnd
      const zivanEndAnchor = aboutEl ? vh - bottomOffset : vh
      const zivanScrollEnd = zivanEl
        ? zivanEl.getBoundingClientRect().bottom - parentTop - zivanEndAnchor
        : aquaScrollEnd
      const aboutEndAnchor = contactEl ? vh - bottomOffset : vh
      const aboutScrollEnd = aboutEl
        ? aboutEl.getBoundingClientRect().bottom - parentTop - aboutEndAnchor
        : zivanScrollEnd
      const contactLead = Math.min(185, Math.round(vh * 0.2))
      const contactScrollEnd = contactEl
        ? contactEl.getBoundingClientRect().bottom - parentTop - (vh + contactLead)
        : aboutScrollEnd

      const d1 = Math.max(1, capScrollEnd - heroScrollStart)
      const d2 = Math.max(1, ideaScrollEnd - capScrollEnd)
      const d3 = Math.max(1, projScrollEnd - ideaScrollEnd)
      const d4 = Math.max(1, aquaScrollEnd - projScrollEnd)
      const d5 = Math.max(1, zivanScrollEnd - aquaScrollEnd)
      const d6 = Math.max(1, aboutScrollEnd - zivanScrollEnd)
      const d7 = Math.max(1, contactScrollEnd - aboutScrollEnd)

      const endTargetEl = contactEl || aboutEl || zivanEl || aquaEl || projEl || ideaEl || capEl
      const endTriggerPos = contactEl
        ? `bottom bottom+=${contactLead}`
        : aboutEl || zivanEl || aquaEl || projEl
          ? 'bottom bottom'
          : `bottom bottom-=${bottomOffset}`

      const tl = gsap.timeline({
        onUpdate: emitDraw,
        scrollTrigger: {
          trigger: heroEl,
          start: 'top+=4 top',
          endTrigger: endTargetEl,
          end: endTriggerPos,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            heroEl.classList.toggle('thread-continued', self.progress > 0.002)
          },
        },
      })

      tl.to(anim, { drawnLen: capEndLen, duration: d1, ease: 'none' })
      if (ideaEl) {
        tl.to(anim, { drawnLen: ideaEndLen, duration: d2, ease: 'none' })
      }
      if (projEl) {
        tl.to(anim, {
          drawnLen: aquaEl ? projEndLen : totalLength,
          duration: d3,
          ease: 'none',
        })
      }
      if (aquaEl) {
        tl.to(anim, {
          drawnLen: zivanEl ? aquaEndLen : totalLength,
          duration: d4,
          ease: 'none',
        })
      }
      if (zivanEl) {
        tl.to(anim, {
          drawnLen: aboutEl ? zivanEndLen : totalLength,
          duration: d5,
          ease: 'none',
        })
      }
      if (aboutEl) {
        tl.to(anim, {
          drawnLen: contactEl ? aboutEndLen : totalLength,
          duration: d6,
          ease: 'none',
        })
      }
      if (contactEl) {
        tl.to(anim, { drawnLen: totalLength, duration: d7, ease: 'power1.out' })
      }

      ScrollTrigger.refresh()
      if (tl.scrollTrigger) {
        tl.progress(tl.scrollTrigger.progress)
      }
      emitDraw()
      window.addEventListener('scrollthread:request-draw', emitDraw)

      return () => {
        if (latestEmitRef.current === emitDraw) latestEmitRef.current = null
        window.removeEventListener('scrollthread:request-draw', emitDraw)
        tl.scrollTrigger?.kill()
        tl.kill()
        heroEl.classList.remove('thread-continued')
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const emitFull = () => {
        const handOffActive = contactUntanglingRef.current && Boolean(contactMeta)
        gsap.set(pathEl, {
          strokeDasharray: handOffActive ? `${aboutEndLen} ${totalLength + 200}` : 'none',
          strokeDashoffset: 0,
          opacity: 1,
        })
        window.dispatchEvent(
          new CustomEvent('scrollthread:draw', {
            detail: {
              pathEl,
              pathData: d,
              drawnLen: totalLength,
              totalLength,
              capEndLen,
              ideaEndLen,
              projEndLen,
              aquaEndLen,
              zivanEndLen,
              aboutEndLen,
              ideaMeta,
              projMeta,
              aquaMeta,
              zivanMeta,
              contactMeta,
            },
          })
        )
      }
      latestEmitRef.current = emitFull
      if (glowGroupEl) glowGroupEl.style.opacity = '0'
      if (tipEl) tipEl.style.opacity = '0'
      heroEl.classList.add('thread-continued')
      emitFull()
      window.addEventListener('scrollthread:request-draw', emitFull)
      return () => {
        if (latestEmitRef.current === emitFull) latestEmitRef.current = null
        window.removeEventListener('scrollthread:request-draw', emitFull)
        heroEl.classList.remove('thread-continued')
      }
    })

    return () => mm.revert()
  }, [threadState])

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      {threadState?.d && (
        <svg
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering={liteMode ? 'auto' : 'geometricPrecision'}
          className="absolute inset-0 size-full overflow-visible"
        >
          {!liteMode && (
            <>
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
                  height="12000"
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
                  d={threadState.d}
                  stroke="#FF3B3F"
                  strokeOpacity="0.7"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ filter: 'drop-shadow(0 0 6px rgba(255, 29, 34, 0.85))' }}
                />
              </g>
            </>
          )}
          <path
            ref={pathRef}
            d={threadState.d}
            stroke="#FF1D22"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0 }}
          />
          <g ref={tipRef} style={{ opacity: 0 }}>
            <circle
              r={liteMode ? '11' : '16'}
              fill={liteMode ? '#FF1D22' : 'url(#scrollthread-tip-glow)'}
              fillOpacity={liteMode ? '0.16' : undefined}
            />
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
  )
}

export default ScrollThread
