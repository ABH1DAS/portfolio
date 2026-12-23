import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { blurProps, isMobilePerfDevice } from '../utils/motionConfig'

gsap.registerPlugin(ScrollTrigger)

const PROJ_CARD_KEYS = ['reported', 'located', 'filed', 'reviewed', 'assigned', 'resolved']

const CHECK_ITEMS = [
  { label: 'Location verified', checked: true },
  { label: 'Photo verified', checked: true },
  { label: 'Priority set', checked: false },
]

function CardReported({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-proj-card="reported"
      className="relative select-none"
      style={{
        width: 'calc(145.5 * var(--s))',
        height: 'calc(208 * var(--s))',
      }}
    >
      <div
        data-proj-motion="reported"
        className="relative flex size-full flex-col border-[#444444] bg-[#F3F3F3] shadow-[0_1px_0_rgba(0,0,0,0.04)] origin-center min-[880px]:origin-top-left"
        style={{
          borderWidth: 'calc(1.5 * var(--s))',
          borderRadius: 'calc(18 * var(--s))',
          paddingTop: 'calc(15 * var(--s))',
          paddingLeft: 'calc(10 * var(--s))',
          paddingRight: 'calc(10 * var(--s))',
          paddingBottom: 'calc(12 * var(--s))',
        }}
      >
        {/* Top speaker pill */}
        <div
          className="mx-auto rounded-full bg-black"
          style={{
            width: 'calc(28 * var(--s))',
            height: 'calc(4.5 * var(--s))',
            marginBottom: 'calc(11 * var(--s))',
          }}
        />

        {/* Pothole hatch preview box */}
        <div
          className="relative w-full overflow-hidden border border-black bg-[#F3F3F3]"
          style={{
            height: 'calc(84 * var(--s))',
            borderWidth: 'calc(0.6 * var(--s))',
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-45deg, transparent 0px, transparent calc(6.5 * var(--s)), #45414A calc(6.5 * var(--s)), #45414A calc(7.4 * var(--s)))',
            }}
          />
          <svg viewBox="0 0 122 86" className="relative size-full" aria-hidden="true">
            <ellipse
              cx="61"
              cy="43"
              rx="29.5"
              ry="13.5"
              fill="#F3F3F3"
              stroke="#444444"
              strokeWidth="1.8"
            />
          </svg>
        </div>

        {/* Tag pill */}
        <div
          className="mt-[calc(9*var(--s))] inline-flex w-fit items-center justify-center rounded-full border-[#444444] bg-[#F3F3F3] font-sans font-normal uppercase text-black"
          style={{
            borderWidth: 'calc(0.6 * var(--s))',
            padding: 'calc(3 * var(--s)) calc(9 * var(--s))',
            fontSize: 'calc(7.5 * var(--s))',
            lineHeight: 1,
            letterSpacing: '0.03em',
          }}
        >
          POTHOLE
        </div>

        {/* Skeleton description lines */}
        <div
          className="mt-[calc(9*var(--s))] flex flex-col"
          style={{ gap: 'calc(4.5 * var(--s))' }}
        >
          <div
            className="w-full rounded-full bg-[#757575]"
            style={{ height: 'calc(3.2 * var(--s))' }}
          />
          <div
            className="w-[78%] rounded-full bg-[#757575]"
            style={{ height: 'calc(3.2 * var(--s))' }}
          />
        </div>

        {/* Red CTA bar */}
        <div
          className="mt-auto flex w-full items-center justify-center bg-signal font-sans font-medium uppercase text-white"
          style={{
            height: 'calc(20 * var(--s))',
            borderRadius: 'calc(4 * var(--s))',
            fontSize: 'calc(8.5 * var(--s))',
            letterSpacing: '0.06em',
          }}
        >
          REPORT
        </div>
      </div>

      {/* Caption */}
      <span
        data-proj-label
        className="pointer-events-none absolute font-sans font-normal uppercase tracking-[0.03em] text-black max-[879px]:-bottom-[calc(22*var(--s))] max-[879px]:left-0 min-[880px]:left-[calc(116*var(--s))] min-[880px]:top-[calc(236*var(--s))]"
        style={{ fontSize: 'max(0.6875rem, calc(12.5 * var(--s)))', whiteSpace: 'nowrap' }}
      >
        01 REPORTED
      </span>
    </div>
  )
}

