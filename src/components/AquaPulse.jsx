import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { blurProps, isMobilePerfDevice } from '../utils/motionConfig'

gsap.registerPlugin(ScrollTrigger)

const AQUA_CARD_KEYS = ['gauge', 'processor', 'oled', 'risk', 'sos']

function CardGauge({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-aqua-card="gauge"
      className="relative select-none"
      style={{
        width: 'calc(340 * var(--s))',
        height: 'calc(274 * var(--s))',
      }}
    >
      <div
        className="relative size-full"
        style={{
          paddingTop: 'calc(24 * var(--s))',
        }}
      >
        <div
          className="origin-bottom-left"
          style={{
            transform: 'rotate(-12deg)',
            transformOrigin: 'left bottom',
          }}
        >
          <div
            data-aqua-motion="gauge"
            className="relative origin-bottom-left"
          >
            {/* Cream water-level telemetry panel with outer & inner chart borders */}
            <div
              className="border-[#555555] bg-canvas text-[#2F2F2F] shadow-[0_1px_0_rgba(255,255,255,0.06)]"
              style={{
                width: 'calc(330 * var(--s))',
                height: 'calc(222 * var(--s))',
                borderWidth: 'calc(1.5 * var(--s))',
                padding: 'calc(6 * var(--s))',
              }}
            >
              <div
                className="flex size-full flex-col border-[#2F2F2F]"
                style={{
                  borderWidth: 'calc(1.4 * var(--s))',
                  padding: 'calc(12 * var(--s)) calc(16 * var(--s))',
                }}
              >
                <div
                  className="font-sans font-normal uppercase tracking-[0.04em] text-[#2F2F2F]"
                  style={{
                    fontSize: 'calc(12.5 * var(--s))',
                    marginBottom: 'calc(10 * var(--s))',
                  }}
                >
                  WATER LEVEL - LIVE
                </div>

            <div
              className="flex items-end"
              style={{ gap: 'calc(24 * var(--s))' }}
            >
              {/* Beaker gauge + scale + red threshold trace */}
              <div
                className="relative shrink-0"
                style={{
                  width: 'calc(146 * var(--s))',
                  height: 'calc(148 * var(--s))',
                }}
              >
                <svg
                  viewBox="0 0 156 154"
                  className="size-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="aqua-water-hatch"
                      width="7"
                      height="7"
                      patternTransform="rotate(42)"
                      patternUnits="userSpaceOnUse"
                    >
                      <line
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="7"
                        stroke="#2F2F2F"
                        strokeWidth="1.25"
                      />
                    </pattern>
                    <clipPath id="aqua-tank-clip">
                      <rect x="6" y="4" width="70" height="142" />
                    </clipPath>
                  </defs>

                  {/* Water column animated inside beaker */}
                  <g clipPath="url(#aqua-tank-clip)">
                    <g data-aqua-water>
                      <path
                        d="M4 70 Q15 64 26 70 T48 70 T70 70 T84 70 L84 150 L4 150 Z"
                        fill="url(#aqua-water-hatch)"
                      />
                      <path
                        d="M4 70 Q15 64 26 70 T48 70 T70 70 T84 70"
                        fill="none"
                        stroke="#2F2F2F"
                        strokeWidth="1.4"
                      />
                    </g>
                  </g>

                  {/* Open-top beaker outline */}
                  <polyline
                    points="6,4 6,146 76,146 76,4"
                    fill="none"
                    stroke="#2F2F2F"
                    strokeWidth="2"
                  />

                  {/* Scale ticks & numbers */}
                  {[
                    { y: 18, label: '80', major: true },
                    { y: 34, major: false },
                    { y: 50, label: '60', major: true },
                    { y: 66, major: false },
                    { y: 82, label: '40', major: true },
                    { y: 98, major: false },
                    { y: 114, label: '20', major: true },
                    { y: 130, major: false },
                  ].map((tick, idx) => (
                    <g key={idx}>
                      <line
                        x1="76"
                        y1={tick.y}
                        x2={tick.major ? 87 : 83}
                        y2={tick.y}
                        stroke="#2F2F2F"
                        strokeWidth="1.35"
                      />
                      {tick.label && (
                        <text
                          x="92"
                          y={tick.y + 3.5}
                          fill="#2F2F2F"
                          fontSize="9.5"
                          fontFamily="Exo 2, sans-serif"
                        >
                          {tick.label}
                        </text>
                      )}
                    </g>
                  ))}

                  {/* Red current depth line extending right */}
                  <line
                    data-aqua-level-line
                    x1="76"
                    y1="72"
                    x2="152"
                    y2="72"
                    stroke="#FF1D22"
                    strokeWidth="1.75"
                  />
                </svg>
              </div>

              {/* Digital depth readout + LIVE pill */}
              <div
                className="flex flex-col"
                style={{ paddingBottom: 'calc(10 * var(--s))' }}
              >
                <div
                  className="font-sans font-bold leading-none tracking-[-0.02em] text-[#2F2F2F]"
                  style={{ fontSize: 'calc(36 * var(--s))' }}
                >
                  42
                </div>
                <div
                  className="font-sans font-medium uppercase tracking-[0.02em] text-[#2F2F2F]"
                  style={{
                    fontSize: 'calc(15.5 * var(--s))',
                    marginTop: 'calc(2 * var(--s))',
                  }}
                >
                  CM DEPTH
                </div>

                <div
                  className="flex items-center rounded-full border-[#2F2F2F] bg-canvas"
                  style={{
                    marginTop: 'calc(14 * var(--s))',
                    width: 'calc(118 * var(--s))',
                    height: 'calc(27 * var(--s))',
                    borderWidth: 'calc(1.2 * var(--s))',
                    paddingInline: 'calc(11 * var(--s))',
                    gap: 'calc(24 * var(--s))',
                  }}
                >
                  <span
                    data-aqua-live-dot
                    className="inline-block shrink-0 rounded-full bg-signal"
                    style={{
                      width: 'calc(11 * var(--s))',
                      height: 'calc(11 * var(--s))',
                    }}
                  />
                  <span
                    className="font-sans font-normal uppercase tracking-[0.04em] text-[#2F2F2F]"
                    style={{ fontSize: 'calc(9.5 * var(--s))', lineHeight: 1 }}
                  >
                    LIVE
                  </span>
                </div>
              </div>
            </div>
            </div>
            </div>

            {/* Caption anchored beneath tilted card */}
            <div
              className="font-sans font-normal uppercase tracking-[0.04em] text-canvas"
              style={{
                marginTop: 'calc(12 * var(--s))',
                fontSize: 'calc(14 * var(--s))',
              }}
            >
              MEASURES WATER LEVEL
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CardProcessor({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-aqua-card="processor"
      className="relative select-none"
      style={{
        width: 'calc(258 * var(--s))',
        height: 'calc(240 * var(--s))',
      }}
    >
      <div
        data-aqua-motion="processor"
        className="relative flex size-full items-center justify-center origin-center"
      >
        <div
          className="relative origin-center"
          style={{
            width: 'calc(206 * var(--s))',
            height: 'calc(116 * var(--s))',
            transform: 'rotate(32deg)',
          }}
        >
          <svg
            viewBox="-16 -16 238 148"
            className="size-full overflow-visible"
            aria-hidden="true"
          >
            {/* Top & bottom SMD header pins */}
            {Array.from({ length: 17 }).map((_, i) => {
              const x = 16 + i * 10.6
              return (
                <g key={`tb-${i}`} stroke="#EFECE4" strokeWidth="1.35">
                  <line x1={x} y1="-9" x2={x} y2="0" />
                  <line x1={x} y1="116" x2={x} y2="125" />
                </g>
              )
            })}

            {/* Left edge pins */}
            {Array.from({ length: 8 }).map((_, i) => {
              const y = 16 + i * 12
              return (
                <line
                  key={`l-${i}`}
                  x1="-9"
                  y1={y}
                  x2="0"
                  y2={y}
                  stroke="#EFECE4"
                  strokeWidth="1.35"
                />
              )
            })}

            {/* PCB Cream carrier */}
            <rect
              x="0"
              y="0"
              width="206"
              height="116"
              rx="14"
              fill="#EFECE4"
              stroke="#555555"
              strokeWidth="1.4"
            />

            {/* RF Shield / ESP32 SoC package */}
            <rect
              x="16"
              y="18"
              width="72"
              height="76"
              rx="10"
              fill="none"
              stroke="#686868"
              strokeWidth="1.3"
              strokeDasharray="4 2.5"
            />

            {/* Surface-mount components */}
            <rect
              data-aqua-ic
              x="108"
              y="18"
              width="19"
              height="40"
              rx="2"
              fill="#D4D1C9"
              stroke="#686868"
              strokeWidth="1"
            />
            <rect
              data-aqua-ic
              x="136"
              y="26"
              width="16"
              height="32"
              rx="2"
              fill="#D4D1C9"
              stroke="#686868"
              strokeWidth="1"
            />
            <rect
              data-aqua-ic
              x="108"
              y="72"
              width="19"
              height="16"
              rx="2"
              fill="#D4D1C9"
              stroke="#686868"
              strokeWidth="1"
            />
            <rect
              data-aqua-ic
              x="133"
              y="67"
              width="25"
              height="27"
              rx="2"
              fill="#D4D1C9"
              stroke="#686868"
              strokeWidth="1"
            />

            {/* USB / Connector recess */}
            <rect
              x="179"
              y="39"
              width="27"
              height="38"
              rx="3"
              fill="none"
              stroke="#686868"
              strokeWidth="1.2"
            />
          </svg>

          {/* Caption running perpendicular along bottom-right edge */}
          <div
            className="pointer-events-none absolute font-sans font-normal uppercase tracking-[0.04em] text-canvas whitespace-nowrap"
            style={{
              left: 'calc(216 * var(--s))',
              top: 'calc(114 * var(--s))',
              fontSize: 'calc(14 * var(--s))',
              transformOrigin: 'top left',
              transform: 'rotate(-90deg)',
            }}
          >
            PROCESS SENSOR DATA
          </div>
        </div>
      </div>
    </div>
  )
}

function CardOled({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-aqua-card="oled"
      className="relative select-none"
      style={{
        width: 'calc(258 * var(--s))',
        height: 'calc(182 * var(--s))',
      }}
    >
      <div
        data-aqua-motion="oled"
        className="relative flex size-full flex-col"
      >
        <div
          className="font-sans font-normal uppercase tracking-[0.04em] text-canvas"
          style={{
            fontSize: 'calc(14 * var(--s))',
            marginBottom: 'calc(12 * var(--s))',
          }}
        >
          TRIGGER LOCAL ALERTS
        </div>

        {/* Cream PCB OLED carrier */}
        <div
          className="flex items-start justify-between bg-canvas text-[#111111]"
          style={{
            width: 'calc(256 * var(--s))',
            height: 'calc(144 * var(--s))',
            padding: 'calc(16 * var(--s)) calc(20 * var(--s))',
          }}
        >
          <div className="flex flex-col">
            <div
              data-aqua-oled-screen
              className="bg-black text-canvas"
              style={{
                width: 'calc(118 * var(--s))',
                borderRadius: 'calc(6 * var(--s))',
                padding: 'calc(9 * var(--s)) calc(12 * var(--s))',
              }}
            >
              <div
                className="font-sans font-bold uppercase tracking-[0.02em] text-canvas"
                style={{ fontSize: 'calc(13 * var(--s))', lineHeight: 1.15 }}
              >
                FLOOD ALERT
              </div>
              <div
                className="font-sans font-normal text-canvas/90"
                style={{
                  fontSize: 'calc(9.5 * var(--s))',
                  lineHeight: 1.25,
                  marginTop: 'calc(3 * var(--s))',
                }}
              >
                DEPTH 42 cm
              </div>
              <div
                className="font-sans font-normal uppercase text-canvas/90"
                style={{ fontSize: 'calc(9.5 * var(--s))', lineHeight: 1.25 }}
              >
                LEVEL: HIGH
              </div>
            </div>

            <div
              className="font-sans font-bold text-[#111111]"
              style={{
                marginTop: 'calc(12 * var(--s))',
                fontSize: 'calc(11 * var(--s))',
              }}
            >
              OLED 0.96&quot;
            </div>
          </div>

          {/* Red indicator LED */}
          <div
            className="flex flex-col items-center"
            style={{
              marginTop: 'calc(4 * var(--s))',
              marginRight: 'calc(16 * var(--s))',
              gap: 'calc(6 * var(--s))',
            }}
          >
            <span
              data-aqua-led
              className="block rounded-full border border-[#111111] bg-signal"
              style={{
                width: 'calc(29 * var(--s))',
                height: 'calc(29 * var(--s))',
                borderWidth: 'calc(1 * var(--s))',
              }}
            />
            <span
              className="font-sans font-normal uppercase text-[#111111]"
              style={{ fontSize: 'calc(10.5 * var(--s))' }}
            >
              LED
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function CardRisk({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-aqua-card="risk"
      className="relative select-none"
      style={{
        width: 'calc(382 * var(--s))',
        height: 'calc(228 * var(--s))',
      }}
    >
      <div
        data-aqua-motion="risk"
        className="relative flex size-full flex-col"
      >
        <div
          className="flex items-center"
          style={{ gap: 'calc(18 * var(--s))' }}
        >
          {/* Warning hazard triangle */}
          <svg
            viewBox="0 0 164 160"
            className="shrink-0"
            style={{
              width: 'calc(164 * var(--s))',
              height: 'calc(160 * var(--s))',
            }}
            aria-hidden="true"
          >
            <path d="M82 0 L163.84 159.75 H0.161 Z" fill="#EFECE4" />
            <g data-aqua-hazard-bang className="origin-center" style={{ transformOrigin: '82px 104px' }}>
              <path
                d="M76.5 64 H87.5 L85.5 113 H78.5 L76.5 64 Z"
                fill="#FF1D22"
              />
              <circle cx="82" cy="129.5" r="7" fill="#FF1D22" />
            </g>
          </svg>

          {/* Threshold / risk status stack */}
          <div
            className="flex flex-col"
            style={{
              width: 'calc(197 * var(--s))',
              paddingTop: 'calc(20 * var(--s))',
              gap: 'calc(6 * var(--s))',
            }}
          >
            <div
              data-aqua-risk-pill
              className="flex items-center justify-center bg-canvas font-sans font-normal text-[#111111]"
              style={{
                width: 'calc(197 * var(--s))',
                height: 'calc(37 * var(--s))',
                borderRadius: 'calc(15 * var(--s))',
                fontSize: 'calc(12.5 * var(--s))',
              }}
            >
              THRESHOLD 35 cm
            </div>

            <div
              data-aqua-risk-pill
              className="flex items-center justify-center bg-signal font-sans font-normal uppercase text-canvas"
              style={{
                width: 'calc(154 * var(--s))',
                height: 'calc(37 * var(--s))',
                borderRadius: 'calc(15 * var(--s))',
                fontSize: 'calc(12.5 * var(--s))',
              }}
            >
              RISK : HIGH
            </div>

            <div
              style={{
                marginTop: 'calc(38 * var(--s))',
                width: 'calc(197 * var(--s))',
              }}
            >
              <div
                className="w-full border-t border-dashed border-canvas/85"
                style={{ borderTopWidth: 'calc(1.2 * var(--s))' }}
              />
              <div
                className="font-sans font-normal text-canvas/80"
                style={{
                  marginTop: 'calc(5 * var(--s))',
                  fontSize: 'calc(10.5 * var(--s))',
                }}
              >
                42 cm &gt; 35 cm
              </div>
            </div>
          </div>
        </div>

        {/* Caption beneath triangle */}
        <div
          className="font-sans font-normal uppercase tracking-[0.04em] text-canvas"
          style={{
            marginTop: 'calc(40 * var(--s))',
            fontSize: 'calc(14 * var(--s))',
          }}
        >
          IDENTIFY FLOOD RISK
        </div>
      </div>
    </div>
  )
}

function CardSos({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-aqua-card="sos"
      className="relative select-none"
      style={{
        width: 'calc(346 * var(--s))',
        height: 'calc(278 * var(--s))',
      }}
    >
      <div
        data-aqua-motion="sos"
        className="relative size-full origin-center"
      >
        {/* ALERT SENT cream pill sliding out left of phone */}
        <div
          className="absolute"
          style={{
            left: '0px',
            top: 'calc(142 * var(--s))',
            transform: 'rotate(-2deg)',
          }}
        >
          <div
            data-aqua-sos-pill
            className="flex items-center justify-center bg-canvas font-sans font-normal uppercase text-[#111111]"
            style={{
              width: 'calc(152 * var(--s))',
              height: 'calc(37 * var(--s))',
              borderRadius: 'calc(14 * var(--s))',
              fontSize: 'calc(12 * var(--s))',
            }}
          >
            ALERT SENT
          </div>
        </div>

        {/* Phone wireframe + SOS caption */}
        <div
          className="absolute"
          style={{
            left: 'calc(192 * var(--s))',
            top: '0px',
            transform: 'rotate(-2deg)',
          }}
        >
          <div
            className="relative flex flex-col border-[#444444] bg-canvas text-[#111111]"
            style={{
              width: 'calc(146 * var(--s))',
              height: 'calc(238 * var(--s))',
              borderWidth: 'calc(1.5 * var(--s))',
              borderRadius: 'calc(18 * var(--s))',
              paddingTop: 'calc(13 * var(--s))',
              paddingLeft: 'calc(11 * var(--s))',
              paddingRight: 'calc(11 * var(--s))',
              paddingBottom: 'calc(12 * var(--s))',
            }}
          >
            {/* Speaker pill */}
            <div
              className="mx-auto rounded-full bg-black"
              style={{
                width: 'calc(28 * var(--s))',
                height: 'calc(4.5 * var(--s))',
                marginBottom: 'calc(11 * var(--s))',
              }}
            />

            {/* Alert card preview box */}
            <div
              className="w-full border border-[#666666] bg-[#F3F3F3]"
              style={{
                height: 'calc(88 * var(--s))',
                borderWidth: 'calc(0.8 * var(--s))',
                padding: 'calc(10 * var(--s)) calc(9 * var(--s))',
              }}
            >
              <div
                className="flex items-center"
                style={{ gap: 'calc(5 * var(--s))' }}
              >
                <span
                  className="inline-block bg-signal"
                  style={{
                    width: 'calc(1.8 * var(--s))',
                    height: 'calc(10 * var(--s))',
                  }}
                />
                <span
                  className="font-sans font-bold uppercase tracking-[0.03em] text-[#111111]"
                  style={{ fontSize: 'calc(10 * var(--s))', lineHeight: 1 }}
                >
                  SOS ALERT
                </span>
              </div>

              <div
                className="font-sans font-normal text-[#333333]"
                style={{
                  marginTop: 'calc(10 * var(--s))',
                  fontSize: 'calc(8 * var(--s))',
                  lineHeight: 1.35,
                }}
              >
                Waterlogging &middot; Zone 4
                <br />
                Depth 42 cm &middot; 09:41
              </div>
            </div>

            {/* Two dark horizontal divider lines */}
            <div
              className="flex flex-col"
              style={{
                marginTop: 'auto',
                marginBottom: 'calc(26 * var(--s))',
                gap: 'calc(5 * var(--s))',
              }}
            >
              <div
                className="w-full rounded-full bg-[#666666]"
                style={{ height: 'calc(3 * var(--s))' }}
              />
              <div
                className="w-[74%] rounded-full bg-[#666666]"
                style={{ height: 'calc(3 * var(--s))' }}
              />
            </div>

            {/* Bottom red SEND SOS button */}
            <div
              className="flex w-full items-center justify-center bg-signal font-sans font-semibold uppercase tracking-[0.04em] text-canvas"
              style={{
                height: 'calc(23 * var(--s))',
                borderRadius: 'calc(4 * var(--s))',
                fontSize: 'calc(8.5 * var(--s))',
              }}
            >
              SEND SOS
            </div>
          </div>

          <div
            className="font-sans font-normal uppercase tracking-[0.04em] text-canvas whitespace-nowrap max-[599px]:ml-0 min-[600px]:ml-[calc(44*var(--s))]"
            style={{
              marginTop: 'calc(14 * var(--s))',
              fontSize: 'calc(14 * var(--s))',
            }}
          >
            SEND SOS NOTIFICATION
          </div>
        </div>
      </div>
    </div>
  )
}

export const AquaPulse = () => {
  const sectionRef = useRef(null)
  const gaugeRef = useRef(null)
  const processorRef = useRef(null)
  const oledRef = useRef(null)
  const riskRef = useRef(null)
  const sosRef = useRef(null)

  useEffect(() => {
    const aquaEl = sectionRef.current
    if (!aquaEl) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const mobilePerf = isMobilePerfDevice()
      const kickerEl = aquaEl.querySelector('[data-aqua-kicker]')
      const wordmarkEl = aquaEl.querySelector('[data-aqua-wordmark]')
      const footerEl = aquaEl.querySelector('[data-aqua-footer]')
      const exploreEl = aquaEl.querySelector('[data-aqua-explore]')

      const waterEl = aquaEl.querySelector('[data-aqua-water]')
      const levelLineEl = aquaEl.querySelector('[data-aqua-level-line]')
      const liveDotEl = aquaEl.querySelector('[data-aqua-live-dot]')
      const icEls = Array.from(aquaEl.querySelectorAll('[data-aqua-ic]'))
      const ledEl = aquaEl.querySelector('[data-aqua-led]')
      const oledScreenEl = aquaEl.querySelector('[data-aqua-oled-screen]')
      const hazardBangEl = aquaEl.querySelector('[data-aqua-hazard-bang]')
      const riskPillEls = Array.from(aquaEl.querySelectorAll('[data-aqua-risk-pill]'))
      const sosPillEl = aquaEl.querySelector('[data-aqua-sos-pill]')

      const motionEls = {}
      AQUA_CARD_KEYS.forEach((key) => {
        motionEls[key] = aquaEl.querySelector(`[data-aqua-motion="${key}"]`)
      })

      if (kickerEl) {
        gsap.set(kickerEl, { opacity: 0, y: 12, ...blurProps(mobilePerf, 6) })
      }
      if (wordmarkEl) {
        gsap.set(wordmarkEl, { opacity: 0, y: 20, ...blurProps(mobilePerf, 14) })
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
          duration: 0.7,
          ease: 'power2.out',
        })
      }

      const wordmarkTl = gsap.timeline({ paused: true })
      if (wordmarkEl) {
        wordmarkTl.to(wordmarkEl, {
          opacity: 1,
          y: 0,
          ...blurProps(mobilePerf, 0),
          duration: 0.95,
          ease: 'power2.out',
        })
      }

      const footerTl = gsap.timeline({ paused: true })
      if (exploreEl) {
        footerTl.to(exploreEl, {
          opacity: 1,
          y: 0,
          ...blurProps(mobilePerf, 0),
          duration: 0.65,
          ease: 'power2.out',
        })
      }

      const kickerTrigger = ScrollTrigger.create({
        trigger: aquaEl,
        start: 'top 84%',
        onEnter: () => kickerTl.play(),
        onLeaveBack: () => kickerTl.reverse(),
      })

      const wordmarkTrigger = ScrollTrigger.create({
        trigger: aquaEl,
        start: 'top 76%',
        onEnter: () => wordmarkTl.play(),
        onLeaveBack: () => wordmarkTl.reverse(),
      })

      const footerTrigger = ScrollTrigger.create({
        trigger: footerEl || aquaEl,
        start: 'top 95%',
        onEnter: () => footerTl.play(),
        onLeaveBack: () => footerTl.reverse(),
      })

      const cardTls = {}
      const revealState = {
        gauge: false,
        processor: false,
        oled: false,
        risk: false,
        sos: false,
      }

      // 01 GAUGE: pinned bottom-left corner, smooth downward tilt on thread reach
      if (motionEls.gauge) {
        gsap.set(motionEls.gauge, { rotation: 0, transformOrigin: 'left bottom' })
        if (waterEl) gsap.set(waterEl, { y: 24 })
        if (levelLineEl) {
          gsap.set(levelLineEl, { scaleX: 0, transformOrigin: 'left center' })
        }
        const gaugeTl = gsap
          .timeline({ paused: true })
          .to(motionEls.gauge, {
            rotation: 12,
            duration: 0.9,
            ease: 'power2.out',
          })
        if (waterEl) {
          gaugeTl.to(
            waterEl,
            { y: 0, duration: 0.8, ease: 'power2.out' },
            '<+0.08'
          )
        }
        if (levelLineEl) {
          gaugeTl.to(
            levelLineEl,
            { scaleX: 1, duration: 0.55, ease: 'power2.out' },
            '<+0.18'
          )
        }
        if (liveDotEl) {
          gaugeTl.fromTo(
            liveDotEl,
            { scale: 0.7, boxShadow: '0 0 0 0 rgba(255,29,34,0)' },
            {
              scale: 1,
              boxShadow: '0 0 10px 2px rgba(255,29,34,0.65)',
              duration: 0.45,
              ease: 'power2.out',
            },
            '<+0.25'
          )
        }
        cardTls.gauge = gaugeTl
      }

      // 02 PROCESSOR: subtle rotation anchored purely at center of sensor + IC pulse
      if (motionEls.processor) {
        gsap.set(motionEls.processor, {
          rotation: 0,
          transformOrigin: 'center center',
        })
        const procTl = gsap.timeline({ paused: true }).to(motionEls.processor, {
          rotation: 10,
          duration: 0.85,
          ease: 'power2.out',
        })
        if (icEls.length > 0) {
          procTl.to(
            icEls,
            {
              fill: '#C4C0B7',
              duration: 0.3,
              stagger: 0.08,
              yoyo: true,
              repeat: 1,
              ease: 'power1.inOut',
            },
            '<+0.15'
          )
        }
        cardTls.processor = procTl
      }

      // 03 OLED: slide right into place + screen/LED light up
      if (motionEls.oled) {
        gsap.set(motionEls.oled, { x: -16 })
        if (ledEl) {
          gsap.set(ledEl, { scale: 0.85, boxShadow: '0 0 0 0 rgba(255,29,34,0)' })
        }
        const oledTl = gsap.timeline({ paused: true }).to(motionEls.oled, {
          x: 0,
          duration: 0.65,
          ease: 'power2.out',
        })
        if (oledScreenEl) {
          oledTl.fromTo(
            oledScreenEl,
            { opacity: 0.72 },
            { opacity: 1, duration: 0.35, ease: 'power1.out' },
            '<+0.12'
          )
        }
        if (ledEl) {
          oledTl.to(
            ledEl,
            {
              scale: 1,
              boxShadow: '0 0 14px 3px rgba(255,29,34,0.75)',
              duration: 0.45,
              ease: 'power2.out',
            },
            '<+0.15'
          )
        }
        cardTls.oled = oledTl
      }

      // 04 RISK: triangle settles + exclamation pops + status pills slide in
      if (motionEls.risk) {
        gsap.set(motionEls.risk, { y: 10 })
        if (hazardBangEl) gsap.set(hazardBangEl, { scale: 0.75 })
        if (riskPillEls.length > 0) gsap.set(riskPillEls, { x: -18, opacity: 0 })

        const riskTl = gsap.timeline({ paused: true }).to(motionEls.risk, {
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
        })
        if (hazardBangEl) {
          riskTl.to(
            hazardBangEl,
            { scale: 1, duration: 0.45, ease: 'back.out(1.8)' },
            '<+0.1'
          )
        }
        if (riskPillEls.length > 0) {
          riskTl.to(
            riskPillEls,
            {
              x: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.14,
              ease: 'power2.out',
            },
            '<+0.12'
          )
        }
        cardTls.risk = riskTl
      }

      // 05 SOS: phone settles + ALERT SENT pill slides out from behind phone
      if (motionEls.sos) {
        gsap.set(motionEls.sos, { y: 12 })
        if (sosPillEl) gsap.set(sosPillEl, { x: 48, opacity: 0 })

        const sosTl = gsap.timeline({ paused: true }).to(motionEls.sos, {
          y: 0,
          duration: 0.68,
          ease: 'power2.out',
        })
        if (sosPillEl) {
          sosTl.to(
            sosPillEl,
            { x: 0, opacity: 1, duration: 0.58, ease: 'power2.out' },
            '<+0.18'
          )
        }
        cardTls.sos = sosTl
      }

      let cachedPathData = ''
      let cardThresholds = []
      let aquaStartLen = 0

      const handleDraw = (event) => {
        const { pathEl, pathData, drawnLen, totalLength, projEndLen, aquaEndLen, aquaMeta } =
          event.detail || {}
        const segEnd = aquaEndLen || totalLength
        if (!pathEl || !aquaMeta || segEnd <= projEndLen) return

        if (pathData !== cachedPathData) {
          cachedPathData = pathData
          aquaStartLen = projEndLen
          const segSpan = segEnd - projEndLen

          if (aquaMeta.isDesktop) {
            // Desktop curve trajectory order: gauge -> processor -> risk -> oled -> sos
            cardThresholds = [
              { key: 'gauge', len: projEndLen + segSpan * 0.16 },
              { key: 'processor', len: projEndLen + segSpan * 0.35 },
              { key: 'risk', len: projEndLen + segSpan * 0.53 },
              { key: 'oled', len: projEndLen + segSpan * 0.7 },
              { key: 'sos', len: projEndLen + segSpan * 0.84 },
            ]
          } else {
            const sampleCount = 64
            cardThresholds = AQUA_CARD_KEYS.map((key, idx) => {
              const ptTarget = aquaMeta.waypoints[idx]
              if (!ptTarget) return { key, len: projEndLen + segSpan * ((idx + 1) / 6) }
              let bestLen = projEndLen + segSpan * ((idx + 1) / 6)
              let bestDist = Infinity
              for (let s = 0; s <= sampleCount; s += 1) {
                const l = projEndLen + (segSpan * s) / sampleCount
                const pt = pathEl.getPointAtLength(l)
                const dist = Math.hypot(pt.x - ptTarget.x, pt.y - ptTarget.y)
                if (dist < bestDist) {
                  bestDist = dist
                  bestLen = l
                }
              }
              return { key, len: Math.max(projEndLen, bestLen - 40) }
            })
          }
        }

        cardThresholds.forEach(({ key, len }) => {
          const tl = cardTls[key]
          if (!tl) return
          const hideBelow = Math.max(aquaStartLen, len - 55)
          if (drawnLen >= len && !revealState[key]) {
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
          [
            kickerEl,
            wordmarkEl,
            exploreEl,
            waterEl,
            levelLineEl,
            liveDotEl,
            ...icEls,
            ledEl,
            oledScreenEl,
            hazardBangEl,
            ...riskPillEls,
            sosPillEl,
          ].filter(Boolean),
          { clearProps: 'opacity,transform,filter,fill,boxShadow' }
        )
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(aquaEl.querySelectorAll('[data-aqua-motion]'), {
        clearProps: 'transform',
      })
      gsap.set(
        aquaEl.querySelectorAll(
          '[data-aqua-kicker], [data-aqua-wordmark], [data-aqua-explore], [data-aqua-water], [data-aqua-level-line], [data-aqua-live-dot], [data-aqua-ic], [data-aqua-led], [data-aqua-oled-screen], [data-aqua-hazard-bang], [data-aqua-risk-pill], [data-aqua-sos-pill]'
        ),
        { clearProps: 'opacity,transform,filter,fill,boxShadow' }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="aquapulse"
      className="relative overflow-hidden bg-black text-canvas min-[880px]:min-h-dvh"
    >
      <div className="@container relative z-[6] flex w-full flex-col [--u:0.069444444cqw] [--s:min(0.84px,0.218vw)] min-[440px]:[--s:0.95px] min-[600px]:[--s:min(0.96px,0.128vw)] min-[880px]:block min-[880px]:min-h-dvh min-[880px]:[--s:min(0.069444444cqw,0.1045dvh)]">
        {/* AQUAPULSE wordmark behind cards, in front of unified red thread */}
        <div className="pointer-events-none relative z-[6] max-[879px]:order-2 max-[879px]:px-4 max-[879px]:pt-3 max-[879px]:pb-7 min-[880px]:absolute min-[880px]:inset-x-0 min-[880px]:top-[14.5%] min-[880px]:flex min-[880px]:justify-center">
          <h2
            data-aqua-wordmark
            className="pointer-events-auto select-text w-full text-center font-sans font-bold uppercase tracking-[-0.025em] leading-[0.86] text-canvas max-[879px]:text-[clamp(3.2rem,15.6vw,6.8rem)] min-[880px]:whitespace-nowrap min-[880px]:text-[min(calc(258*var(--u)),calc(265*var(--s)))]"
          >
            AQUAPULSE
          </h2>
        </div>

        {/* Kicker top-left */}
        <div
          data-aqua-kicker
          className="relative z-10 font-sans font-normal uppercase tracking-[0.04em] text-canvas max-[879px]:order-1 max-[879px]:px-6 max-[879px]:pt-10 max-[879px]:text-sm min-[880px]:absolute min-[880px]:left-[calc(33*var(--u))] min-[880px]:top-[5.2%] min-[880px]:text-[max(0.875rem,calc(18*var(--u)))]"
        >
          02 / IOT FLOOD MONITORING
        </div>

        {/* Desktop spatial workflow stage OR tablet/mobile stack */}
        <div className="relative z-10 max-[879px]:order-3 max-[879px]:flex max-[879px]:flex-col max-[879px]:gap-y-12 max-[879px]:px-5 max-[879px]:py-4 min-[600px]:max-[879px]:grid min-[600px]:max-[879px]:grid-cols-[0.9fr_1.1fr] min-[600px]:max-[879px]:place-items-center min-[600px]:max-[879px]:gap-x-4 min-[600px]:max-[879px]:gap-y-16 min-[880px]:pointer-events-none min-[880px]:absolute min-[880px]:inset-0">
          {/* 01 MEASURES WATER LEVEL */}
          <div className="max-[599px]:self-start max-[599px]:ml-2 min-[880px]:absolute min-[880px]:left-[5.5%] min-[880px]:top-[30.5%]">
            <CardGauge cardRef={gaugeRef} />
          </div>

          {/* 02 PROCESS SENSOR DATA */}
          <div className="max-[599px]:self-end max-[599px]:mr-5 min-[880px]:absolute min-[880px]:left-[69.5%] min-[880px]:top-[24.5%]">
            <CardProcessor cardRef={processorRef} />
          </div>

          {/* 03 TRIGGER LOCAL ALERTS */}
          <div className="max-[599px]:self-start max-[599px]:ml-2 min-[880px]:absolute min-[880px]:left-[42.8%] min-[880px]:top-[43.0%]">
            <CardOled cardRef={oledRef} />
          </div>

          {/* 04 IDENTIFY FLOOD RISK */}
          <div className="max-[599px]:self-end max-[599px]:mr-2 min-[880px]:absolute min-[880px]:left-[63.0%] min-[880px]:top-[57.5%]">
            <CardRisk cardRef={riskRef} />
          </div>

          {/* 05 SEND SOS NOTIFICATION */}
          <div className="max-[599px]:self-start max-[599px]:ml-2 min-[600px]:max-[879px]:col-span-2 min-[600px]:max-[879px]:justify-self-center min-[880px]:absolute min-[880px]:left-[20.0%] min-[880px]:top-[66.5%]">
            <CardSos cardRef={sosRef} />
          </div>
        </div>

        {/* Footer EXPLORE PROJECT link */}
        <div
          data-aqua-footer
          className="relative z-10 flex justify-end max-[879px]:order-4 max-[879px]:px-6 max-[879px]:pt-10 max-[879px]:pb-12 min-[880px]:absolute min-[880px]:inset-x-0 min-[880px]:bottom-[3.9%] min-[880px]:pr-[calc(53*var(--u))]"
        >
          <a
            data-aqua-explore
            data-cursor="view"
            href="https://stpi-flood-alert-system.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Explore AquaPulse Project"
            className="group block w-fit cursor-pointer select-none"
          >
            <div className="w-[220px] border-t border-canvas pt-3 text-right font-sans text-sm font-normal uppercase tracking-[0.06em] text-canvas transition-colors duration-200 group-hover:border-signal group-hover:text-signal min-[880px]:w-[calc(266*var(--u))] min-[880px]:pt-[calc(14*var(--u))] min-[880px]:text-[max(0.875rem,calc(17*var(--u)))]">
              EXPLORE PROJECT
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}

export default AquaPulse
