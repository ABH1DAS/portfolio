import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import StrokeText from './StrokeText'
import { blurProps, isMobilePerfDevice } from '../utils/motionConfig'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE_LINES = [
  { text: 'EVERY PROJECT', dot: false },
  { text: 'CARRIES A', dot: false },
  { text: 'CURIOUS MIND', dot: true },
]

const BIO_LINES = [
  'Mine comes from learning in public, building small',
  'things often, and following ideas wherever they',
  'lead — whether into microcontrollers, web',
  'frameworks, or machine intelligence.',
]

const EXTRA_SKILLS = ['C++', 'Python', 'ESP32', 'MQTT', 'GSAP', 'Tailwind CSS']

function SkillIcon({ id }) {
  switch (id) {
    case 'c':
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <path
            d="M17.2 8.2a6.4 6.4 0 1 0 0 7.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.1"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <path
            d="M9.5 14.5c2.2 1.2 4.8.4 5.2-.9.3-1-1.3-1.5-2.6-2-1.4-.5-2.3-1.2-2-2.4.4-1.3 2.1-2.1 4.2-1.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M7.5 17.5c2.8.8 6.8.8 9.2 0M11.8 4.2c-.8 1.1.9 1.9.1 3.1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'js':
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <path
            d="M10.5 7.5v7.6a2.3 2.3 0 0 1-2.4 2.4c-1 0-1.7-.4-2.1-1.1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M18 9.8c-.4-1.3-1.5-2-2.8-2-1.4 0-2.4.8-2.4 2 0 1.2 1 1.7 2.5 2.2 1.6.5 2.8 1.1 2.8 2.6 0 1.5-1.2 2.5-3 2.5-1.6 0-2.8-.7-3.3-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'ts':
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="currentColor" />
          <text
            x="12"
            y="15.3"
            textAnchor="middle"
            fill="#000000"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="Exo 2, sans-serif"
          >
            TS
          </text>
        </svg>
      )
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="1.7" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      )
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="currentColor" />
          <path
            d="M9.1 15.5V8.6l6.7 8.4M15 8.6v4.6"
            fill="none"
            stroke="#000000"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
          <ellipse
            cx="12"
            cy="6.8"
            rx="6.5"
            ry="2.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.5 6.8v10.4c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6V6.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      )
    default:
      return null
  }
}

const CORE_SKILLS = [
  { id: 'c', label: 'C' },
  { id: 'java', label: 'Java' },
  { id: 'js', label: 'JavaScript' },
  { id: 'ts', label: 'TypeScript' },
  { id: 'react', label: 'React' },
  { id: 'nextjs', label: 'Next.js' },
  { id: 'sql', label: 'SQL' },
]

const getNameFontSize = () => {
  if (typeof window === 'undefined') return 62
  const vw = window.innerWidth
  const vh = window.innerHeight
  if (vw >= 880) return Math.round(Math.min((70 / 1440) * vw, (70 / 1025) * vh))
  return Math.round(Math.min(58, Math.max(38, vw * 0.084)))
}

