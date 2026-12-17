import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { blurProps, isMobilePerfDevice } from '../utils/motionConfig'

gsap.registerPlugin(ScrollTrigger)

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

function findLengthOnSubpath(pathEl, startAt, endAt, predicate) {
  const samples = 140
  const span = Math.max(0, endAt - startAt)
  for (let i = 0; i <= samples; i += 1) {
    const len = startAt + (span * i) / samples
    const pt = pathEl.getPointAtLength(len)
    if (predicate(pt)) return len
  }
  return startAt + span * 0.8
}

export default function Idea() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ideaEl = sectionRef.current
    if (!ideaEl) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const mobilePerf = isMobilePerfDevice()
      const headlineEl = ideaEl.querySelector('h2')
      const headlineLines = Array.from(ideaEl.querySelectorAll('[data-idea-line]'))
      const stageCards = {
        idea: ideaEl.querySelector('[data-idea-stage="idea"]'),
        build: ideaEl.querySelector('[data-idea-stage="build"]'),
        ship: ideaEl.querySelector('[data-idea-stage="ship"]'),
      }

      gsap.set(headlineLines, { opacity: 0, y: 30, ...blurProps(mobilePerf, 22) })

      const stageTls = {}
      Object.entries(stageCards).forEach(([key, card]) => {
        if (!card) return
        const heading = card.querySelector('h3')
        const subtext = card.querySelector('p')
        const tl = gsap.timeline({ paused: true })
        if (heading) {
          gsap.set(heading, { opacity: 0, y: 18, ...blurProps(mobilePerf, 18) })
          tl.to(heading, {
            opacity: 1,
            y: 0,
            ...blurProps(mobilePerf, 0),
            duration: 0.95,
            ease: 'power3.out',
          })
        }
        if (subtext) {
          gsap.set(subtext, { opacity: 0, y: 16, ...blurProps(mobilePerf, 16) })
          tl.to(
            subtext,
            {
              opacity: 1,
              y: 0,
              ...blurProps(mobilePerf, 0),
              duration: 0.95,
              ease: 'power3.out',
            },
            '<+0.08'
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

      const headlineTl = gsap.timeline({ paused: true }).to(headlineLines, {
        opacity: 1,
        y: 0,
        ...blurProps(mobilePerf, 0),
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

      const revealState = { idea: false, build: false, ship: false }
      let cachedPathData = ''
      let sIdea = 0
      let sBuild = 0
      let sShip = 0

      const handleDraw = (event) => {
        const { pathEl, pathData, drawnLen, capEndLen, ideaEndLen, ideaMeta } =
          event.detail || {}
        if (!pathEl || !ideaMeta || ideaEndLen <= capEndLen) return

        if (pathData !== cachedPathData) {
          cachedPathData = pathData
          const { s, originX, originY } = ideaMeta
          const toOrig = (pt) => ({ x: (pt.x - originX) / s, y: (pt.y - originY) / s })

          sIdea = findLengthOnSubpath(pathEl, capEndLen, ideaEndLen, (pt) => {
            const p = toOrig(pt)
            return p.x > 960 && p.y > 185
          })
          sBuild = findLengthOnSubpath(pathEl, sIdea, ideaEndLen, (pt) => {
            const p = toOrig(pt)
            return p.x < 840 && p.y > 430
          })
          sShip = findLengthOnSubpath(pathEl, sBuild, ideaEndLen, (pt) => {
            const p = toOrig(pt)
            return p.x > 940 && p.y > 575
          })
        }

        const checks = [
          ['idea', sIdea, Math.max(capEndLen, sIdea - 60), stageTls.idea],
          ['build', sBuild, Math.max(capEndLen, sBuild - 60), stageTls.build],
          ['ship', sShip, Math.max(capEndLen, sShip - 60), stageTls.ship],
        ]

        checks.forEach(([key, showAt, hideBelow, tl]) => {
          if (!tl) return
          if (drawnLen >= showAt && !revealState[key]) {
            revealState[key] = true
            tl.play()
          } else if (drawnLen < hideBelow && revealState[key]) {
            revealState[key] = false
            tl.reverse()
          }
        })
      }

      let lastWidth = window.innerWidth
      const handleInvalidate = () => {
        if (isMobilePerfDevice() && Math.abs(window.innerWidth - lastWidth) < 2) return
        lastWidth = window.innerWidth
        cachedPathData = ''
      }

      window.addEventListener('scrollthread:draw', handleDraw)
      window.addEventListener('resize', handleInvalidate)
      window.dispatchEvent(new CustomEvent('scrollthread:request-draw'))

      return () => {
        window.removeEventListener('scrollthread:draw', handleDraw)
        window.removeEventListener('resize', handleInvalidate)
        headlineTrigger?.kill()
        shiftTweens.forEach((t) => {
          t.scrollTrigger?.kill()
          t.kill()
        })
        headlineTl.kill()
        Object.values(stageTls).forEach((tl) => tl.kill())
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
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
      <div className="@container relative z-[6] flex w-full flex-col [--u:0.069444444cqw] min-[600px]:block min-[880px]:min-h-dvh">
        {/* Lightbulb spatial anchor box + IDEA / BUILD / SHIP stage callouts */}
        <div
          data-idea-bulb
          className="pointer-events-none relative z-10 max-[599px]:order-2 max-[599px]:mx-auto max-[599px]:mb-10 max-[599px]:w-[min(36vw,144px)] max-[599px]:aspect-[317/1009] min-[600px]:max-[879px]:ml-[19px] max-[879px]:sm:ml-[23px] min-[600px]:max-[879px]:w-[min(calc(100%-76px),660px)] min-[600px]:max-[879px]:aspect-[1040/1009] min-[880px]:static"
        >
          {/* IDEA */}
          <div
            data-idea-stage="idea"
            className="pointer-events-auto absolute z-10 max-[599px]:top-[20%] max-[599px]:left-[calc(100%+12px)] min-[600px]:max-[879px]:top-[18.5%] min-[600px]:max-[879px]:left-[calc(100%+0.75rem)] min-[880px]:top-[19.7%] min-[880px]:left-[var(--idea-left,calc(1179*var(--u)))] min-[880px]:w-[min(calc(234*var(--u)),calc(100%-var(--idea-left,calc(1179*var(--u)))-20px))]"
          >
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.1em] text-canvas/85 min-[600px]:text-sm min-[880px]:font-sans min-[880px]:text-[max(1.125rem,calc(21*var(--u)))] min-[880px]:font-bold min-[880px]:tracking-[-0.02em] min-[880px]:text-canvas">
              {STEPS[0].title}
            </h3>
            <p className="mt-1.5 hidden font-sans text-[max(0.875rem,calc(17*var(--u)))] leading-[1.4] font-light tracking-[-0.015em] text-canvas/85 min-[880px]:block">
              {STEPS[0].description}
            </p>
          </div>

          {/* BUILD */}
          <div
            data-idea-stage="build"
            className="pointer-events-auto absolute z-10 max-[599px]:top-[45%] max-[599px]:right-[74%] text-right min-[600px]:max-[879px]:top-[46%] min-[600px]:max-[879px]:right-[27%] min-[880px]:top-[46%] min-[880px]:left-auto min-[880px]:right-[var(--build-right,calc(535.5*var(--u)))] min-[880px]:w-[max(13.75rem,calc(223*var(--u)))] min-[880px]:text-left"
          >
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.1em] text-canvas/85 min-[600px]:text-sm min-[880px]:font-sans min-[880px]:text-[max(1.125rem,calc(21*var(--u)))] min-[880px]:font-bold min-[880px]:tracking-[-0.02em] min-[880px]:text-canvas">
              {STEPS[1].title}
            </h3>
            <p className="mt-1.5 hidden font-sans text-[max(0.875rem,calc(17*var(--u)))] leading-[1.4] font-light tracking-[-0.015em] text-canvas/85 min-[880px]:block">
              {STEPS[1].description}
            </p>
          </div>

          {/* SHIP */}
          <div
            data-idea-stage="ship"
            className="pointer-events-auto absolute z-10 max-[599px]:top-[59%] max-[599px]:left-[calc(84.1%+12px)] min-[600px]:max-[879px]:top-[58%] min-[600px]:max-[879px]:left-[calc(98%+0.65rem)] min-[880px]:top-[58.6%] min-[880px]:left-[var(--ship-left,calc(1132*var(--u)))] min-[880px]:w-[min(calc(265*var(--u)),calc(100%-var(--ship-left,calc(1132*var(--u)))-20px))]"
          >
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.1em] text-canvas/85 min-[600px]:text-sm min-[880px]:font-sans min-[880px]:text-[max(1.125rem,calc(21*var(--u)))] min-[880px]:font-bold min-[880px]:tracking-[-0.02em] min-[880px]:text-canvas">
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
