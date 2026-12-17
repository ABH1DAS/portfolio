import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { blurProps, isMobilePerfDevice } from '../utils/motionConfig'

gsap.registerPlugin(ScrollTrigger)

const timelines = [
  {
    label: 'WEB DEVELOPMENT',
    lineY: 91,
    markerY: 92,
    labelY: 47,
    labelWidth: 270,
    height: 176,
    lineX: 121,
    items: [
      {
        title: 'Frontend Architecture',
        description: 'Fluid, accessible interfaces crafted with tactile micro-interactions.',
        textX: 224,
        markerX: 218,
        smallCopy: true,
      },
      {
        title: 'Backend Systems',
        description: 'Resilient APIs, relational/document datastores, and scalable server logic.',
        textX: 720,
        markerX: 720,
      },
    ],
  },
  {
    label: 'IOT',
    lineY: 95,
    markerY: 95,
    labelY: 94.5,
    labelWidth: 71,
    labelAlign: 'center',
    height: 186,
    lineX: 121,
    items: [
      {
        title: 'Sensors & Microcontrollers',
        description: 'Interfacing physical sensors (ESP32, Arduino) with low-latency communication.',
        textX: 298,
        markerX: 298,
      },
      {
        title: 'Real-time Telemetry',
        description: 'Streaming live time-series data over MQTT and WebSockets to custom dashboards.',
        textX: 800,
        markerX: 800,
      },
    ],
  },
  {
    label: 'AI & CREATIVE TECH',
    lineY: 89,
    markerY: 89,
    labelY: 62,
    labelWidth: 229,
    height: 225,
    lineX: 121,
    items: [
      {
        title: 'Applied Agentic AI',
        description: 'Harnessing LLM endpoints (Gemini API) and task pipelines for practical utility.',
        textX: 246,
        markerX: 246,
      },
      {
        title: 'Interactive Experiments',
        description: 'Prototyping playful proof-of-concepts, canvas animations, and creative code.',
        textX: 748,
        markerX: 748,
      },
    ],
  },
]

const desktop = (value) => `calc(${value} * var(--u))`
const desktopV = (value) => `calc(${value} * var(--v))`
const ITEM_WIDTH = 382

/** Binary-search the monotonic ScrollThread SVG path for the length where it reaches targetY. */
function findPathLengthAtY(pathEl, maxLength, targetY) {
  let lo = 0
  let hi = maxLength
  for (let i = 0; i < 18; i += 1) {
    const mid = (lo + hi) / 2
    if (pathEl.getPointAtLength(mid).y < targetY) {
      lo = mid
    } else {
      hi = mid
    }
  }
  return hi
}