function CardLocated({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-proj-card="located"
      className="relative select-none"
      style={{ width: 'calc(297 * var(--s))', height: 'calc(219 * var(--s))' }}
    >
      <span
        data-proj-label
        className="pointer-events-none block font-sans font-normal uppercase tracking-[0.03em] text-black min-[880px]:absolute min-[880px]:-top-[calc(30*var(--s))] min-[880px]:left-[calc(4*var(--s))]"
        style={{
          fontSize: 'max(0.6875rem, calc(12.5 * var(--s)))',
          marginBottom: 'calc(8 * var(--s))',
        }}
      >
        02 LOCATED
      </span>

      <div className="relative size-full min-[880px]:origin-top-left min-[880px]:-rotate-[7deg]">
        <div
          data-proj-motion="located"
          className="relative size-full overflow-hidden border-[#444444] bg-[#F3F3F3]"
          style={{
            borderWidth: 'calc(1 * var(--s))',
            borderRadius: 'calc(12 * var(--s))',
          }}
        >
        <svg viewBox="0 0 297 219" className="size-full" aria-hidden="true">
          {/* Map grid */}
          <line x1="99" y1="0" x2="99" y2="219" stroke="#757575" strokeWidth="1" />
          <line x1="198" y1="0" x2="198" y2="219" stroke="#757575" strokeWidth="1" />
          <line x1="0" y1="73" x2="297" y2="73" stroke="#757575" strokeWidth="1" />
          <line x1="0" y1="145" x2="297" y2="145" stroke="#757575" strokeWidth="1" />
          <line x1="25" y1="219" x2="155" y2="95" stroke="#AEAEB2" strokeWidth="1" />
          <line x1="155" y1="95" x2="297" y2="145" stroke="#AEAEB2" strokeWidth="1" />

          {/* Red pin centered cleanly over intersection */}
          <path
            d="M170.5 76.5 C170.5 85.4 162.7 92.6 153 92.6 C143.3 92.6 135.5 85.4 135.5 76.5 C135.5 67.6 143.3 60.5 153 60.5 C162.7 60.5 170.5 67.6 170.5 76.5 Z"
            fill="#FF1D22"
            stroke="#45414A"
            strokeWidth="1.2"
          />
          <path
            d="M138.8 84 L152.3 111.5 C152.7 112.2 153.6 112.2 154 111.5 L167.2 84 Z"
            fill="#FF1D22"
            stroke="#45414A"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M139.8 82.8 L166.2 82.8 L163.5 88.5 L142.5 88.5 Z" fill="#FF1D22" />
          <circle cx="153" cy="76.5" r="5.2" fill="#F3F3F3" />
        </svg>

        <span
          className="absolute font-sans font-normal uppercase tracking-[0.03em] text-black"
          style={{
            left: 'calc(12 * var(--s))',
            bottom: 'calc(9 * var(--s))',
            fontSize: 'calc(8.5 * var(--s))',
          }}
        >
          GPS LOCATION
        </span>
        </div>
      </div>
    </div>
  )
}

function CardFiled({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-proj-card="filed"
      className="relative select-none"
      style={{ width: 'calc(299 * var(--s))', height: 'calc(219 * var(--s))' }}
    >
      <span
        data-proj-label
        className="pointer-events-none block font-sans font-normal uppercase tracking-[0.03em] text-black min-[880px]:absolute min-[880px]:-top-[calc(26*var(--s))] min-[880px]:left-0"
        style={{
          fontSize: 'max(0.6875rem, calc(12.5 * var(--s)))',
          marginBottom: 'calc(8 * var(--s))',
        }}
      >
        03 FILED
      </span>

      <div className="relative size-full min-[880px]:origin-top-left min-[880px]:rotate-[6deg]">
        {/* Stacked shadow sheet behind */}
        <div
          className="pointer-events-none absolute border border-[#AEAEB2] bg-[#EFECE4]"
          style={{
            left: 'calc(16 * var(--s))',
            top: 'calc(15 * var(--s))',
            width: 'calc(290 * var(--s))',
            height: 'calc(212 * var(--s))',
          }}
        />

        {/* Front complaint card */}
        <div
          className="relative flex size-full flex-col border-[#45414A] bg-[#F3F3F3]"
          style={{
            borderWidth: 'calc(1.25 * var(--s))',
            paddingTop: 'calc(34 * var(--s))',
            paddingLeft: 'calc(15 * var(--s))',
            paddingRight: 'calc(20 * var(--s))',
            paddingBottom: 'calc(14 * var(--s))',
          }}
        >
          <span
            className="font-sans font-normal uppercase tracking-[0.06em] text-[#45414A]"
            style={{ fontSize: 'calc(9 * var(--s))' }}
          >
            COMPLAINT
          </span>
          <span
            className="mt-[calc(4*var(--s))] font-sans font-bold uppercase leading-none tracking-[-0.02em] text-[#45414A]"
            style={{ fontSize: 'calc(26 * var(--s))' }}
          >
            CMP-2041
          </span>

          <div
            className="mt-[calc(18*var(--s))] flex flex-col"
            style={{ gap: 'calc(9.5 * var(--s))' }}
          >
            <div
              className="w-[92%] rounded-full bg-[#757575]"
              style={{ height: 'calc(3.4 * var(--s))' }}
            />
            <div
              className="w-[74%] rounded-full bg-[#757575]"
              style={{ height: 'calc(3.4 * var(--s))' }}
            />
          </div>

          <div
            className="mt-[calc(24*var(--s))] inline-flex items-center justify-center rounded-full border border-signal font-sans font-normal uppercase tracking-[0.05em] text-[#45414A]"
            style={{
              width: 'calc(132 * var(--s))',
              height: 'calc(25 * var(--s))',
              fontSize: 'calc(11 * var(--s))',
            }}
          >
            ROAD-P2
          </div>

          <div
            className="mt-auto w-full border-t border-dashed border-black"
            style={{ borderTopWidth: 'calc(0.8 * var(--s))' }}
          />
        </div>
      </div>
    </div>
  )
}

