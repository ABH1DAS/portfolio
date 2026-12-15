import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const IDEA_PATH =
  'M0.99881 0.0487061C0.99881 23.24 19.76 42.0487 42.9988 42.0487L839.499 42.0487' +
  'C862.69 42.0487 881.499 60.86 881.499 84.0487' +
  'C882.9 152.5 887.399 302.249 888.999 337.049C890.999 380.549 891.999 467.049 895.999 474.549C899.999 482.049 909.499 490.549 920.999 482.549C932.499 474.549 924.499 449.049 931.499 439.049C938.499 429.049 959.999 409.049 966.499 403.549C972.999 398.049 1005 372.549 1015.5 360.049C1026 347.549 1046 313.549 1036.5 279.049C1027 244.549 1007 209.549 972.499 193.549C937.999 177.549 886.999 161.549 838.999 177.549C790.999 193.549 760.999 208.049 742.999 239.049C724.999 270.049 721.999 307.049 726.499 320.549C730.999 334.049 744.999 362.049 762.499 374.549C779.999 387.049 796.999 403.549 804.499 410.549C811.999 417.549 833.499 433.049 832.999 447.549L832.999 534.549' +
  'C832.999 552.222 847.326 566.549 864.999 566.549L963.999 566.549' +
  'C977.53 566.549 988.499 577.518 988.499 591.049C988.499 604.58 977.53 615.549 963.999 615.549L828.999 615.549' +
  'C815.468 615.549 804.499 626.518 804.499 640.049C804.499 653.58 815.468 664.549 828.999 664.549L960.249 664.549' +
  'C975.851 664.549 988.499 677.197 988.499 692.799C988.499 708.401 975.851 721.049 960.249 721.049L914.999 721.049' +
  'C895.669 721.049 879.999 736.719 879.999 756.049V1008.05'

const IDEA_TAIL_PATH = IDEA_PATH.slice(IDEA_PATH.indexOf('C862.69'))

function transformSvgPath(pathStr, mapX, mapY, mapBottomY) {
  const fmt = (n) => n.toFixed(2)
  return pathStr.replace(/([MCHVL])([^MCHVL]*)/gi, (_, cmd, rawArgs) => {
    const nums = rawArgs.trim().split(/[\s,]+/).map(Number)
    const upper = cmd.toUpperCase()
    if (upper === 'H') return `H${nums.map((n) => fmt(mapX(n))).join(' ')}`
    if (upper === 'V') return `V${nums.map((n) => fmt(mapBottomY(n))).join(' ')}`
    return `${cmd}${nums
      .map((n, idx) => fmt(idx % 2 === 0 ? mapX(n) : mapY(n)))
      .join(' ')}`
  })
}

function scaleDesktopIdeaPath(width, height) {
  const s = Math.min(height / 1009, (width * 0.24) / 317)
  const xSeam = (121 / 1440) * width
  const entryOff = xSeam - 0.99881 * s
  const bulbRightX = (1159 / 1440) * width
  const bulbOff = bulbRightX - 1039 * s
  const fmt = (n) => n.toFixed(2)

  const entryAndBridge =
    `M${fmt(entryOff + 0.99881 * s)} ${fmt(0.0487061 * s)}` +
    `C${fmt(entryOff + 0.99881 * s)} ${fmt(23.24 * s)} ` +
    `${fmt(entryOff + 19.76 * s)} ${fmt(42.0487 * s)} ` +
    `${fmt(entryOff + 42.9988 * s)} ${fmt(42.0487 * s)}` +
    `L${fmt(bulbOff + 839.499 * s)} ${fmt(42.0487 * s)}`

  const scaledTail = transformSvgPath(
    IDEA_TAIL_PATH,
    (x) => bulbOff + x * s,
    (y) => y * s,
    (y) => Math.max(y * s, height)
  )

  return {
    d: `${entryAndBridge}${scaledTail}`,
    s,
    bulbOff,
    ideaLeft: bulbRightX + Math.max(18, 20 * s),
    buildRight: width - (bulbOff + 832.999 * s - Math.max(40, 48.5 * s)),
    shipLeft: bulbOff + 988.499 * s + Math.max(20, 23.5 * s),
  }
}