function TimelineRow({ timeline }) {
  const { label, labelWidth, items } = timeline
  const [firstItem, secondItem] = items
  const rowBottomPad = Math.max(18, timeline.height - timeline.markerY - 22)
  const labelOffsetFromLine = timeline.lineY - timeline.labelY

  return (
    <section
      aria-label={label}
      data-capability-row
      className="relative max-[879px]:pl-8 max-[879px]:min-[600px]:pl-5 min-[880px]:pb-[var(--row-pb)]"
      style={{
        '--row-pb': desktopV(rowBottomPad),
        '--label-offset': desktopV(labelOffsetFromLine),
        '--label-w': desktopV(labelWidth),
        '--line-x': desktop(timeline.lineX),
      }}
    >
      <div className="relative">
        <h2
          data-capability-label
          className={`mb-3 font-mono text-xs font-medium tracking-[0.14em] text-black/65 min-[600px]:text-[13px] min-[880px]:pointer-events-none min-[880px]:absolute min-[880px]:bottom-[calc(11px+var(--label-offset))] min-[880px]:left-[calc(104*var(--u))] min-[880px]:m-0 min-[880px]:h-[calc(32*var(--v))] min-[880px]:w-[var(--label-w)] min-[880px]:-translate-x-1/2 min-[880px]:translate-y-1/2 min-[880px]:-rotate-90 min-[880px]:font-sans min-[880px]:text-[max(0.95rem,calc(24*var(--v)))] min-[880px]:leading-[1.05] min-[880px]:font-semibold min-[880px]:tracking-[-0.03em] min-[880px]:text-black ${
            timeline.labelAlign === 'center' ? 'min-[880px]:text-center' : ''
          }`}
        >
          {label}
        </h2>

        <span
          aria-hidden="true"
          data-timeline-line
          className="pointer-events-none hidden min-[600px]:block min-[600px]:absolute min-[600px]:right-6 min-[600px]:bottom-[10px] min-[600px]:-left-[21px] min-[600px]:h-[2px] min-[600px]:bg-signal min-[600px]:after:absolute min-[600px]:after:top-1/2 min-[600px]:after:right-0 min-[600px]:after:size-2 min-[600px]:after:-translate-y-1/2 min-[600px]:after:rounded-full min-[600px]:after:bg-signal min-[880px]:right-auto min-[880px]:left-[var(--line-x)] min-[880px]:w-[calc(1080*var(--u))]"
        />

        <ul className="grid gap-4 min-[600px]:grid-cols-2 min-[600px]:items-stretch min-[600px]:gap-6 min-[880px]:flex min-[880px]:items-stretch min-[880px]:gap-0">
          {items.map((item, index) => {
            const desktopMarginLeft =
              index === 0
                ? desktop(firstItem.textX)
                : desktop(secondItem.textX - firstItem.textX - ITEM_WIDTH)

            return (
              <li
                key={item.title}
                data-capability-item
                className="relative min-[600px]:flex min-[880px]:ml-[var(--item-ml)] min-[880px]:w-[calc(382*var(--u))] min-[880px]:shrink-0"
                style={{
                  '--item-ml': desktopMarginLeft,
                  '--marker-offset': desktop(item.markerX - item.textX),
                }}
              >
                <div className="relative flex w-full flex-col justify-between py-1.5 text-left min-[600px]:py-0 min-[600px]:pb-11 min-[880px]:pb-[max(44px,calc(46*var(--u)))]">
                  <span data-capability-copy className="block">
                    <span
                      data-capability-title
                      className="block font-sans text-[20px] leading-[1.2] font-semibold tracking-[-0.025em] min-[600px]:text-[22px] min-[880px]:text-[max(1.125rem,calc(26*var(--u)))] min-[880px]:leading-[1.08]"
                    >
                      {item.title}
                    </span>
                    <span
                      data-capability-desc
                      className="mt-1 block font-sans text-[15px] leading-[1.45] font-light tracking-[-0.02em] text-black/85 min-[600px]:mt-1.5 min-[880px]:mt-0 min-[880px]:text-[max(0.875rem,calc(var(--copy-size)*var(--u)))] min-[880px]:leading-[1.32] min-[880px]:text-black"
                      style={{ '--copy-size': item.smallCopy ? 18 : 19 }}
                    >
                      {item.description}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    data-capability-marker
                    className="pointer-events-none absolute top-[18px] -left-[21px] flex size-[22px] -translate-x-1/2 -translate-y-1/2 items-center justify-center min-[600px]:top-auto min-[600px]:bottom-[11px] min-[600px]:left-[11px] min-[600px]:translate-y-1/2 min-[880px]:left-[var(--marker-offset)]"
                  >
                    <span className="size-3 rounded-full bg-signal" />
                    <span className="absolute inset-0 rounded-full border border-signal" />
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default function Capabilities() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const capEl = sectionRef.current
    if (!capEl) return

    const mm = gsap.matchMedia()

    // Headline: line-by-line blurred reveal + opposite left/right shift on scroll
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const mobilePerf = isMobilePerfDevice()
      const revealLines = Array.from(capEl.querySelectorAll('[data-cap-line]'))
      const shiftLines = Array.from(capEl.querySelectorAll('[data-cap-shift]'))

      gsap.set(revealLines, { opacity: 0, y: 26, ...blurProps(mobilePerf, 16) })

      const headlineTl = gsap.timeline({ paused: true }).to(revealLines, {
        opacity: 1,
        y: 0,
        ...blurProps(mobilePerf, 0),
        duration: 0.95,
        ease: 'power2.out',
        stagger: 0.18,
      })

      const headlineTrigger = ScrollTrigger.create({
        trigger: capEl,
        start: 'top 84%',
        onEnter: () => headlineTl.play(),
        onLeaveBack: () => headlineTl.reverse(),
      })

      const getAmp = () => {
        const vw = window.innerWidth
        return vw >= 880 ? Math.min(22, (20 / 1440) * vw) : 14
      }

      const shiftTweens = shiftLines.map((lineEl, index) => {
        const dir = index % 2 === 0 ? -1 : 1
        return gsap.fromTo(
          lineEl,
          { x: () => dir * getAmp() },
          {
            x: () => -dir * getAmp(),
            ease: 'none',
            scrollTrigger: {
              trigger: capEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        )
      })

      return () => {
        headlineTrigger.kill()
        headlineTl.kill()
        shiftTweens.forEach((t) => {
          t.scrollTrigger?.kill()
          t.kill()
        })
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(capEl.querySelectorAll('[data-cap-shift], [data-cap-line]'), {
        opacity: 1,
        x: 0,
        y: 0,
        filter: 'blur(0px)',
      })
    })

    const attachScrollReveal = (entries) => {
      let cachedPathData = ''
      let thresholds = []

      const computeThresholds = (pathEl, pathData, maxLength) => {
        const parentRect = capEl.offsetParent?.getBoundingClientRect()
        if (!parentRect) return

        cachedPathData = pathData
        thresholds = entries.map(({ targetEl }) => {
          const rect = targetEl.getBoundingClientRect()
          const targetY = rect.top + rect.height / 2 - parentRect.top - 4
          return findPathLengthAtY(pathEl, maxLength, targetY)
        })
      }

      const handleDraw = (event) => {
        const { pathEl, pathData, drawnLen, capEndLen, totalLength } = event.detail || {}
        const maxCapLen = capEndLen ?? totalLength
        if (!pathEl || !maxCapLen) return

        if (pathData !== cachedPathData) {
          computeThresholds(pathEl, pathData, maxCapLen)
        }

        entries.forEach(({ timeline, state }, index) => {
          const threshold = thresholds[index]
          if (threshold == null) return

          if (drawnLen >= threshold && !state.revealed) {
            state.revealed = true
            timeline.play()
          } else if (drawnLen < Math.max(0, threshold - 48) && state.revealed) {
            state.revealed = false
            timeline.reverse()
          }
        })
      }

      let lastWidth = window.innerWidth
      const handleResize = () => {
        if (isMobilePerfDevice() && Math.abs(window.innerWidth - lastWidth) < 2) return
        lastWidth = window.innerWidth
        cachedPathData = ''
      }

      window.addEventListener('scrollthread:draw', handleDraw)
      window.addEventListener('resize', handleResize)
      window.dispatchEvent(new CustomEvent('scrollthread:request-draw'))

      return () => {
        window.removeEventListener('scrollthread:draw', handleDraw)
        window.removeEventListener('resize', handleResize)
        entries.forEach(({ timeline }) => timeline.kill())
      }
    }

    // Desktop & Tablet (>= 600px): sweep row line horizontally and reveal headings then subheadings
    mm.add('(min-width: 600px) and (prefers-reduced-motion: no-preference)', () => {
      const mobilePerf = isMobilePerfDevice()
      const rows = Array.from(capEl.querySelectorAll('[data-capability-row]'))
      const entries = rows.map((rowEl) => {
        const labelEl = rowEl.querySelector('[data-capability-label]')
        const lineEl = rowEl.querySelector('[data-timeline-line]')
        const titleEls = Array.from(rowEl.querySelectorAll('[data-capability-title]'))
        const descEls = Array.from(rowEl.querySelectorAll('[data-capability-desc]'))
        const markerDots = Array.from(rowEl.querySelectorAll('[data-capability-marker] > span'))

        gsap.set(labelEl, { opacity: 0, ...blurProps(mobilePerf, 12) })
        gsap.set(lineEl, { scaleX: 0, transformOrigin: 'left center' })
        gsap.set(titleEls, { opacity: 0, x: -18, y: 12, ...blurProps(mobilePerf, 14) })
        gsap.set(descEls, { opacity: 0, x: -14, y: 12, ...blurProps(mobilePerf, 14) })
        gsap.set(markerDots, { opacity: 0, scale: 0, transformOrigin: 'center center' })

        const tl = gsap.timeline({ paused: true })
        tl.to(lineEl, { scaleX: 1, duration: 0.68, ease: 'power3.out' }, 0).to(
          labelEl,
          { opacity: 1, ...blurProps(mobilePerf, 0), duration: 0.5, ease: 'power3.out' },
          0
        )

        titleEls.forEach((titleEl, idx) => {
          const descEl = descEls[idx]
          const itemDots = markerDots.slice(idx * 2, idx * 2 + 2)
          const at = 0.05 + idx * 0.18
          tl.to(
            itemDots,
            { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.6)' },
            at
          ).to(
            titleEl,
            {
              opacity: 1,
              x: 0,
              y: 0,
              ...blurProps(mobilePerf, 0),
              duration: 0.52,
              ease: 'power3.out',
            },
            at
          )
          if (descEl) {
            tl.to(
              descEl,
              {
                opacity: 1,
                x: 0,
                y: 0,
                ...blurProps(mobilePerf, 0),
                duration: 0.55,
                ease: 'power3.out',
              },
              at + 0.1
            )
          }
        })

        return { targetEl: lineEl, timeline: tl, state: { revealed: false } }
      })

      return attachScrollReveal(entries)
    })

    // Mobile (< 600px): reveal each capability heading then subheading cleanly as the vertical thread reaches its marker
    mm.add('(max-width: 599px) and (prefers-reduced-motion: no-preference)', () => {
      const mobilePerf = isMobilePerfDevice()
      const rows = Array.from(capEl.querySelectorAll('[data-capability-row]'))
      const entries = []

      rows.forEach((rowEl) => {
        const labelEl = rowEl.querySelector('[data-capability-label]')
        const items = Array.from(rowEl.querySelectorAll('[data-capability-item]'))
        if (labelEl) gsap.set(labelEl, { opacity: 0, ...blurProps(mobilePerf, 12) })

        items.forEach((itemEl, idx) => {
          const titleEl = itemEl.querySelector('[data-capability-title]')
          const descEl = itemEl.querySelector('[data-capability-desc]')
          const markerEl = itemEl.querySelector('[data-capability-marker]')
          const itemDots = Array.from(itemEl.querySelectorAll('[data-capability-marker] > span'))

          if (titleEl) gsap.set(titleEl, { opacity: 0, x: -14, y: 10, ...blurProps(mobilePerf, 14) })
          if (descEl) gsap.set(descEl, { opacity: 0, x: -10, y: 10, ...blurProps(mobilePerf, 14) })
          gsap.set(itemDots, { opacity: 0, scale: 0, transformOrigin: 'center center' })

          const tl = gsap.timeline({ paused: true })
          if (idx === 0 && labelEl) {
            tl.to(labelEl, { opacity: 1, ...blurProps(mobilePerf, 0), duration: 0.48, ease: 'power3.out' }, 0)
          }
          tl.to(
            itemDots,
            { opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(1.6)' },
            0
          )
          if (titleEl) {
            tl.to(
              titleEl,
              {
                opacity: 1,
                x: 0,
                y: 0,
                ...blurProps(mobilePerf, 0),
                duration: 0.5,
                ease: 'power3.out',
              },
              0
            )
          }
          if (descEl) {
            tl.to(
              descEl,
              {
                opacity: 1,
                x: 0,
                y: 0,
                ...blurProps(mobilePerf, 0),
                duration: 0.52,
                ease: 'power3.out',
              },
              0.1
            )
          }

          entries.push({ targetEl: markerEl, timeline: tl, state: { revealed: false } })
        })
      })

      return attachScrollReveal(entries)
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(
        capEl.querySelectorAll(
          '[data-capability-label], [data-capability-title], [data-capability-desc], [data-capability-marker] > span'
        ),
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="min-h-dvh overflow-x-clip bg-canvas text-black"
    >
      <div className="@container w-full">
        <div className="[--u:0.069444444cqw] [--v:min(var(--u),0.102dvh)] max-[879px]:px-5 max-[879px]:pt-16 max-[879px]:pb-14 max-[879px]:sm:px-6 min-[880px]:flex min-[880px]:min-h-dvh min-[880px]:flex-col min-[880px]:justify-between min-[880px]:pt-[min(7dvh,calc(80*var(--v)))] min-[880px]:pb-[min(2.2dvh,calc(24*var(--v)))]">
          <h1 className="font-sans text-[clamp(1.55rem,6.8vw,2.95rem)] leading-[0.94] font-bold tracking-[-0.03em] min-[600px]:ml-5 min-[880px]:ml-[calc(149*var(--u))] min-[880px]:text-[max(2.85rem,calc(78*var(--u)))] min-[880px]:leading-[0.8]">
            <span data-cap-shift className="block">
              <span data-cap-line className="block">
                FROM AN IDEA
              </span>
            </span>
            <span data-cap-shift className="block">
              <span data-cap-line className="block">
                TO A WORKING THING.
              </span>
            </span>
          </h1>
          <div className="mt-10 grid gap-9 min-[600px]:mt-12 min-[600px]:gap-10 min-[880px]:mt-[min(4.5dvh,calc(54*var(--v)))] min-[880px]:block">
            {timelines.map((timeline) => (
              <TimelineRow key={timeline.label} timeline={timeline} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}