function CardReviewed({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-proj-card="reviewed"
      className="relative select-none"
      style={{ width: 'calc(307 * var(--s))', height: 'calc(228 * var(--s))' }}
    >
      <div
        data-proj-motion="reviewed"
        className="flex size-full flex-col border-[#45414A] bg-[#F3F3F3]"
        style={{
          borderWidth: 'calc(1.25 * var(--s))',
          paddingTop: 'calc(28 * var(--s))',
          paddingLeft: 'calc(27 * var(--s))',
          paddingRight: 'calc(24 * var(--s))',
          paddingBottom: 'calc(24 * var(--s))',
        }}
      >
        <span
          className="font-sans font-bold uppercase tracking-[0.01em] text-black"
          style={{ fontSize: 'calc(14.5 * var(--s))', marginBottom: 'calc(22 * var(--s))' }}
        >
          AUTHORITY REVIEW
        </span>

        <div className="flex flex-col" style={{ gap: 'calc(15 * var(--s))' }}>
          {CHECK_ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex items-center"
              style={{ gap: 'calc(13 * var(--s))' }}
            >
              <span
                className="relative flex shrink-0 items-center justify-center border-[#45414A]"
                style={{
                  width: 'calc(17 * var(--s))',
                  height: 'calc(17 * var(--s))',
                  borderWidth: 'calc(1 * var(--s))',
                }}
              >
                {item.checked ? (
                  <svg
                    viewBox="0 0 20 20"
                    className="overflow-visible"
                    style={{
                      width: 'calc(21 * var(--s))',
                      height: 'calc(21 * var(--s))',
                      marginLeft: 'calc(3 * var(--s))',
                      marginBottom: 'calc(3 * var(--s))',
                    }}
                    aria-hidden="true"
                  >
                    <path
                      data-proj-tick
                      pathLength="1"
                      d="M2 10 L8.5 16.5 L19 2"
                      fill="none"
                      stroke="#FF1D22"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : null}
              </span>
              <span
                className="font-sans font-normal text-[#45414A]"
                style={{ fontSize: 'calc(13 * var(--s))', lineHeight: 1.1 }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Status footer row */}
        <div
          className="mt-auto flex items-center justify-between"
          style={{ gap: 'calc(10 * var(--s))' }}
        >
          <div
            className="inline-flex items-center border-[#45414A]"
            style={{
              width: 'calc(172 * var(--s))',
              height: 'calc(27 * var(--s))',
              borderRadius: 'calc(11.5 * var(--s))',
              borderWidth: 'calc(1 * var(--s))',
              paddingLeft: 'calc(10 * var(--s))',
              gap: 'calc(14 * var(--s))',
            }}
          >
            <span
              className="shrink-0 rounded-full bg-signal"
              style={{ width: 'calc(10 * var(--s))', height: 'calc(10 * var(--s))' }}
            />
            <span
              className="font-sans font-medium uppercase tracking-[0.03em] text-[#45414A]"
              style={{ fontSize: 'calc(9.5 * var(--s))' }}
            >
              UNDER REVIEW
            </span>
          </div>

          <div className="flex items-center" style={{ gap: 'calc(4 * var(--s))' }}>
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className="rounded-full border-[#45414A]"
                style={{
                  width: 'calc(23 * var(--s))',
                  height: 'calc(23 * var(--s))',
                  borderWidth: 'calc(1 * var(--s))',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <span
        data-proj-label
        className="pointer-events-none block font-sans font-normal uppercase tracking-[0.03em] text-black min-[880px]:absolute min-[880px]:left-[calc(8*var(--s))] min-[880px]:top-[calc(244*var(--s))]"
        style={{
          fontSize: 'max(0.6875rem, calc(12.5 * var(--s)))',
          marginTop: 'calc(8 * var(--s))',
        }}
      >
        04 REVIEWED
      </span>
    </div>
  )
}

function CardAssigned({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-proj-card="assigned"
      className="relative select-none"
      style={{ width: 'calc(289 * var(--s))', height: 'calc(168 * var(--s))' }}
    >
      <div className="relative size-full min-[880px]:origin-top-left min-[880px]:rotate-[10deg]">
        <div
          data-proj-motion="assigned"
          className="relative flex size-full items-center border-[#45414A] bg-[#F3F3F3]"
          style={{
            borderWidth: 'calc(2.5 * var(--s))',
            paddingLeft: 'calc(20 * var(--s))',
            paddingRight: 'calc(18 * var(--s))',
            gap: 'calc(20 * var(--s))',
          }}
        >
        {/* User silhouette */}
        <svg
          viewBox="0 0 82 86"
          className="shrink-0"
          style={{ width: 'calc(76 * var(--s))', height: 'calc(80 * var(--s))' }}
          aria-hidden="true"
        >
          <circle cx="41" cy="24" r="16.5" fill="#D1D1D6" stroke="#757575" strokeWidth="1.2" />
          <path
            d="M6 76 C6 58 21 48 41 48 C61 48 76 58 76 76 Z"
            fill="#D9D9D9"
            stroke="#757575"
            strokeWidth="1.2"
          />
        </svg>

        {/* Details */}
        <div className="flex flex-col">
          <span
            className="font-sans font-normal uppercase tracking-[0.05em] text-[#45414A]"
            style={{ fontSize: 'calc(9.5 * var(--s))' }}
          >
            ASSIGNED TO
          </span>
          <span
            data-proj-assign-wipe
            className="mt-[calc(4*var(--s))] inline-block font-sans font-bold uppercase tracking-[-0.01em] text-black"
            style={{ fontSize: 'calc(15.5 * var(--s))', lineHeight: 1.15 }}
          >
            FIELD TEAM B
          </span>
          <span
            className="mt-[calc(4*var(--s))] font-sans font-normal uppercase tracking-[0.03em] text-[#45414A]"
            style={{ fontSize: 'calc(9.5 * var(--s))' }}
          >
            ETA 48 H · ROADS DEPT
          </span>
        </div>

        {/* Traffic cone badge bottom-right */}
        <svg
          viewBox="0 0 32 42"
          className="absolute"
          style={{
            right: 'calc(22 * var(--s))',
            bottom: 'calc(10 * var(--s))',
            width: 'calc(26 * var(--s))',
            height: 'calc(34 * var(--s))',
          }}
          aria-hidden="true"
        >
          <polygon
            points="16,2 25,35 7,35"
            fill="#FF1D22"
            stroke="#000000"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <polygon points="11.5,19 20.5,19 21.4,22.2 10.6,22.2" fill="#FFFFFF" />
            <rect x="3" y="35" width="26" height="3.2" fill="#1E1E1E" />
          </svg>
        </div>
      </div>

      <span
        data-proj-label
        className="pointer-events-none block font-sans font-normal uppercase tracking-[0.03em] text-black max-[879px]:mt-[calc(20*var(--s))] min-[880px]:absolute min-[880px]:left-[calc(152*var(--s))] min-[880px]:top-[calc(226*var(--s))]"
        style={{
          fontSize: 'max(0.6875rem, calc(12.5 * var(--s)))',
        }}
      >
        05 ASSIGNED
      </span>
    </div>
  )
}

function CardResolved({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-proj-card="resolved"
      className="relative select-none"
      style={{ width: 'calc(291 * var(--s))', height: 'calc(168 * var(--s))' }}
    >
      <div
        data-proj-motion="resolved"
        className="relative size-full origin-center min-[880px]:origin-top-left"
      >
        <div className="flex items-center" style={{ gap: 'calc(10 * var(--s))' }}>
          {/* BEFORE tile */}
          <div className="flex flex-col">
            <div
              className="relative overflow-hidden border border-black bg-[#F3F3F3]"
              style={{
                width: 'calc(122 * var(--s))',
                height: 'calc(86 * var(--s))',
                borderWidth: 'calc(0.6 * var(--s))',
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, transparent 0px, transparent calc(6.5 * var(--s)), #45414A calc(6.5 * var(--s)), #45414A calc(7.4 * var(--s)))',
                }}
              />
              <svg viewBox="0 0 122 86" className="relative size-full" aria-hidden="true">
                <ellipse
                  cx="61"
                  cy="43"
                  rx="29.5"
                  ry="13.5"
                  fill="#F3F3F3"
                  stroke="#444444"
                  strokeWidth="1.8"
                />
              </svg>
            </div>
            <span
              className="mt-[calc(6*var(--s))] font-sans font-normal uppercase tracking-[0.04em] text-black"
              style={{ fontSize: 'calc(8.5 * var(--s))' }}
            >
              BEFORE
            </span>
          </div>

          {/* Red arrow */}
          <svg
            viewBox="0 0 22 16"
            className="shrink-0"
            style={{
              width: 'calc(20 * var(--s))',
              height: 'calc(14 * var(--s))',
              marginBottom: 'calc(16 * var(--s))',
            }}
            aria-hidden="true"
          >
            <line x1="1" y1="8" x2="19" y2="8" stroke="#FF1D22" strokeWidth="1.2" />
            <polyline
              points="13.5,2.5 19.5,8 13.5,13.5"
              fill="none"
              stroke="#FF1D22"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* AFTER tile */}
          <div className="flex flex-col">
            <div
              className="relative flex items-center justify-center border border-[#45414A] bg-[#F3F3F3]"
              style={{
                width: 'calc(124 * var(--s))',
                height: 'calc(86 * var(--s))',
                borderWidth: 'calc(0.6 * var(--s))',
              }}
            >
              <div
                className="w-full border-t border-dashed border-black"
                style={{ borderTopWidth: 'calc(0.8 * var(--s))' }}
              />
            </div>
            <span
              className="mt-[calc(6*var(--s))] font-sans font-normal uppercase tracking-[0.04em] text-black"
              style={{ fontSize: 'calc(8.5 * var(--s))' }}
            >
              AFTER
            </span>
          </div>
        </div>

        {/* RESOLVED pill */}
        <div
          className="mx-auto mt-[calc(10*var(--s))] flex items-center justify-center rounded-full bg-black font-sans font-medium uppercase tracking-[0.06em] text-white"
          style={{
            width: 'calc(108 * var(--s))',
            height: 'calc(21 * var(--s))',
            fontSize: 'calc(9.5 * var(--s))',
          }}
        >
          RESOLVED
        </div>
      </div>

      <span
        data-proj-label
        className="pointer-events-none block font-sans font-normal uppercase tracking-[0.03em] text-black min-[880px]:absolute min-[880px]:left-[calc(114*var(--s))] min-[880px]:top-[calc(162*var(--s))]"
        style={{
          fontSize: 'max(0.6875rem, calc(12.5 * var(--s)))',
          marginTop: 'calc(8 * var(--s))',
        }}
      >
        06 RESOLVED
      </span>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const reportedRef = useRef(null)
  const locatedRef = useRef(null)
  const filedRef = useRef(null)
  const reviewedRef = useRef(null)
  const assignedRef = useRef(null)
  const resolvedRef = useRef(null)

  useEffect(() => {
    const projEl = sectionRef.current
    if (!projEl) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const mobilePerf = isMobilePerfDevice()
      const kickerEl = projEl.querySelector('[data-proj-kicker]')
      const wordmarkEl = projEl.querySelector('[data-proj-wordmark]')
      const footerEl = projEl.querySelector('[data-proj-footer]')
      const footerLines = Array.from(projEl.querySelectorAll('[data-proj-footer-line]'))
      const exploreEl = projEl.querySelector('[data-proj-explore]')
      const tickEls = Array.from(projEl.querySelectorAll('[data-proj-tick]'))
      const assignWipeEl = projEl.querySelector('[data-proj-assign-wipe]')

      const motionEls = {
        reported: projEl.querySelector('[data-proj-motion="reported"]'),
        located: projEl.querySelector('[data-proj-motion="located"]'),
        reviewed: projEl.querySelector('[data-proj-motion="reviewed"]'),
        assigned: projEl.querySelector('[data-proj-motion="assigned"]'),
        resolved: projEl.querySelector('[data-proj-motion="resolved"]'),
      }

      if (kickerEl) {
        gsap.set(kickerEl, { opacity: 0, y: 12, ...blurProps(mobilePerf, 8) })
      }
      if (wordmarkEl) {
        gsap.set(wordmarkEl, { opacity: 0, y: 20, ...blurProps(mobilePerf, 24) })
      }
      if (footerLines.length > 0) {
        gsap.set(footerLines, { opacity: 0, y: 14, ...blurProps(mobilePerf, 10) })
      }
      if (exploreEl) {
        gsap.set(exploreEl, { opacity: 0, y: 12, ...blurProps(mobilePerf, 8) })
      }

      const kickerTl = gsap.timeline({ paused: true })
      if (kickerEl) {
        kickerTl.to(kickerEl, {
          opacity: 1,
          y: 0,
          ...blurProps(mobilePerf, 0),
          duration: 0.65,
          ease: 'power2.out',
        })
      }

      const kickerTrigger = ScrollTrigger.create({
        trigger: projEl,
        start: 'top 90%',
        onEnter: () => kickerTl.play(),
        onLeaveBack: () => kickerTl.reverse(),
      })

      const wordmarkTl = gsap.timeline({ paused: true })
      if (wordmarkEl) {
        wordmarkTl.to(wordmarkEl, {
          opacity: 1,
          y: 0,
          ...blurProps(mobilePerf, 0),
          duration: 1.05,
          ease: 'power2.out',
        })
      }

      const wordmarkTrigger = ScrollTrigger.create({
        trigger: projEl,
        start: 'top 76%',
        onEnter: () => wordmarkTl.play(),
        onLeaveBack: () => wordmarkTl.reverse(),
      })

      const footerTl = gsap.timeline({ paused: true })
      if (footerLines.length > 0) {
        footerTl.to(footerLines, {
          opacity: 1,
          y: 0,
          ...blurProps(mobilePerf, 0),
          duration: 0.72,
          stagger: 0.24,
          ease: 'power2.out',
        })
      }
      if (exploreEl) {
        footerTl.to(
          exploreEl,
          {
            opacity: 1,
            y: 0,
            ...blurProps(mobilePerf, 0),
            duration: 0.55,
            ease: 'power2.out',
          },
          '>-0.2'
        )
      }

      const footerTrigger = ScrollTrigger.create({
        trigger: footerEl || projEl,
        start: 'top 95%',
        onEnter: () => footerTl.play(),
        onLeaveBack: () => footerTl.reverse(),
      })

      const cardTls = {}
      const revealState = {
        reported: false,
        located: false,
        filed: false,
        reviewed: false,
        assigned: false,
        resolved: false,
      }

      if (motionEls.reported) {
        gsap.set(motionEls.reported, { rotation: 0 })
        cardTls.reported = gsap.timeline({ paused: true }).to(motionEls.reported, {
          rotation: 15,
          duration: 0.72,
          ease: 'power2.out',
        })
      }

      if (motionEls.located) {
        gsap.set(motionEls.located, { y: 0 })
        cardTls.located = gsap
          .timeline({ paused: true })
          .to(motionEls.located, {
            y: -16,
            duration: 0.45,
            ease: 'power2.out',
          })
          .to(motionEls.located, {
            y: 0,
            duration: 0.58,
            ease: 'power2.inOut',
          })
      }

      // 03 FILED stays completely static as-is

      if (motionEls.reviewed) {
        gsap.set(motionEls.reviewed, { x: -22 })
        if (tickEls.length > 0) {
          gsap.set(tickEls, { strokeDasharray: '1', strokeDashoffset: 1, opacity: 0 })
        }
        const reviewedTl = gsap.timeline({ paused: true }).to(motionEls.reviewed, {
          x: 0,
          duration: 0.68,
          ease: 'power2.out',
        })
        if (tickEls.length > 0) {
          reviewedTl.to(
            tickEls,
            {
              strokeDashoffset: 0,
              opacity: 1,
              duration: 0.36,
              stagger: 0.2,
              ease: 'power2.out',
            },
            '>-0.22'
          )
        }
        cardTls.reviewed = reviewedTl
      }

      if (motionEls.assigned) {
        gsap.set(motionEls.assigned, { y: 0 })
        if (assignWipeEl) {
          gsap.set(assignWipeEl, { clipPath: 'inset(0 100% 0 0)', opacity: 0 })
        }
        const assignedTl = gsap.timeline({ paused: true }).to(motionEls.assigned, {
          y: 12,
          duration: 0.65,
          ease: 'power2.out',
        })
        if (assignWipeEl) {
          assignedTl.to(
            assignWipeEl,
            {
              clipPath: 'inset(0 0% 0 0)',
              opacity: 1,
              duration: 0.62,
              ease: 'power2.out',
            },
            '<+0.12'
          )
        }
        cardTls.assigned = assignedTl
      }

      if (motionEls.resolved) {
        gsap.set(motionEls.resolved, { x: 0, rotation: 0 })
        cardTls.resolved = gsap.timeline({ paused: true }).to(motionEls.resolved, {
          x: 16,
          rotation: -5,
          duration: 0.7,
          ease: 'power2.out',
        })
      }

      let cachedPathData = ''
      let cardThresholds = []
      let projStartLen = 0

      const handleDraw = (event) => {
        const { pathEl, pathData, drawnLen, totalLength, ideaEndLen, projEndLen, projMeta } =
          event.detail || {}
        const segEnd = projEndLen || totalLength
        if (!pathEl || !projMeta || segEnd <= ideaEndLen) return

        if (pathData !== cachedPathData) {
          cachedPathData = pathData
          projStartLen = ideaEndLen
          const segSpan = segEnd - ideaEndLen

          if (projMeta.isDesktop) {
            cardThresholds = [
              { key: 'reported', len: ideaEndLen + segSpan * 0.14 },
              { key: 'located', len: ideaEndLen + segSpan * 0.25 },
              { key: 'filed', len: ideaEndLen + segSpan * 0.39 },
              { key: 'reviewed', len: ideaEndLen + segSpan * 0.62 },
              { key: 'assigned', len: ideaEndLen + segSpan * 0.74 },
              { key: 'resolved', len: ideaEndLen + segSpan * 0.87 },
            ]
          } else {
            const sampleCount = 64
            cardThresholds = PROJ_CARD_KEYS.map((key, idx) => {
              const ptTarget = projMeta.waypoints[idx]
              if (!ptTarget) return { key, len: ideaEndLen + segSpan * ((idx + 1) / 7) }
              let bestLen = ideaEndLen + segSpan * ((idx + 1) / 7)
              let bestDist = Infinity
              for (let s = 0; s <= sampleCount; s += 1) {
                const l = ideaEndLen + (segSpan * s) / sampleCount
                const pt = pathEl.getPointAtLength(l)
                const dist = Math.hypot(pt.x - ptTarget.x, pt.y - ptTarget.y)
                if (dist < bestDist) {
                  bestDist = dist
                  bestLen = l
                }
              }
              return { key, len: Math.max(ideaEndLen, bestLen - 40) }
            })
          }
        }

        cardThresholds.forEach(({ key, len }) => {
          const tl = cardTls[key]
          if (!tl) return
          const hideBelow = Math.max(projStartLen, len - 55)
          if (drawnLen >= len && !revealState[key]) {
            revealState[key] = true
            if (key === 'located') {
              tl.restart()
            } else {
              tl.play()
            }
          } else if (drawnLen < hideBelow && revealState[key]) {
            revealState[key] = false
            if (key !== 'located') {
              tl.reverse()
            }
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
        kickerTrigger.kill()
        wordmarkTrigger.kill()
        footerTrigger.kill()
        kickerTl.kill()
        wordmarkTl.kill()
        footerTl.kill()
        Object.values(cardTls).forEach((tl) => tl.kill())
        Object.values(motionEls).forEach((el) => {
          if (el) gsap.set(el, { clearProps: 'transform' })
        })
        gsap.set(
          [kickerEl, wordmarkEl, ...footerLines, exploreEl, ...tickEls, assignWipeEl].filter(Boolean),
          { clearProps: 'opacity,transform,filter,clipPath,strokeDasharray,strokeDashoffset' }
        )
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(projEl.querySelectorAll('[data-proj-motion]'), {
        clearProps: 'transform',
      })
      gsap.set(
        projEl.querySelectorAll(
          '[data-proj-kicker], [data-proj-wordmark], [data-proj-footer-line], [data-proj-explore], [data-proj-tick], [data-proj-assign-wipe]'
        ),
        { clearProps: 'opacity,transform,filter,clipPath,strokeDasharray,strokeDashoffset' }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden bg-canvas text-black min-[880px]:min-h-dvh"
    >
      <div className="@container relative z-[6] flex w-full flex-col [--u:0.069444444cqw] [--s:min(0.76px,0.22vw)] min-[440px]:[--s:0.86px] min-[600px]:[--s:min(0.92px,0.12vw)] min-[880px]:block min-[880px]:min-h-dvh min-[880px]:[--s:min(0.069444444cqw,0.099206349dvh)]">
        {/* Centered CIVEASE wordmark text (above unified red thread, behind workflow cards) */}
        <div className="pointer-events-none relative z-[6] max-[879px]:order-2 max-[879px]:px-6 max-[879px]:pt-3 max-[879px]:pb-7 min-[880px]:absolute min-[880px]:inset-0 min-[880px]:flex min-[880px]:items-center min-[880px]:justify-center">
          <h2
            data-proj-wordmark
            className="pointer-events-auto select-text w-full text-center font-sans font-bold uppercase tracking-[-0.03em] leading-[0.86] text-black max-[879px]:text-[clamp(3.3rem,17vw,6.8rem)] min-[880px]:whitespace-nowrap min-[880px]:text-[min(calc(320*var(--u)),calc(340*var(--s)))]"
          >
            CIVEASE
          </h2>
        </div>

        {/* Kicker top-left */}
        <div
          data-proj-kicker
          className="relative z-10 font-sans font-normal uppercase tracking-[0.04em] text-black max-[879px]:order-1 max-[879px]:px-6 max-[879px]:pt-10 max-[879px]:text-sm min-[880px]:absolute min-[880px]:left-[calc(33*var(--u))] min-[880px]:top-[5.65%] min-[880px]:text-[max(0.875rem,calc(18*var(--u)))]"
        >
          01 / CIVIC GRIEVANCE
        </div>

        {/* Desktop spatial workflow stage OR responsive tablet/mobile workflow stack */}
        <div className="relative z-10 max-[879px]:order-3 max-[879px]:flex max-[879px]:flex-col max-[879px]:gap-y-12 max-[879px]:px-5 max-[879px]:py-4 min-[600px]:max-[879px]:grid min-[600px]:max-[879px]:grid-cols-2 min-[600px]:max-[879px]:place-items-center min-[600px]:max-[879px]:gap-x-6 min-[600px]:max-[879px]:gap-y-16 min-[880px]:pointer-events-none min-[880px]:absolute min-[880px]:inset-0">
          {/* 01 REPORTED */}
          <div className="max-[599px]:self-start max-[599px]:ml-2 min-[880px]:absolute min-[880px]:left-[76.98%] min-[880px]:top-[7.44%]">
            <CardReported cardRef={reportedRef} />
          </div>

          {/* 02 LOCATED */}
          <div className="max-[599px]:self-end max-[599px]:mr-2 min-[880px]:absolute min-[880px]:left-[47.43%] min-[880px]:top-[20.9%]">
            <CardLocated cardRef={locatedRef} />
          </div>

          {/* 03 FILED */}
          <div className="max-[599px]:self-start max-[599px]:ml-2 min-[880px]:absolute min-[880px]:left-[19.43%] min-[880px]:top-[15.03%]">
            <CardFiled cardRef={filedRef} />
          </div>

          {/* 04 REVIEWED */}
          <div className="max-[599px]:self-end max-[599px]:mr-2 min-[880px]:absolute min-[880px]:left-[7.99%] min-[880px]:top-[57.39%]">
            <CardReviewed cardRef={reviewedRef} />
          </div>

          {/* 05 ASSIGNED */}
          <div className="max-[599px]:self-start max-[599px]:ml-2 min-[880px]:absolute min-[880px]:left-[40.57%] min-[880px]:top-[57.29%]">
            <CardAssigned cardRef={assignedRef} />
          </div>

          {/* 06 RESOLVED */}
          <div className="max-[599px]:self-end max-[599px]:mr-2 min-[880px]:absolute min-[880px]:left-[69.42%] min-[880px]:top-[66.79%]">
            <CardResolved cardRef={resolvedRef} />
          </div>
        </div>

        {/* Footer summary + EXPLORE PROJECT link */}
        <div
          data-proj-footer
          className="relative z-10 flex flex-col gap-6 max-[879px]:order-4 max-[879px]:px-6 max-[879px]:pt-10 max-[879px]:pb-12 min-[600px]:max-[879px]:flex-row min-[600px]:max-[879px]:items-end min-[600px]:max-[879px]:justify-between min-[880px]:absolute min-[880px]:inset-x-0 min-[880px]:bottom-[3.9%] min-[880px]:flex-row min-[880px]:items-end min-[880px]:justify-between min-[880px]:pl-[calc(33*var(--u))] min-[880px]:pr-[calc(53*var(--u))]"
        >
          <p className="select-text font-sans font-normal leading-[1.24] tracking-[-0.015em] text-black max-[879px]:text-[1.0625rem] min-[880px]:text-[max(1rem,min(calc(24*var(--u)),calc(26*var(--s))))]">
            <span data-proj-footer-line className="block">
              Report potholes, streetlights and garbage.
            </span>
            <span data-proj-footer-line className="block">
              Track every complaint from filing to fix.
            </span>
          </p>

          <a
            data-proj-explore
            data-cursor="view"
            href="https://civease-app.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Explore Project"
            className="group block w-fit cursor-pointer select-none"
          >
            <div className="w-[220px] border-t border-black pt-3 text-right font-sans text-sm font-normal uppercase tracking-[0.06em] text-black transition-colors duration-200 group-hover:border-signal group-hover:text-signal min-[880px]:w-[calc(266*var(--u))] min-[880px]:pt-[calc(14*var(--u))] min-[880px]:text-[max(0.875rem,calc(17*var(--u)))]">
              EXPLORE PROJECT
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