function scaleMobileIdeaPath(seamX, bx, by, boxWidth) {
  const s = boxWidth / 317
  const entryOff = seamX - 0.99881 * s
  const bulbOff = bx - 722 * s
  const fmt = (n) => n.toFixed(2)

  const entryAndBridge =
    `M${fmt(seamX)} 0` +
    `L${fmt(seamX)} ${fmt(by + 0.0487061 * s)}` +
    `C${fmt(entryOff + 0.99881 * s)} ${fmt(by + 23.24 * s)} ` +
    `${fmt(entryOff + 19.76 * s)} ${fmt(by + 42.0487 * s)} ` +
    `${fmt(entryOff + 42.9988 * s)} ${fmt(by + 42.0487 * s)}` +
    `L${fmt(bulbOff + 839.499 * s)} ${fmt(by + 42.0487 * s)}`

  const scaledTail = transformSvgPath(
    IDEA_TAIL_PATH,
    (x) => bulbOff + x * s,
    (y) => by + y * s,
    (y) => by + y * s
  )

  return { d: `${entryAndBridge}${scaledTail}`, s, bulbOff, by }
}

function scaleBoxIdeaPath(bx, by, boxWidth, sectionHeight, extendToBottom) {
  const s = boxWidth / 1040
  const xOff = bx - 0.99881 * s
  const fmt = (n) => n.toFixed(2)

  const transformed = transformSvgPath(
    IDEA_PATH,
    (x) => xOff + x * s,
    (y) => by + y * s,
    (y) => (extendToBottom ? Math.max(by + y * s, sectionHeight) : by + y * s)
  )

  const d =
    by > 0.5
      ? `M${fmt(bx)} 0L${fmt(bx)} ${fmt(by + 0.0487061 * s)}${transformed.slice(transformed.indexOf('C'))}`
      : transformed

  return { d, s, xOff, by }
}
const STEPS = [
  {
    id: 'idea',
    title: 'IDEA',
    description:
      'Framing needs, selecting right-sized hardware, and modeling clean system architecture.',
  },
  {
    id: 'build',
    title: 'BUILD',
    description:
      'Iterative programming across microcontrollers and modern web frameworks with tactile feedback.',
  },
  {
    id: 'ship',
    title: 'SHIP',
    description:
      'Deploying production builds, establishing real-time monitoring, and iterating in the wild.',
  },
]

function findLengthOnPath(pathEl, totalLength, startAt, predicate) {
  const samples = 140
  for (let i = 0; i <= samples; i += 1) {
    const len = startAt + ((totalLength - startAt) * i) / samples
    const pt = pathEl.getPointAtLength(len)
    if (predicate(pt)) return len
  }
  return totalLength * 0.8
}