export const About = () => {
  const sectionRef = useRef(null)
  const [showMoreSkills, setShowMoreSkills] = useState(false)
  const [nameFontSize, setNameFontSize] = useState(getNameFontSize)

  useEffect(() => {
    const syncNameSize = () => setNameFontSize(getNameFontSize())
    window.addEventListener('resize', syncNameSize)
    return () => window.removeEventListener('resize', syncNameSize)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const mobilePerf = isMobilePerfDevice()
      const kickerEl = el.querySelector('[data-about-kicker]')
      const shiftLines = Array.from(el.querySelectorAll('[data-about-shift]'))
      const headlineEls = Array.from(el.querySelectorAll('[data-about-headline-line]'))
      const bioEls = Array.from(el.querySelectorAll('[data-about-bio-line]'))
      const identityEl = el.querySelector('[data-about-identity]')
      const skillsHeaderEl = el.querySelector('[data-about-skills-header]')
      const skillEls = Array.from(el.querySelectorAll('[data-about-skill]'))
      const cardEls = Array.from(el.querySelectorAll('[data-about-info-card]'))

      const getShiftAmp = () => {
        const vw = window.innerWidth
        if (vw >= 880) return Math.min(34, (30 / 1440) * vw)
        if (vw >= 600) return 20
        return 12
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
              trigger: el,
              start: 'top bottom',
              end: 'top top',
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        )
      })

      if (kickerEl) gsap.set(kickerEl, { opacity: 0, y: 12, ...blurProps(mobilePerf, 6) })
      if (headlineEls.length) gsap.set(headlineEls, { opacity: 0, y: 24, ...blurProps(mobilePerf, 14) })
      if (bioEls.length) gsap.set(bioEls, { opacity: 0, y: 12, ...blurProps(mobilePerf, 7) })
      if (identityEl) gsap.set(identityEl, { opacity: 0, y: 12 })
      if (skillsHeaderEl) gsap.set(skillsHeaderEl, { opacity: 0, y: 10, ...blurProps(mobilePerf, 6) })
      if (skillEls.length) gsap.set(skillEls, { opacity: 0, y: 10, ...blurProps(mobilePerf, 6) })
      if (cardEls.length) gsap.set(cardEls, { opacity: 0, y: 16, ...blurProps(mobilePerf, 8) })

      const introTl = gsap.timeline({ paused: true })
      if (kickerEl) {
        introTl.to(kickerEl, {
          opacity: 1,
          y: 0,
          ...blurProps(mobilePerf, 0),
          duration: 0.6,
          ease: 'power2.out',
        })
      }
      if (headlineEls.length) {
        introTl.to(
          headlineEls,
          {
            opacity: 1,
            y: 0,
            ...blurProps(mobilePerf, 0),
            duration: 0.95,
            stagger: 0.18,
            ease: 'power2.out',
          },
          '<+0.1'
        )
      }
      if (bioEls.length) {
        introTl.to(
          bioEls,
          {
            opacity: 1,
            y: 0,
            ...blurProps(mobilePerf, 0),
            duration: 0.65,
            stagger: 0.12,
            ease: 'power2.out',
          },
          '<+0.25'
        )
      }
      if (identityEl) {
        introTl.to(
          identityEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
          },
          '<+0.18'
        )
      }

      const skillsBlockEl = el.querySelector('[data-about-skills]')
      const cardsBlockEl = el.querySelector('[data-about-cards]')

      const skillsTl = gsap.timeline({ paused: true })
      if (skillsHeaderEl) {
        skillsTl.to(skillsHeaderEl, {
          opacity: 1,
          y: 0,
          ...blurProps(mobilePerf, 0),
          duration: 0.55,
          ease: 'power2.out',
        })
      }
      if (skillEls.length) {
        skillsTl.to(
          skillEls,
          {
            opacity: 1,
            y: 0,
            ...blurProps(mobilePerf, 0),
            clearProps: 'transform,filter',
            duration: 0.48,
            stagger: 0.055,
            ease: 'power2.out',
          },
          '<+0.12'
        )
      }

      const cardsTl = gsap.timeline({ paused: true })
      if (cardEls.length) {
        cardsTl.to(cardEls, {
          opacity: 1,
          y: 0,
          ...blurProps(mobilePerf, 0),
          duration: 0.62,
          stagger: 0.14,
          ease: 'power2.out',
        })
      }

      const introTrigger = ScrollTrigger.create({
        trigger: el,
        start: 'top 82%',
        onEnter: () => introTl.play(),
        onLeaveBack: () => introTl.reverse(),
      })

      const skillsTrigger = skillsBlockEl
        ? ScrollTrigger.create({
            trigger: skillsBlockEl,
            start: 'top 90%',
            onEnter: () => skillsTl.play(),
            onLeaveBack: () => skillsTl.reverse(),
          })
        : null

      const cardsTrigger = cardsBlockEl
        ? ScrollTrigger.create({
            trigger: cardsBlockEl,
            start: 'top 92%',
            onEnter: () => cardsTl.play(),
            onLeaveBack: () => cardsTl.reverse(),
          })
        : null

      return () => {
        introTrigger.kill()
        skillsTrigger?.kill()
        cardsTrigger?.kill()
        shiftTweens.forEach((tw) => {
          tw.scrollTrigger?.kill()
          tw.kill()
        })
        introTl.kill()
        skillsTl.kill()
        cardsTl.kill()
        gsap.set(
          [
            kickerEl,
            ...shiftLines,
            ...headlineEls,
            ...bioEls,
            identityEl,
            skillsHeaderEl,
            ...skillEls,
            ...cardEls,
          ].filter(Boolean),
          { clearProps: 'opacity,transform,filter' }
        )
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(
        el.querySelectorAll(
          '[data-about-kicker], [data-about-shift], [data-about-headline-line], [data-about-bio-line], [data-about-identity], [data-about-skills-header], [data-about-skill], [data-about-info-card]'
        ),
        { clearProps: 'opacity,transform,filter' }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Me"
      className="relative overflow-hidden bg-black text-canvas min-[880px]:min-h-dvh"
    >
      <div className="@container relative z-[6] flex w-full flex-col [--u:0.069444444cqw] [--s:min(0.069444444cqw,0.09756dvh)] min-[880px]:min-h-dvh min-[880px]:flex-row min-[880px]:items-end min-[880px]:justify-between min-[880px]:px-[calc(48*var(--u))] min-[880px]:pt-[9.5vh] min-[880px]:pb-[5vh] max-[879px]:px-6 max-[879px]:pt-16 max-[879px]:pb-14">
        {/* Top / Main content block on left (eyebrow, heading, bio, identity, skills) */}
        <div className="relative z-10 flex flex-col min-[880px]:self-start min-[880px]:max-w-[calc(860*var(--u))]">
          {/* Eyebrow: red horizontal bar + ABOUT ME */}
          <div
            data-about-kicker
            className="flex items-center gap-[calc(14*var(--s))] max-[879px]:gap-3.5"
          >
            <span
              className="block h-[2.5px] shrink-0 bg-signal max-[879px]:w-16 min-[880px]:w-[calc(127*var(--s))]"
              aria-hidden="true"
            />
            <span className="font-sans font-normal uppercase tracking-[0.18em] text-[#AEAEB2] max-[879px]:text-xs min-[880px]:text-[max(0.875rem,calc(18*var(--s)))]">
              ABOUT ME
            </span>
          </div>

          {/* Primary Heading */}
          <h2 className="mt-5 font-sans font-bold uppercase tracking-[-0.02em] leading-[0.93] text-canvas max-[879px]:mt-4 max-[879px]:text-[clamp(2.7rem,10.2vw,5rem)] min-[880px]:mt-[calc(18*var(--s))] min-[880px]:text-[calc(94*var(--s))]">
            {HEADLINE_LINES.map(({ text, dot }) => (
              <span key={text} data-about-shift className="block will-change-transform">
                <span data-about-headline-line className="block">
                  {text}
                  {dot && <span className="text-signal">.</span>}
                </span>
              </span>
            ))}
          </h2>

          {/* Descriptive Paragraph */}
          <p className="mt-6 font-sans font-normal leading-[1.35] tracking-[0.005em] text-[#AEAEB2] max-[879px]:mt-5 max-[879px]:max-w-xl max-[879px]:text-[clamp(0.95rem,3.4vw,1.25rem)] min-[880px]:mt-[calc(22*var(--s))] min-[880px]:text-[max(0.95rem,calc(22*var(--s)))]">
            {BIO_LINES.map((line) => (
              <span key={line} data-about-bio-line className="block">
                {line}
              </span>
            ))}
          </p>

          {/* Identity Signature with vertical red accent bar */}
          <div
            data-about-identity
            className="mt-9 flex items-stretch gap-5 max-[879px]:mt-8 max-[879px]:gap-4 min-[880px]:mt-[calc(34*var(--s))] min-[880px]:gap-[calc(22*var(--s))]"
          >
            <span className="w-[2.5px] shrink-0 bg-signal" aria-hidden="true" />
            <div className="flex min-w-0 flex-1 flex-col">
              <StrokeText
                text="ABHIJEET"
                strokeColor="#EFECE4"
                fillColor="#EFECE4"
                strokeWidth={1.4}
                drawDuration={1.15}
                fillDelay={0.12}
                stagger={0.045}
                ease="power2.out"
                trigger="scroll"
                fillMode="wipe"
                wipeFrom="left"
                fontSize={nameFontSize}
                fontWeight={700}
                fontFamily="'Exo 2', sans-serif"
                letterSpacing={-1.2}
                hoverRedraw={true}
                className="stroke-text--left"
              />
              <StrokeText
                text="DAS."
                strokeColor="#FF1D22"
                fillColor="#FF1D22"
                strokeWidth={1.4}
                drawDuration={1.15}
                fillDelay={0.2}
                stagger={0.05}
                ease="power2.out"
                trigger="scroll"
                fillMode="wipe"
                wipeFrom="left"
                fontSize={nameFontSize}
                fontWeight={700}
                fontFamily="'Exo 2', sans-serif"
                letterSpacing={-1.2}
                hoverRedraw={true}
                className="stroke-text--left"
                style={{ marginTop: `${-Math.round(nameFontSize * 0.24)}px` }}
              />
              <span className="mt-1 font-sans font-normal tracking-[0.01em] text-[#AEAEB2] max-[879px]:text-sm min-[880px]:mt-[calc(4*var(--s))] min-[880px]:text-[max(0.85rem,calc(17*var(--s)))]">
                Software Development Student
              </span>
            </div>
          </div>
          {/* Skills (directly below Name on all viewports) */}
          <div
            data-about-skills
            className="relative z-20 mt-9 flex flex-col min-[880px]:mt-[calc(38*var(--s))] min-[880px]:max-w-[calc(575*var(--s))]"
          >
            <div
              data-about-skills-header
              className="flex items-center gap-3.5 min-[880px]:gap-[calc(14*var(--s))]"
            >
              <span
                className="block h-[2.5px] w-12 shrink-0 bg-signal min-[880px]:w-[calc(64*var(--s))]"
                aria-hidden="true"
              />
              <span className="font-sans font-normal uppercase tracking-[0.22em] text-[#AEAEB2] max-[879px]:text-xs min-[880px]:text-[max(0.75rem,calc(15*var(--s)))]">
                SKILLS
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5 min-[880px]:mt-[calc(16*var(--s))] min-[880px]:gap-[calc(10*var(--s))]">
              {CORE_SKILLS.map((skill) => (
                <div
                  key={skill.id}
                  data-about-skill
                  data-cursor="fill"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/95 px-4 py-2 font-sans text-sm font-medium text-canvas will-change-transform transition-[transform,translate,scale,border-color,background-color,box-shadow] duration-250 ease-out hover:-translate-y-1 hover:scale-[1.06] hover:border-signal/70 hover:bg-neutral-950 hover:shadow-[0_10px_22px_-10px_rgba(255,29,34,0.45)] min-[880px]:gap-[calc(10*var(--s))] min-[880px]:px-[calc(18*var(--s))] min-[880px]:py-[calc(9*var(--s))] min-[880px]:text-[max(0.85rem,calc(16*var(--s)))]"
                >
                  <SkillIcon id={skill.id} />
                  <span>{skill.label}</span>
                </div>
              ))}

              <button
                type="button"
                data-about-skill
                onClick={() => setShowMoreSkills((prev) => !prev)}
                aria-expanded={showMoreSkills}
                className="inline-flex cursor-pointer items-center rounded-full border border-white/15 bg-black/95 px-4 py-2 font-sans text-sm font-medium text-canvas will-change-transform transition-[transform,translate,scale,border-color,background-color,color,box-shadow] duration-250 ease-out hover:-translate-y-1 hover:scale-[1.06] hover:border-signal hover:bg-neutral-950 hover:text-signal hover:shadow-[0_10px_22px_-10px_rgba(255,29,34,0.45)] min-[880px]:px-[calc(18*var(--s))] min-[880px]:py-[calc(9*var(--s))] min-[880px]:text-[max(0.85rem,calc(16*var(--s)))]"
              >
                {showMoreSkills ? '− Less' : '+ More'}
              </button>
            </div>

            {showMoreSkills && (
              <div className="absolute top-full left-0 z-30 mt-2.5 flex w-full flex-wrap gap-2.5 max-[879px]:rounded-2xl max-[879px]:border max-[879px]:border-white/15 max-[879px]:bg-black/95 max-[879px]:p-3 max-[879px]:shadow-[0_18px_40px_rgba(0,0,0,0.9)] min-[880px]:mt-[calc(10*var(--s))] min-[880px]:w-max min-[880px]:max-w-[calc(720*var(--u))] min-[880px]:gap-[calc(10*var(--s))]">
                {EXTRA_SKILLS.map((label) => (
                  <div
                    key={label}
                    data-cursor="fill"
                    className="inline-flex items-center rounded-full border border-white/15 bg-black/95 px-4 py-2 font-sans text-sm font-medium text-[#AEAEB2] will-change-transform transition-[transform,translate,scale,border-color,background-color,color,box-shadow] duration-250 ease-out hover:-translate-y-1 hover:scale-[1.06] hover:border-signal/70 hover:bg-neutral-950 hover:text-canvas hover:shadow-[0_10px_22px_-10px_rgba(255,29,34,0.45)] min-[880px]:px-[calc(16*var(--s))] min-[880px]:py-[calc(9*var(--s))] min-[880px]:text-[max(0.85rem,calc(15*var(--s)))]"
                  >
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Dedicated tablet/mobile stage for ScrollThread fingerprint */}
        <div
          data-about-fingerprint
          aria-hidden="true"
          className="relative my-8 h-[290px] w-full min-[600px]:h-[340px] min-[880px]:hidden"
        />

        {/* Education & University Info Cards (bottom-right on desktop, bottom below fingerprint on tablet/mobile) */}
        <div
          data-about-cards
          className="relative z-10 grid grid-cols-1 gap-3.5 min-[540px]:grid-cols-2 min-[880px]:flex min-[880px]:self-end min-[880px]:gap-[calc(18*var(--s))]"
        >
            <div
              data-about-info-card
              className="rounded-2xl border border-white/12 bg-black/95 px-5 py-4 min-[880px]:min-w-[calc(252*var(--u))] min-[880px]:px-[calc(24*var(--s))] min-[880px]:py-[calc(20*var(--s))]"
            >
              <div className="flex items-center gap-2.5 text-signal">
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 10L12 5 2 10l10 5 10-5z" />
                  <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
                  <path d="M22 10v6" />
                </svg>
                <span className="font-sans text-xs font-normal uppercase tracking-[0.2em] text-[#AEAEB2]">
                  EDUCATION
                </span>
              </div>
              <p className="mt-3 font-sans text-base font-semibold leading-[1.3] text-canvas min-[880px]:mt-[calc(12*var(--s))] min-[880px]:text-[max(0.95rem,calc(18*var(--s)))]">
                Integrated MSc
                <br />
                Software Development
              </p>
            </div>

            <div
              data-about-info-card
              className="rounded-2xl border border-white/12 bg-black/95 px-5 py-4 min-[880px]:min-w-[calc(238*var(--u))] min-[880px]:px-[calc(24*var(--s))] min-[880px]:py-[calc(20*var(--s))]"
            >
              <div className="flex items-center gap-2.5 text-signal">
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 9l9-5 9 5H3z" />
                  <path d="M6 9v8M10 9v8M14 9v8M18 9v8" />
                  <path d="M3 17h18M2 20h20" />
                </svg>
                <span className="font-sans text-xs font-normal uppercase tracking-[0.2em] text-[#AEAEB2]">
                  UNIVERSITY
                </span>
              </div>
              <p className="mt-3 font-sans text-base font-semibold leading-[1.3] text-canvas min-[880px]:mt-[calc(12*var(--s))] min-[880px]:text-[max(0.95rem,calc(18*var(--s)))]">
                Gauhati University
              </p>
            </div>
          </div>
        </div>
    </section>
  )
}

export default About