export default function Idea() {
  const sectionRef = useRef(null)
  const bulbBoxRef = useRef(null)
  const pathRef = useRef(null)
  const glowPathRef = useRef(null)
  const glowGroupRef = useRef(null)
  const glowMaskCircleRef = useRef(null)
  const tipRef = useRef(null)

  useEffect(() => {
    const ideaEl = sectionRef.current
    const bulbBoxEl = bulbBoxRef.current
    const pathEl = pathRef.current
    const glowEl = glowPathRef.current
    const glowGroupEl = glowGroupRef.current
    const glowMaskCircleEl = glowMaskCircleRef.current
    const tipEl = tipRef.current
    const svgEl = pathEl?.ownerSVGElement
    if (!ideaEl || !bulbBoxEl || !pathEl || !svgEl) return

    const mm = gsap.matchMedia()
    let totalLength = 0
    let sIdea = 0
    let sBuild = 0
    let sShip = 0
    let anim = { progress: 0 }

    const syncGeometry = (isReduced = false) => {
      const rect = ideaEl.getBoundingClientRect()
      const vw = window.innerWidth
      const isDesktop = vw >= 880
      const isTablet = vw >= 600 && vw < 880
      let toOrig = (p) => p

      if (rect.width > 0 && rect.height > 0) {
        svgEl.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`)
        svgEl.setAttribute('preserveAspectRatio', 'none')
        pathEl.setAttribute('stroke-width', '2')
        if (glowEl) glowEl.setAttribute('stroke-width', '4')

        let activePath = IDEA_PATH
        if (isDesktop) {
          const { d, s, bulbOff, ideaLeft, buildRight, shipLeft } = scaleDesktopIdeaPath(
            rect.width,
            rect.height
          )
          activePath = d
          ideaEl.style.setProperty('--idea-left', `${ideaLeft.toFixed(1)}px`)
          ideaEl.style.setProperty('--build-right', `${buildRight.toFixed(1)}px`)
          ideaEl.style.setProperty('--ship-left', `${shipLeft.toFixed(1)}px`)
          toOrig = (p) => ({ x: (p.x - bulbOff) / s, y: p.y / s })
        } else if (isTablet) {
          const bulbRect = bulbBoxEl.getBoundingClientRect()
          const bx = bulbRect.left - rect.left
          const by = bulbRect.top - rect.top
          const { d, s, xOff } = scaleBoxIdeaPath(
            bx,
            by,
            bulbRect.width,
            rect.height,
            true
          )
          activePath = d
          toOrig = (p) => ({ x: (p.x - xOff) / s, y: (p.y - by) / s })
        } else {
          const bulbRect = bulbBoxEl.getBoundingClientRect()
          const bx = bulbRect.left - rect.left
          const by = bulbRect.top - rect.top
          const { d, s, bulbOff } = scaleMobileIdeaPath(31, bx, by, bulbRect.width)
          activePath = d
          toOrig = (p) => ({ x: (p.x - bulbOff) / s, y: (p.y - by) / s })
        }
        pathEl.setAttribute('d', activePath)
        if (glowEl) glowEl.setAttribute('d', activePath)
      }

      totalLength = pathEl.getTotalLength()
      sIdea = findLengthOnPath(pathEl, totalLength, 0, (pt) => {
        const p = toOrig(pt)
        return p.x > 960 && p.y > 185
      })
      sBuild = findLengthOnPath(pathEl, totalLength, sIdea, (pt) => {
        const p = toOrig(pt)
        return p.x < 840 && p.y > 430
      })
      sShip = findLengthOnPath(pathEl, totalLength, sBuild, (pt) => {
        const p = toOrig(pt)
        return p.x > 940 && p.y > 575
      })

      if (isReduced) {
        gsap.set(pathEl, { strokeDasharray: 'none', strokeDashoffset: 0, opacity: 1 })
        if (glowGroupEl) glowGroupEl.style.opacity = '0'
        if (tipEl) tipEl.style.opacity = '0'
      } else {
        const offset = Math.max(0, totalLength * (1 - anim.progress))
        pathEl.style.strokeDasharray = String(totalLength)
        pathEl.style.strokeDashoffset = String(offset)
      }
    }

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const headlineEl = ideaEl.querySelector('h2')
      const headlineLines = Array.from(ideaEl.querySelectorAll('[data-idea-line]'))
      const stageCards = {
        idea: ideaEl.querySelector('[data-idea-stage="idea"]'),
        build: ideaEl.querySelector('[data-idea-stage="build"]'),
        ship: ideaEl.querySelector('[data-idea-stage="ship"]'),
      }

      gsap.set(headlineLines, { opacity: 0, y: 30, filter: 'blur(22px)' })

      const stageTls = {}
      Object.entries(stageCards).forEach(([key, card]) => {
        if (!card) return
        const heading = card.querySelector('h3')
        const subtext = card.querySelector('p')
        const tl = gsap.timeline({ paused: true })
        if (heading) {
          gsap.set(heading, { opacity: 0, y: 18, filter: 'blur(18px)' })
          tl.to(heading, {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.95,
            ease: 'power2.out',
          })
        }
        if (subtext) {
          gsap.set(subtext, { opacity: 0, y: 16, filter: 'blur(16px)' })
          tl.to(
            subtext,
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 1.0,
              ease: 'power2.out',
            },
            '>-0.15'
          )
        }
        stageTls[key] = tl
      })

      const shiftLines = Array.from(ideaEl.querySelectorAll('[data-idea-shift]'))
      const getShiftAmp = () => {
        const vw = window.innerWidth
        if (vw >= 880) return Math.min(34, (30 / 1440) * vw)
        if (vw >= 600) return 22
        return 18
      }

      const shiftTweens = shiftLines.map((lineEl, index) => {
        const dir = index % 2 === 0 ? -1 : 1
        return gsap.fromTo(
          lineEl,
          { x: () => dir * getShiftAmp() },
          {
            x: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: ideaEl,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        )
      })

      const revealState = { idea: false, build: false, ship: false }

      const headlineTl = gsap.timeline({ paused: true }).to(headlineLines, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.05,
        ease: 'power2.out',
        stagger: 0.2,
      })

      const headlineTrigger = headlineEl
        ? ScrollTrigger.create({
            trigger: headlineEl,
            start: 'top 86%',
            onEnter: () => headlineTl.play(),
            onLeaveBack: () => headlineTl.reverse(),
          })
        : null

      const syncReveals = () => {
        const drawnLen = Math.max(0, totalLength * anim.progress)
        const offset = Math.max(0, totalLength - drawnLen)
        const visibleOpacity = drawnLen > 0.5 ? '1' : '0'
        const hasTip = drawnLen > 0.5 && totalLength > 0
        const tipPt = hasTip ? pathEl.getPointAtLength(Math.min(totalLength, drawnLen)) : null
        pathEl.style.strokeDashoffset = String(offset)
        pathEl.style.opacity = visibleOpacity

        if (glowEl && glowGroupEl) {
          if (tipPt) {
            const trailStart = Math.max(0, drawnLen - 150)
            const glowLen = drawnLen - trailStart
            glowEl.style.strokeDasharray = `${glowLen.toFixed(2)} ${(totalLength + 200).toFixed(2)}`
            glowEl.style.strokeDashoffset = `${(-trailStart).toFixed(2)}`
            glowMaskCircleEl?.setAttribute(
              'transform',
              `translate(${tipPt.x.toFixed(2)} ${tipPt.y.toFixed(2)})`
            )
            glowGroupEl.style.opacity = '1'
          } else {
            glowGroupEl.style.opacity = '0'
          }
        }

        if (tipEl) {
          if (tipPt) {
            tipEl.setAttribute('transform', `translate(${tipPt.x.toFixed(2)} ${tipPt.y.toFixed(2)})`)
            tipEl.style.opacity = '1'
          } else {
            tipEl.style.opacity = '0'
          }
        }

        const checks = [
          ['idea', sIdea, Math.max(0, sIdea - 60), stageTls.idea],
          ['build', sBuild, Math.max(0, sBuild - 60), stageTls.build],
          ['ship', sShip, Math.max(0, sShip - 60), stageTls.ship],
        ]

        checks.forEach(([key, showAt, hideBelow, tl]) => {
          if (drawnLen >= showAt && !revealState[key]) {
            revealState[key] = true
            tl.play()
          } else if (drawnLen < hideBelow && revealState[key]) {
            revealState[key] = false
            tl.reverse()
          }
        })
      }

      syncGeometry(false)
      let lastRect = ideaEl.getBoundingClientRect()

      const tween = gsap.fromTo(
        anim,
        { progress: 0 },
        {
          progress: 1,
          ease: 'none',
          immediateRender: false,
          onUpdate: syncReveals,
          scrollTrigger: {
            trigger: ideaEl,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.5,
          },
        }
      )

      ScrollTrigger.refresh()
      syncReveals()

      const ro = new ResizeObserver(() => {
        const nextRect = ideaEl.getBoundingClientRect()
        if (
          Math.abs(nextRect.width - lastRect.width) < 2 &&
          Math.abs(nextRect.height - lastRect.height) < 2
        ) {
          return
        }
        lastRect = nextRect
        syncGeometry(false)
        ScrollTrigger.refresh()
        syncReveals()
      })
      ro.observe(ideaEl)

      return () => {
        ro.disconnect()
        headlineTrigger?.kill()
        tween.scrollTrigger?.kill()
        tween.kill()
        shiftTweens.forEach((t) => {
          t.scrollTrigger?.kill()
          t.kill()
        })
        headlineTl.kill()
        Object.values(stageTls).forEach((tl) => tl.kill())
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      syncGeometry(true)
      gsap.set(
        ideaEl.querySelectorAll(
          '[data-idea-shift], [data-idea-line], [data-idea-stage] h3, [data-idea-stage] p'
        ),
        {
          opacity: 1,
          x: 0,
          y: 0,
          filter: 'blur(0px)',
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="idea"
      className="relative overflow-hidden bg-black text-canvas min-[880px]:min-h-dvh"
    >
      <div className="@container relative flex w-full flex-col [--u:0.069444444cqw] min-[600px]:block min-[880px]:min-h-dvh">
        {/* Continuous section-wide SVG path (mobile wraps below headline, tablet/desktop align to seam) */}
        <svg
          viewBox="0 0 1040 1009"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="geometricPrecision"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="idea-tip-glow">
              <stop offset="0%" stopColor="#FF2A2F" stopOpacity="0.75" />
              <stop offset="50%" stopColor="#FF1D22" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FF1D22" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="idea-tail-fade">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="35%" stopColor="white" stopOpacity="0.55" />
              <stop offset="70%" stopColor="white" stopOpacity="0.15" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask
              id="idea-tail-mask"
              maskUnits="userSpaceOnUse"
              x="-500"
              y="-500"
              width="6000"
              height="6000"
            >
              <circle ref={glowMaskCircleRef} r="125" fill="url(#idea-tail-fade)" />
            </mask>
          </defs>
          <g ref={glowGroupRef} mask="url(#idea-tail-mask)" style={{ opacity: 0 }}>
            <path
              ref={glowPathRef}
              d={IDEA_PATH}
              stroke="#FF3B3F"
              strokeOpacity="0.75"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 7px rgba(255, 29, 34, 0.9))' }}
            />
          </g>
          <path
            ref={pathRef}
            d={IDEA_PATH}
            stroke="#FF1D22"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g ref={tipRef} style={{ opacity: 0 }}>
            <circle r="18" fill="url(#idea-tip-glow)" />
            <circle
              r="8"
              fill="none"
              stroke="#FF1D22"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <circle r="4" fill="#FF3B3F" />
          </g>
        </svg>

        {/* Lightbulb spatial anchor box + IDEA / BUILD / SHIP stage callouts */}
        <div
          ref={bulbBoxRef}
          className="pointer-events-none relative max-[599px]:order-2 max-[599px]:mx-auto max-[599px]:mb-10 max-[599px]:w-[min(36vw,144px)] max-[599px]:aspect-[317/1009] min-[600px]:max-[879px]:ml-[19px] max-[879px]:sm:ml-[23px] min-[600px]:max-[879px]:w-[min(calc(100%-76px),660px)] min-[600px]:max-[879px]:aspect-[1040/1009] min-[880px]:static"
        >
          {/* IDEA */}
          <div
            data-idea-stage="idea"
            className="pointer-events-auto absolute max-[599px]:top-[20%] max-[599px]:left-[calc(100%+12px)] min-[600px]:max-[879px]:top-[18.5%] min-[600px]:max-[879px]:left-[calc(100%+0.75rem)] min-[880px]:top-[19.7%] min-[880px]:left-[var(--idea-left,calc(1179*var(--u)))] min-[880px]:w-[min(calc(234*var(--u)),calc(100%-var(--idea-left,calc(1179*var(--u)))-20px))]"
          >
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-canvas/85 min-[600px]:text-sm min-[880px]:font-sans min-[880px]:text-[max(1.125rem,calc(21*var(--u)))] min-[880px]:font-bold min-[880px]:tracking-[-0.02em] min-[880px]:text-canvas">
              {STEPS[0].title}
            </h3>
            <p className="mt-1.5 hidden font-sans text-[max(0.875rem,calc(17*var(--u)))] leading-[1.4] font-light tracking-[-0.015em] text-canvas/85 min-[880px]:block">
              {STEPS[0].description}
            </p>
          </div>

          {/* BUILD */}
          <div
            data-idea-stage="build"
            className="pointer-events-auto absolute max-[599px]:top-[45%] max-[599px]:right-[74%] text-right min-[600px]:max-[879px]:top-[46%] min-[600px]:max-[879px]:right-[27%] min-[880px]:top-[46%] min-[880px]:left-auto min-[880px]:right-[var(--build-right,calc(535.5*var(--u)))] min-[880px]:w-[max(13.75rem,calc(223*var(--u)))] min-[880px]:text-left"
          >
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-canvas/85 min-[600px]:text-sm min-[880px]:font-sans min-[880px]:text-[max(1.125rem,calc(21*var(--u)))] min-[880px]:font-bold min-[880px]:tracking-[-0.02em] min-[880px]:text-canvas">
              {STEPS[1].title}
            </h3>
            <p className="mt-1.5 hidden font-sans text-[max(0.875rem,calc(17*var(--u)))] leading-[1.4] font-light tracking-[-0.015em] text-canvas/85 min-[880px]:block">
              {STEPS[1].description}
            </p>
          </div>

          {/* SHIP */}
          <div
            data-idea-stage="ship"
            className="pointer-events-auto absolute max-[599px]:top-[59%] max-[599px]:left-[calc(84.1%+12px)] min-[600px]:max-[879px]:top-[58%] min-[600px]:max-[879px]:left-[calc(98%+0.65rem)] min-[880px]:top-[58.6%] min-[880px]:left-[var(--ship-left,calc(1132*var(--u)))] min-[880px]:w-[min(calc(265*var(--u)),calc(100%-var(--ship-left,calc(1132*var(--u)))-20px))]"
          >
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-canvas/85 min-[600px]:text-sm min-[880px]:font-sans min-[880px]:text-[max(1.125rem,calc(21*var(--u)))] min-[880px]:font-bold min-[880px]:tracking-[-0.02em] min-[880px]:text-canvas">
              {STEPS[2].title}
            </h3>
            <p className="mt-1.5 hidden font-sans text-[max(0.875rem,calc(17*var(--u)))] leading-[1.4] font-light tracking-[-0.015em] text-canvas/85 min-[880px]:block">
              {STEPS[2].description}
            </p>
          </div>
        </div>

        {/* Headline: centered & larger above bulb on mobile, left side on tablet & desktop */}
        <h2 className="relative z-10 max-w-fit max-[599px]:order-1 max-[599px]:mx-auto max-[599px]:px-10 max-[599px]:pt-11 max-[599px]:pb-6 max-[599px]:text-center font-sans text-[clamp(2.55rem,11.2vw,3.5rem)] font-bold uppercase tracking-[-0.03em] leading-[0.88] min-[600px]:max-[879px]:absolute min-[600px]:max-[879px]:top-[27%] min-[600px]:max-[879px]:left-9 min-[600px]:max-[879px]:max-w-[44%] min-[600px]:max-[879px]:text-[clamp(2.2rem,5.5vw,3.2rem)] min-[880px]:max-[1120px]:absolute min-[880px]:max-[1120px]:top-[27%] min-[880px]:max-[1120px]:left-[calc(60*var(--u))] min-[880px]:max-[1120px]:text-[4.6vw] min-[1121px]:absolute min-[1121px]:top-[27%] min-[1121px]:left-[calc(60*var(--u))] min-[1121px]:text-[max(2.25rem,min(calc(86*var(--u)),9.8dvh))]">
          <span data-idea-shift className="block">
            <span data-idea-line className="block">
              FROM REAL
            </span>
          </span>
          <span data-idea-shift className="block">
            <span data-idea-line className="block">
              HUMAN
            </span>
          </span>
          <span data-idea-shift className="block">
            <span data-idea-line className="block">
              NEEDS TO
            </span>
          </span>
          <span data-idea-shift className="block">
            <span data-idea-line className="block">
              SOFTWARE
            </span>
          </span>
          <span data-idea-shift className="block">
            <span data-idea-line className="block text-signal">
              THAT CLICKS.
            </span>
          </span>
        </h2>
      </div>
    </section>
  )
}
