import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { blurProps, isMobilePerfDevice } from '../utils/motionConfig'

gsap.registerPlugin(ScrollTrigger)

const ZIVAN_CARD_KEYS = ['watch', 'wellness', 'mood', 'sos', 'ambulance']

function CardWatch({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-zivan-card="watch"
      className="relative select-none"
      style={{
        width: 'calc(215 * var(--s))',
        height: 'calc(262 * var(--s))',
      }}
    >
      <div
        data-zivan-motion="watch"
        className="relative size-full"
        style={{ transformOrigin: '50% 6%' }}
      >
        <svg
          viewBox="116 158 186 248"
          className="size-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="zivan-watch-ecg-clip">
              <rect x="3" y="-36" width="74" height="52" />
            </clipPath>
          </defs>

          {/* Opaque strap interiors so Watch blocks the red thread underneath */}
          <path
            d="M126.7 197.1C133.5 189.4 153.3 173.0 180.8 167.8L209.6 213.3L147 246.4Z"
            fill="#EFECE4"
          />
          <path
            d="M267.3 321.9L289.1 371.2C269.2 391.0 244.8 398.0 234.5 399.6L204.9 355.2Z"
            fill="#EFECE4"
          />

          {/* Top curved strap */}
          <path
            d="M125.864 196.628C132.747 188.912 152.765 172.057 180.932 166.759C181.193 166.71 181.45 166.769 181.657 166.902L181.767 166.834L210.429 212.779L208.732 213.839L180.666 168.848C153.929 174.068 134.766 189.882 127.775 197.501L147.972 245.988L146.126 246.758L125.647 197.593L125.655 197.589C125.555 197.265 125.622 196.899 125.864 196.628Z"
            fill="#45414A"
          />

          {/* Bottom curved strap */}
          <path
            d="M234.33 400.623C244.575 399.231 269.743 392.061 289.886 371.672C290.073 371.482 290.168 371.237 290.173 370.99L290.291 370.938L268.228 321.483L266.401 322.298L288.005 370.724C268.726 389.971 244.901 397.014 234.675 398.55L205.771 354.692L204.101 355.793L233.408 400.262L233.416 400.258C233.629 400.522 233.97 400.672 234.33 400.623Z"
            fill="#45414A"
          />

          {/* Side crown dial */}
          <line
            x1="255.973"
            y1="236.104"
            x2="269.588"
            y2="261.71"
            stroke="#45414A"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Outer watch bezel */}
          <path
            d="M145.429 247.597L213.416 211.447C224.51 205.549 238.285 209.76 244.184 220.854L280.333 288.841C286.232 299.935 282.02 313.71 270.926 319.608L202.939 355.758C191.846 361.656 178.071 357.445 172.172 346.351L136.023 278.364C130.124 267.27 134.335 253.495 145.429 247.597Z"
            fill="#EFECE4"
            stroke="#45414A"
            strokeWidth="2.5"
          />

          {/* Inner dark watch glass */}
          <path
            d="M152.829 257.253L216.401 223.451C223.106 219.886 231.432 222.431 234.997 229.136L268.799 292.709C272.364 299.414 269.818 307.739 263.113 311.304L199.541 345.106C192.836 348.671 184.511 346.126 180.945 339.421L147.143 275.849C143.578 269.144 146.124 260.818 152.829 257.253Z"
            fill="#000000"
            stroke="#000000"
            strokeWidth="2.5"
          />

          {/* Powered-on display group */}
          <g data-zivan-watch-screen>
            {/* Heart icon */}
            <path
              data-zivan-heart
              d="M157.923 269.523C159.005 265.985 162.751 263.993 166.29 265.075L166.399 264.748C167.606 261.415 171.228 259.578 174.656 260.626C178.084 261.674 180.06 265.222 179.197 268.66L179.105 268.993L175.187 281.808L162.372 277.89C158.833 276.808 156.841 273.062 157.923 269.523Z"
              fill="#FF1D22"
            />

            {/* Heart rate & vitals text aligned to -28deg watch face */}
            <g transform="translate(184 252) rotate(-28)">
              <g data-zivan-watch-stats>
                <text
                  x="0"
                  y="14"
                  fill="#FFFFFF"
                  fontSize="19"
                  fontWeight="700"
                  fontFamily="Exo 2, sans-serif"
                >
                  72
                </text>
                <text
                  x="26"
                  y="13"
                  fill="#EFECE4"
                  fillOpacity="0.88"
                  fontSize="8.5"
                  fontWeight="400"
                  fontFamily="Exo 2, sans-serif"
                >
                  bpm
                </text>
              </g>
            </g>

            {/* Continuous flowing live ECG trace clipped inside watch glass */}
            <g transform="translate(178 318) rotate(-28)">
              <g data-zivan-ecg clipPath="url(#zivan-watch-ecg-clip)">
                <path
                  data-zivan-ecg-flow
                  d="M0 0 L8 0 L10 -4 L13 0 L16 0 L18 6 L22 -26 L25 11 L28 0 L31 -6 L35 0 L42 0 L50 0 L52 -4 L55 0 L58 0 L60 6 L64 -26 L67 11 L70 0 L73 -6 L77 0 L84 0 L92 0 L94 -4 L97 0 L100 0 L102 6 L106 -26 L109 11 L112 0 L115 -6 L119 0 L126 0"
                  fill="none"
                  stroke="#FF1D22"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            <g transform="translate(188 338) rotate(-28)">
              <g data-zivan-watch-stats>
                <text
                  x="0"
                  y="0"
                  fill="#EFECE4"
                  fillOpacity="0.82"
                  fontSize="7.4"
                  fontWeight="400"
                  fontFamily="Exo 2, sans-serif"
                >
                  SpO2 98% &middot; BP 118/76
                </text>
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}

function CardWellness({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-zivan-card="wellness"
      className="relative select-none"
      style={{
        width: 'calc(278 * var(--s))',
        height: 'calc(224 * var(--s))',
      }}
    >
      <div
        data-zivan-motion="wellness"
        className="relative flex size-full flex-col items-center"
      >
        <div
          className="text-center font-sans font-normal uppercase tracking-[0.04em] text-black"
          style={{
            fontSize: 'calc(13.5 * var(--s))',
            marginBottom: 'calc(8 * var(--s))',
          }}
        >
          LOG SLEEP &amp; HYDRATION
        </div>

        <svg
          viewBox="598 134 276 198"
          className="w-full overflow-visible"
          style={{ height: 'calc(198 * var(--s))' }}
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="zivan-hatch-pattern"
              width="6.5"
              height="6.5"
              patternTransform="rotate(42)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6.5"
                stroke="#45414A"
                strokeOpacity="0.85"
                strokeWidth="1.15"
              />
            </pattern>
            <clipPath id="zivan-bottle-clip">
              <path d="M856.336 174.129C869.236 179.184 878.372 191.742 878.372 206.435V311C878.372 319.284 871.656 326 863.372 326H824C815.716 326 809 319.284 809 311V206.435C809 191.434 818.522 178.658 831.852 173.82V156.242H856.336V174.129Z" />
            </clipPath>
          </defs>

          {/* Crescent Moon shifted closer to bottle & sparkles (opaque so it hides the red thread) */}
          <g transform="translate(56 0)">
            <path
              d="M639.5 153C650.376 153 660.727 155.242 670.12 159.286C646.596 177.254 632 202.299 632 230C632.001 258.029 646.944 283.336 670.957 301.347C661.344 305.622 650.7 307.999 639.5 308C596.698 308 562 273.302 562 230.5C562.001 187.698 596.698 153 639.5 153Z"
              fill="#EFECE4"
            />
            <path
              d="M639.5 153C650.376 153 660.727 155.242 670.12 159.286C646.596 177.254 632 202.299 632 230C632.001 258.029 646.944 283.336 670.957 301.347C661.344 305.622 650.7 307.999 639.5 308C596.698 308 562 273.302 562 230.5C562.001 187.698 596.698 153 639.5 153Z"
              fill="url(#zivan-hatch-pattern)"
              stroke="#45414A"
              strokeWidth="2"
            />
          </g>

          {/* Sparkles & Hydration Bottle shifted closer to crescent moon */}
          <g transform="translate(-22 0)">
            {/* Red sleep sparkles */}
            <path
              data-zivan-sparkle
              d="M767 156L770.394 167.606L782 171L770.394 174.394L767 186L763.606 174.394L752 171L763.606 167.606L767 156Z"
              fill="#FF1D22"
            />
            <path
              data-zivan-sparkle
              d="M788.5 203L790.423 209.577L797 211.5L790.423 213.423L788.5 220L786.577 213.423L780 211.5L786.577 209.577L788.5 203Z"
              fill="#FF1D22"
            />

            {/* Water bottle group (opaque body hides the red thread while water drains from full to level) */}
            <g data-zivan-bottle>
              <path
                d="M856.336 174.129C869.236 179.184 878.372 191.742 878.372 206.435V311C878.372 319.284 871.656 326 863.372 326H824C815.716 326 809 319.284 809 311V206.435C809 191.434 818.522 178.658 831.852 173.82V156.242H856.336V174.129Z"
                fill="#EFECE4"
              />
              <g clipPath="url(#zivan-bottle-clip)">
                <g data-zivan-bottle-water>
                  <path
                    d="M806 244.599C809.5 251.5 814.64 252.741 819.59 250.25C822.955 248.557 824.29 246.28 825.506 244.208C826.809 241.986 827.975 239.999 831.359 239.221C836.166 238.115 839.25 241.386 841.853 244.147C843.972 246.393 845.772 248.303 847.923 247.242C848.625 246.896 849.28 246.206 849.985 245.463C852.346 242.976 855.259 239.907 862.308 247.242C869.515 254.742 875.765 246.185 880 241V395H806V244.599Z"
                    fill="url(#zivan-hatch-pattern)"
                  />
                  <path
                    d="M877.9 242.73C875.836 245.905 869.408 254.863 861.977 247.242C852.688 237.716 850.477 245.738 847.381 247.242C842.515 249.606 839.419 237.215 830.573 239.221C823.938 240.725 825.708 246.741 818.631 250.25C812.969 253.058 810.285 247.179 809.4 242.5"
                    fill="none"
                    stroke="#45414A"
                    strokeWidth="1.25"
                  />
                </g>
              </g>

              {/* Bottle body outline */}
              <path
                d="M856.336 174.129C869.236 179.184 878.372 191.742 878.372 206.435V311C878.372 319.284 871.656 326 863.372 326H824C815.716 326 809 319.284 809 311V206.435C809 191.434 818.522 178.658 831.852 173.82V156.242H856.336V174.129Z"
                fill="none"
                stroke="#45414A"
                strokeWidth="2"
              />

              {/* Red cap */}
              <rect
                x="829.404"
                y="144"
                width="29.3812"
                height="12.2422"
                rx="2"
                fill="#FF1D22"
              />

              {/* Measurement tick lines */}
              <line x1="809.9" y1="221.5" x2="817.9" y2="221.5" stroke="#45414A" strokeWidth="1.2" />
              <line x1="809.9" y1="240.5" x2="817.9" y2="240.5" stroke="#45414A" strokeWidth="1.2" />
              <line x1="809.9" y1="259.5" x2="817.9" y2="259.5" stroke="#45414A" strokeWidth="1.2" />
              <line x1="809.9" y1="278.5" x2="817.9" y2="278.5" stroke="#45414A" strokeWidth="1.2" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}

function CardMood({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-zivan-card="mood"
      className="relative select-none"
      style={{
        width: 'calc(302 * var(--s))',
        height: 'calc(284 * var(--s))',
      }}
    >
      <div data-zivan-motion="mood" className="relative size-full">
        {/* Heading above */}
        <div
          className="text-right font-sans font-normal uppercase tracking-[0.04em] text-black"
          style={{
            fontSize: 'calc(13.5 * var(--s))',
            paddingRight: 'calc(4 * var(--s))',
          }}
        >
          CHECK MENTAL WELLBEING
        </div>

        {/* Rotated MOOD - CALM badge overlapping left ring */}
        <div
          className="relative z-10 inline-flex items-center justify-center rounded-[calc(14*var(--s))] border-[#45414A] bg-canvas font-sans font-normal uppercase tracking-[0.03em] text-black"
          style={{
            marginTop: 'calc(28 * var(--s))',
            marginLeft: 'calc(2 * var(--s))',
            width: 'calc(154 * var(--s))',
            height: 'calc(40 * var(--s))',
            borderWidth: 'calc(1.2 * var(--s))',
            fontSize: 'calc(12.5 * var(--s))',
            transform: 'rotate(-21deg)',
          }}
        >
          MOOD - CALM
        </div>

        {/* Concentric radiating smiley rings */}
        <div
          className="relative"
          style={{
            marginTop: 'calc(-44 * var(--s))',
            marginLeft: 'calc(54 * var(--s))',
            width: 'calc(244 * var(--s))',
            height: 'calc(244 * var(--s))',
          }}
        >
          <svg
            viewBox="1100 219 248 248"
            className="size-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="zivan-mood-hatch"
                width="6.5"
                height="6.5"
                patternTransform="rotate(42)"
                patternUnits="userSpaceOnUse"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="6.5"
                  stroke="#45414A"
                  strokeWidth="1.15"
                />
              </pattern>
            </defs>

            {/* Outward radiating red radar pulse */}
            <circle
              data-zivan-mood-wave
              cx="1224"
              cy="343"
              r="92"
              fill="none"
              stroke="#FF1D22"
              strokeWidth="1.6"
            />

            {/* Outer dashed circle */}
            <circle
              data-zivan-mood-outer
              cx="1224"
              cy="343"
              r="116"
              fill="none"
              stroke="#45414A"
              strokeWidth="1.35"
              strokeDasharray="4.5 4.5"
            />

            {/* Middle solid ring */}
            <circle
              data-zivan-mood-mid
              cx="1224"
              cy="343"
              r="91.5"
              fill="none"
              stroke="#45414A"
              strokeWidth="1.3"
            />

            {/* Inner hatched disc */}
            <circle
              cx="1223.5"
              cy="342.5"
              r="64.5"
              fill="#EFECE4"
            />
            <circle
              cx="1223.5"
              cy="342.5"
              r="64.5"
              fill="url(#zivan-mood-hatch)"
              stroke="#45414A"
              strokeWidth="2"
            />

            {/* Red smiley core */}
            <circle cx="1223.5" cy="342.5" r="40.5" fill="#FF1D22" />
            <circle cx="1207" cy="332" r="3" fill="#EFECE4" />
            <circle cx="1241" cy="332" r="3" fill="#EFECE4" />
            <path
              d="M1208.5 354C1213.4 358.1 1226.4 363.2 1240.5 354"
              fill="none"
              stroke="#EFECE4"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

function CardSiren({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-zivan-card="sos"
      className="relative select-none"
      style={{
        width: 'calc(376 * var(--s))',
        height: 'calc(210 * var(--s))',
      }}
    >
      <div data-zivan-motion="sos" className="relative flex size-full flex-col">
        <div
          className="flex items-start"
          style={{ gap: 'calc(18 * var(--s))' }}
        >
          {/* Red emergency siren + pedestal */}
          <div
            className="relative shrink-0"
            style={{
              width: 'calc(194 * var(--s))',
              height: 'calc(148 * var(--s))',
            }}
          >
            <svg
              viewBox="872 544 198 152"
              className="relative size-full overflow-visible"
              aria-hidden="true"
            >
              {/* Siren buzz rays */}
              <g data-zivan-siren-rays stroke="#FF1D22" strokeWidth="2.5" strokeLinecap="round">
                <line x1="912" y1="546" x2="896" y2="532" />
                <line x1="971" y1="538" x2="971" y2="518" />
                <line x1="1031" y1="546" x2="1047" y2="532" />
              </g>

              {/* Red siren dome */}
              <path
                data-zivan-siren-dome
                d="M909 614C909 583.624 933.624 559 964 559H979C1009.38 559 1034 583.624 1034 614V656.238H909V614Z"
                fill="#FF1D22"
                stroke="#45414A"
                strokeWidth="2.5"
              />

              {/* Dome specular curve */}
              <path
                d="M952 571C943.597 575.562 926.681 589.855 926.242 610.534C925.804 631.214 926.059 642.128 926.242 645"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Mid black collar */}
              <rect x="893.974" y="649.615" width="154.052" height="19.56" fill="#000000" />

              {/* Pedestal base */}
              <rect
                x="874.25"
                y="670.424"
                width="193.5"
                height="22.326"
                fill="#EFECE4"
                stroke="#000000"
                strokeWidth="2.5"
              />
            </svg>
          </div>

          {/* Right status pill stack */}
          <div
            className="flex flex-col"
            style={{
              paddingTop: 'calc(14 * var(--s))',
              gap: 'calc(8 * var(--s))',
            }}
          >
            <div
              className="flex items-center justify-center bg-signal font-sans font-semibold uppercase tracking-[0.04em] text-white"
              style={{
                width: 'calc(126 * var(--s))',
                height: 'calc(37 * var(--s))',
                borderRadius: 'calc(15 * var(--s))',
                fontSize: 'calc(15 * var(--s))',
              }}
            >
              SOS
            </div>

            <div
              className="flex items-center justify-center border-[#45414A] bg-canvas font-sans font-normal uppercase tracking-[0.03em] text-black"
              style={{
                width: 'calc(168 * var(--s))',
                height: 'calc(36 * var(--s))',
                borderWidth: 'calc(1.2 * var(--s))',
                borderRadius: 'calc(14.5 * var(--s))',
                fontSize: 'calc(10.5 * var(--s))',
              }}
            >
              LOCATION SHARED
            </div>

            <div
              className="font-sans font-normal uppercase tracking-[0.03em] text-black"
              style={{
                marginTop: 'calc(6 * var(--s))',
                paddingLeft: 'calc(14 * var(--s))',
                fontSize: 'calc(10.5 * var(--s))',
              }}
            >
              HOLD 3 s TO SEND
            </div>
          </div>
        </div>

        <div
          className="font-sans font-normal uppercase tracking-[0.04em] text-black"
          style={{
            marginTop: 'calc(22 * var(--s))',
            marginLeft: 'calc(58 * var(--s))',
            fontSize: 'calc(14 * var(--s))',
          }}
        >
          TRIGGER EMERGENCY SOS
        </div>
      </div>
    </div>
  )
}

function CardAmbulance({ cardRef }) {
  return (
    <div
      ref={cardRef}
      data-zivan-card="ambulance"
      className="relative select-none max-[599px]:[--a:calc(0.78*var(--s))] min-[600px]:[--a:var(--s)]"
      style={{
        width: 'calc(490 * var(--a))',
        height: 'calc(305 * var(--a))',
      }}
    >
      <div data-zivan-motion="ambulance" className="relative size-full">
        {/* Vehicle slides + fades in smoothly from the far left */}
        <div
          data-zivan-ambulance-vehicle
          className="relative"
          style={{
            width: 'calc(490 * var(--a))',
            height: 'calc(246 * var(--a))',
          }}
        >
          <svg
            viewBox="128 614 498 252"
            className="size-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="zivan-cab-hatch"
                width="6.5"
                height="6.5"
                patternTransform="rotate(42)"
                patternUnits="userSpaceOnUse"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="6.5"
                  stroke="#45414A"
                  strokeWidth="1.2"
                />
              </pattern>
            </defs>

            {/* Red siren buzz lines above cab roof */}
            <path d="M517 673L529 684" stroke="#FF1D22" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="543.4" y1="664" x2="543.4" y2="681" stroke="#FF1D22" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="570" y1="673" x2="558" y2="684" stroke="#FF1D22" strokeWidth="1.8" strokeLinecap="round" />

            {/* Cab roof emergency strobe light */}
            <path
              d="M558.4 705.1V698.1C558.4 693.68 554.82 690.1 550.4 690.1H536.4C531.98 690.1 528.4 693.68 528.4 698.1V705.1H558.4Z"
              fill="#FF1D22"
              stroke="#45414A"
              strokeWidth="1.8"
            />

            {/* Speed lines behind ambulance */}
            <line x1="158" y1="719.5" x2="215" y2="719.5" stroke="#000000" strokeWidth="1.5" />
            <line x1="131" y1="746.5" x2="215" y2="746.5" stroke="#000000" strokeWidth="1.5" />
            <line x1="154" y1="776.5" x2="215" y2="776.5" stroke="#000000" strokeWidth="1.5" />

            {/* Main body box */}
            <rect
              x="222"
              y="668.575"
              width="286.955"
              height="164.284"
              rx="19"
              fill="#EFECE4"
              stroke="#45414A"
              strokeWidth="2"
            />

            {/* Front cab frame */}
            <path
              d="M509.955 705.096L576.918 705.096L620 760.95V828.317H505.491"
              fill="#EFECE4"
              stroke="#45414A"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Hatched cab window */}
            <path
              d="M605.327 766.067L570.214 720.445H521.319V766.067H605.327Z"
              fill="url(#zivan-cab-hatch)"
              stroke="#45414A"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Bold red medical cross */}
            <path
              d="M421.649 739V766.5H307.899V739H421.649ZM378.399 697.25V808.25H351.149L350.899 697.25H378.399Z"
              fill="#FF1D22"
            />

            {/* Left & Right wheels */}
            <ellipse cx="283.093" cy="833.433" rx="27.191" ry="28.5668" fill="#000000" />
            <ellipse cx="283.499" cy="833.86" rx="11.3634" ry="11.9384" fill="#EFECE4" />

            <ellipse cx="563.12" cy="833.433" rx="27.191" ry="28.5668" fill="#000000" />
            <ellipse cx="563.526" cy="833.86" rx="11.3634" ry="11.9384" fill="#EFECE4" />
          </svg>
        </div>

        {/* Bottom label + HELP ON THE WAY pill */}
        <div
          className="flex flex-wrap items-center"
          style={{
            marginTop: 'calc(14 * var(--a))',
            paddingLeft: 'calc(44 * var(--a))',
            gap: 'calc(26 * var(--a))',
          }}
        >
          <span
            className="font-sans font-normal uppercase tracking-[0.04em] text-black"
            style={{ fontSize: 'calc(13.5 * var(--a))' }}
          >
            GET HELP ON THE WAY
          </span>

          <div
            data-zivan-ambulance-pill
            className="inline-flex items-center justify-center rounded-full bg-black font-sans font-normal uppercase tracking-[0.04em] text-canvas"
            style={{
              height: 'calc(44 * var(--a))',
              paddingInline: 'calc(28 * var(--a))',
              fontSize: 'calc(13 * var(--a))',
              gap: 'calc(8 * var(--a))',
            }}
          >
            <span>HELP ON THE WAY</span>
            <svg
              viewBox="0 0 14 14"
              aria-hidden="true"
              style={{
                width: 'calc(13 * var(--a))',
                height: 'calc(13 * var(--a))',
              }}
            >
              <path
                d="M2.2 7.3L5.4 10.5L11.8 3.6"
                fill="none"
                stroke="#EFECE4"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export const Zivan = () => {
  const sectionRef = useRef(null)
  const watchRef = useRef(null)
  const wellnessRef = useRef(null)
  const moodRef = useRef(null)
  const sosRef = useRef(null)
  const ambulanceRef = useRef(null)

  useEffect(() => {
    const zivanEl = sectionRef.current
    if (!zivanEl) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const mobilePerf = isMobilePerfDevice()
      const kickerEl = zivanEl.querySelector('[data-zivan-kicker]')
      const summaryLines = Array.from(zivanEl.querySelectorAll('[data-zivan-summary-line]'))
      const wordmarkEl = zivanEl.querySelector('[data-zivan-wordmark]')
      const footerEl = zivanEl.querySelector('[data-zivan-footer]')
      const exploreEl = zivanEl.querySelector('[data-zivan-explore]')

      // Widget sub-elements
      const watchScreenEl = zivanEl.querySelector('[data-zivan-watch-screen]')
      const ecgEl = zivanEl.querySelector('[data-zivan-ecg]')
      const ecgFlowEl = zivanEl.querySelector('[data-zivan-ecg-flow]')
      const heartEl = zivanEl.querySelector('[data-zivan-heart]')
      const watchStatsEls = Array.from(zivanEl.querySelectorAll('[data-zivan-watch-stats]'))

      const bottleEl = zivanEl.querySelector('[data-zivan-bottle]')
      const bottleWaterEl = zivanEl.querySelector('[data-zivan-bottle-water]')
      const sparkleEls = Array.from(zivanEl.querySelectorAll('[data-zivan-sparkle]'))

      const moodWaveEls = Array.from(zivanEl.querySelectorAll('[data-zivan-mood-wave]'))
      const moodOuterEl = zivanEl.querySelector('[data-zivan-mood-outer]')

      const sirenRaysEl = zivanEl.querySelector('[data-zivan-siren-rays]')
      const sirenDomeEl = zivanEl.querySelector('[data-zivan-siren-dome]')

      const ambVehicleEl = zivanEl.querySelector('[data-zivan-ambulance-vehicle]')
      const ambPillEl = zivanEl.querySelector('[data-zivan-ambulance-pill]')

      const motionEls = {}
      ZIVAN_CARD_KEYS.forEach((key) => {
        motionEls[key] = zivanEl.querySelector(`[data-zivan-motion="${key}"]`)
      })

      // Scroll-triggered typography reveals
      if (kickerEl) gsap.set(kickerEl, { opacity: 0, y: 12, ...blurProps(mobilePerf, 6) })
      if (summaryLines.length > 0) {
        gsap.set(summaryLines, { opacity: 0, y: 14, ...blurProps(mobilePerf, 8) })
      }
      if (wordmarkEl) gsap.set(wordmarkEl, { opacity: 0, y: 20, ...blurProps(mobilePerf, 14) })
      if (exploreEl) gsap.set(exploreEl, { opacity: 0, y: 12, ...blurProps(mobilePerf, 8) })

      const headerTl = gsap.timeline({ paused: true })
      if (kickerEl) {
        headerTl.to(kickerEl, {
          opacity: 1,
          y: 0,
          ...blurProps(mobilePerf, 0),
          duration: 0.7,
          ease: 'power2.out',
        })
      }
      if (summaryLines.length > 0) {
        headerTl.to(
          summaryLines,
          {
            opacity: 1,
            y: 0,
            ...blurProps(mobilePerf, 0),
            duration: 0.72,
            stagger: 0.2,
            ease: 'power2.out',
          },
          '<+0.12'
        )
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

      const headerTrigger = ScrollTrigger.create({
        trigger: zivanEl,
        start: 'top 84%',
        onEnter: () => headerTl.play(),
        onLeaveBack: () => headerTl.reverse(),
      })

      const wordmarkTrigger = ScrollTrigger.create({
        trigger: zivanEl,
        start: 'top 76%',
        onEnter: () => wordmarkTl.play(),
        onLeaveBack: () => wordmarkTl.reverse(),
      })

      const footerTrigger = ScrollTrigger.create({
        trigger: footerEl || zivanEl,
        start: 'top 95%',
        onEnter: () => footerTl.play(),
        onLeaveBack: () => footerTl.reverse(),
      })

      const cardTls = {}
      let watchFlowLoop = null
      let watchHeartLoop = null
      let radiateLoop = null
      let sirenLoop = null
      let ambulanceDelayCall = null
      const revealState = {
        watch: false,
        wellness: false,
        mood: false,
        sos: false,
        ambulance: false,
      }

      // 01 WATCH: tilts smoothly from top strap + screen turns on + live flowing ECG
      if (motionEls.watch) {
        gsap.set(motionEls.watch, {
          rotation: 16,
          transformOrigin: '50% 6%',
        })
        if (watchScreenEl) gsap.set(watchScreenEl, { opacity: 0.12 })
        if (heartEl) gsap.set(heartEl, { scale: 0.72, opacity: 0, svgOrigin: '169 271' })
        if (watchStatsEls.length > 0) gsap.set(watchStatsEls, { opacity: 0 })
        if (ecgEl) gsap.set(ecgEl, { opacity: 0 })
        if (ecgFlowEl) gsap.set(ecgFlowEl, { x: 0 })

        const watchTl = gsap
          .timeline({ paused: true })
          .to(motionEls.watch, {
            rotation: 0,
            duration: 0.85,
            ease: 'power2.out',
          })
        if (watchScreenEl) {
          watchTl.to(watchScreenEl, { opacity: 1, duration: 0.35, ease: 'power1.out' }, '<+0.15')
        }
        if (heartEl) {
          watchTl.to(
            heartEl,
            { scale: 1, opacity: 1, duration: 0.38, ease: 'back.out(1.9)' },
            '<+0.12'
          )
        }
        if (watchStatsEls.length > 0) {
          watchTl.to(watchStatsEls, { opacity: 1, duration: 0.35, ease: 'power1.out' }, '<+0.08')
        }
        if (ecgEl) {
          watchTl.to(
            ecgEl,
            { opacity: 1, duration: 0.45, ease: 'power2.out' },
            '<+0.08'
          )
        }
        cardTls.watch = watchTl
      }

      // 02 SLEEP & HYDRATION: bottle shifts smoothly into position & water drops from filled to level
      if (motionEls.wellness) {
        if (bottleEl) gsap.set(bottleEl, { x: -24 })
        if (bottleWaterEl) gsap.set(bottleWaterEl, { y: -48 })
        if (sparkleEls.length > 0) {
          gsap.set(sparkleEls, { scale: 0.7, opacity: 0.5, transformOrigin: '50% 50%' })
        }

        const wellnessTl = gsap.timeline({ paused: true })
        if (bottleEl) {
          wellnessTl.to(bottleEl, { x: 0, duration: 0.82, ease: 'power2.out' })
        }
        if (bottleWaterEl) {
          wellnessTl.to(
            bottleWaterEl,
            { y: 0, duration: 1.05, ease: 'power2.inOut' },
            '<+0.08'
          )
        }
        if (sparkleEls.length > 0) {
          wellnessTl.to(
            sparkleEls,
            { scale: 1, opacity: 1, duration: 0.45, stagger: 0.14, ease: 'back.out(1.7)' },
            '<+0.15'
          )
        }
        cardTls.wellness = wellnessTl
      }

      // 03 MENTAL WELLBEING: outer circles radiate calmly outward
      if (motionEls.mood) {
        if (moodWaveEls.length > 0) {
          gsap.set(moodWaveEls, { scale: 0.78, opacity: 0, svgOrigin: '1224 343' })
        }
        const moodTl = gsap.timeline({ paused: true })
        if (moodOuterEl) {
          moodTl.fromTo(
            moodOuterEl,
            { scale: 0.9, opacity: 0.55, svgOrigin: '1224 343' },
            { scale: 1, opacity: 1, svgOrigin: '1224 343', duration: 0.6, ease: 'power2.out' }
          )
        }
        cardTls.mood = moodTl
      }

      // 04 SOS SIREN: red buzz rays blink at slow deliberate interval without glow blur
      if (motionEls.sos) {
        if (sirenRaysEl) gsap.set(sirenRaysEl, { opacity: 0, scale: 0.88, svgOrigin: '971 542' })

        const sosTl = gsap.timeline({ paused: true })
        if (sirenRaysEl) {
          sosTl.to(sirenRaysEl, {
            opacity: 1,
            scale: 1,
            duration: 0.42,
            ease: 'power2.out',
          })
        }
        cardTls.sos = sosTl
      }

      // 05 AMBULANCE: enters from far left edge & fades in after siren starts buzzing
      if (motionEls.ambulance) {
        if (ambVehicleEl) gsap.set(ambVehicleEl, { x: -180, opacity: 0 })
        if (ambPillEl) gsap.set(ambPillEl, { x: -24, opacity: 0 })

        const ambTl = gsap.timeline({ paused: true })
        if (ambVehicleEl) {
          ambTl.to(ambVehicleEl, {
            x: 0,
            opacity: 1,
            duration: 0.98,
            ease: 'power3.out',
          })
        }
        if (ambPillEl) {
          ambTl.to(
            ambPillEl,
            { x: 0, opacity: 1, duration: 0.52, ease: 'power2.out' },
            '>-0.28'
          )
        }
        cardTls.ambulance = ambTl
      }

      const startWatchFlow = () => {
        if (!watchFlowLoop && ecgFlowEl) {
          watchFlowLoop = gsap.fromTo(
            ecgFlowEl,
            { x: 0 },
            { x: -42, duration: 1.55, ease: 'none', repeat: -1 }
          )
        }
        if (!watchHeartLoop && heartEl) {
          watchHeartLoop = gsap
            .timeline({ repeat: -1, repeatDelay: 0.75 })
            .to(heartEl, { scale: 1.18, duration: 0.16, ease: 'power2.out', svgOrigin: '169 271' })
            .to(heartEl, { scale: 1, duration: 0.16, ease: 'power1.in', svgOrigin: '169 271' })
            .to(heartEl, { scale: 1.12, duration: 0.14, ease: 'power2.out', svgOrigin: '169 271' })
            .to(heartEl, { scale: 1, duration: 0.24, ease: 'power1.out', svgOrigin: '169 271' })
        }
      }

      const stopWatchFlow = () => {
        if (watchFlowLoop) {
          watchFlowLoop.kill()
          watchFlowLoop = null
        }
        if (watchHeartLoop) {
          watchHeartLoop.kill()
          watchHeartLoop = null
        }
        if (ecgFlowEl) gsap.set(ecgFlowEl, { x: 0 })
      }

      const startRadiate = () => {
        if (radiateLoop || moodWaveEls.length === 0) return
        radiateLoop = gsap
          .timeline({ repeat: -1, repeatDelay: 0.45 })
          .fromTo(
            moodWaveEls,
            { scale: 0.78, opacity: 0.85, svgOrigin: '1224 343' },
            {
              scale: 1.38,
              opacity: 0,
              svgOrigin: '1224 343',
              duration: 2.2,
              ease: 'power1.out',
            }
          )
      }

      const stopRadiate = () => {
        if (radiateLoop) {
          radiateLoop.kill()
          radiateLoop = null
        }
        if (moodWaveEls.length > 0) {
          gsap.set(moodWaveEls, { scale: 0.78, opacity: 0, svgOrigin: '1224 343' })
        }
      }

      const startSirenBuzz = () => {
        if (sirenLoop || !sirenRaysEl) return
        sirenLoop = gsap
          .timeline({ repeat: -1, yoyo: true, repeatDelay: 0.45 })
          .to(sirenRaysEl, { opacity: 0.14, duration: 0.72, ease: 'sine.inOut' })
      }

      const stopSirenBuzz = () => {
        if (sirenLoop) {
          sirenLoop.kill()
          sirenLoop = null
        }
      }

      let cachedPathData = ''
      let cardThresholds = []
      let zivanStartLen = 0

      const handleDraw = (event) => {
        const { pathEl, pathData, drawnLen, totalLength, aquaEndLen, zivanEndLen, zivanMeta } =
          event.detail || {}
        if (!pathEl || !zivanMeta || totalLength <= aquaEndLen) return

        if (pathData !== cachedPathData) {
          cachedPathData = pathData
          zivanStartLen = aquaEndLen
          const segEnd = zivanEndLen > aquaEndLen ? zivanEndLen : totalLength
          const segSpan = segEnd - aquaEndLen

          if (zivanMeta.isDesktop) {
            cardThresholds = [
              { key: 'watch', len: aquaEndLen + segSpan * 0.14 },
              { key: 'wellness', len: aquaEndLen + segSpan * 0.32 },
              { key: 'mood', len: aquaEndLen + segSpan * 0.47 },
              { key: 'sos', len: aquaEndLen + segSpan * 0.61 },
              { key: 'ambulance', len: aquaEndLen + segSpan * 0.71 },
            ]
          } else {
            const sampleCount = 64
            cardThresholds = ZIVAN_CARD_KEYS.map((key, idx) => {
              const ptTarget = zivanMeta.waypoints[idx]
              if (!ptTarget) return { key, len: aquaEndLen + segSpan * ((idx + 1) / 6) }
              let bestLen = aquaEndLen + segSpan * ((idx + 1) / 6)
              let bestDist = Infinity
              for (let s = 0; s <= sampleCount; s += 1) {
                const l = aquaEndLen + (segSpan * s) / sampleCount
                const pt = pathEl.getPointAtLength(l)
                const dist = Math.hypot(pt.x - ptTarget.x, pt.y - ptTarget.y)
                if (dist < bestDist) {
                  bestDist = dist
                  bestLen = l
                }
              }
              return { key, len: Math.max(aquaEndLen, bestLen - 40) }
            })
          }
        }

        cardThresholds.forEach(({ key, len }) => {
          const tl = cardTls[key]
          if (!tl) return
          const hideBelow = Math.max(zivanStartLen, len - 55)

          if (key === 'ambulance') {
            // Ensure ambulance waits until siren starts buzzing
            if (drawnLen >= len && revealState.sos && !revealState.ambulance) {
              revealState.ambulance = true
              ambulanceDelayCall?.kill()
              ambulanceDelayCall = gsap.delayedCall(0.28, () => {
                if (revealState.ambulance) tl.play()
              })
            } else if (drawnLen < hideBelow && revealState.ambulance) {
              revealState.ambulance = false
              ambulanceDelayCall?.kill()
              tl.reverse()
            }
            return
          }

          if (drawnLen >= len && !revealState[key]) {
            revealState[key] = true
            tl.play()
            if (key === 'watch') startWatchFlow()
            if (key === 'mood') startRadiate()
            if (key === 'sos') {
              startSirenBuzz()
              const ambEntry = cardThresholds.find((t) => t.key === 'ambulance')
              if (ambEntry && drawnLen >= ambEntry.len && !revealState.ambulance) {
                revealState.ambulance = true
                ambulanceDelayCall?.kill()
                ambulanceDelayCall = gsap.delayedCall(0.32, () => {
                  if (revealState.ambulance) cardTls.ambulance?.play()
                })
              }
            }
          } else if (drawnLen < hideBelow && revealState[key]) {
            revealState[key] = false
            tl.reverse()
            if (key === 'watch') stopWatchFlow()
            if (key === 'mood') stopRadiate()
            if (key === 'sos') {
              stopSirenBuzz()
              if (revealState.ambulance) {
                revealState.ambulance = false
                ambulanceDelayCall?.kill()
                cardTls.ambulance?.reverse()
              }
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
        headerTrigger.kill()
        wordmarkTrigger.kill()
        footerTrigger.kill()
        headerTl.kill()
        wordmarkTl.kill()
        footerTl.kill()
        stopWatchFlow()
        stopRadiate()
        stopSirenBuzz()
        ambulanceDelayCall?.kill()
        Object.values(cardTls).forEach((tl) => tl.kill())
        Object.values(motionEls).forEach((el) => {
          if (el) gsap.set(el, { clearProps: 'transform' })
        })
        gsap.set(
          [
            kickerEl,
            ...summaryLines,
            wordmarkEl,
            exploreEl,
            watchScreenEl,
            ...watchStatsEls,
            sirenDomeEl,
          ].filter(Boolean),
          { clearProps: 'opacity,filter' }
        )
        gsap.set(
          [
            ecgEl,
            ecgFlowEl,
            heartEl,
            bottleEl,
            bottleWaterEl,
            ...sparkleEls,
            ...moodWaveEls,
            moodOuterEl,
            sirenRaysEl,
            ambVehicleEl,
            ambPillEl,
          ].filter(Boolean),
          { clearProps: 'opacity,transform,filter' }
        )
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(zivanEl.querySelectorAll('[data-zivan-motion]'), {
        clearProps: 'transform',
      })
      gsap.set(
        zivanEl.querySelectorAll(
          '[data-zivan-kicker], [data-zivan-summary-line], [data-zivan-wordmark], [data-zivan-explore], [data-zivan-watch-screen], [data-zivan-ecg], [data-zivan-ecg-flow], [data-zivan-heart], [data-zivan-watch-stats], [data-zivan-bottle], [data-zivan-bottle-water], [data-zivan-sparkle], [data-zivan-mood-wave], [data-zivan-mood-outer], [data-zivan-siren-rays], [data-zivan-siren-dome], [data-zivan-ambulance-vehicle], [data-zivan-ambulance-pill]'
        ),
        { clearProps: 'opacity,transform,filter' }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="zivan"
      className="relative overflow-hidden bg-canvas text-black min-[880px]:min-h-dvh"
    >
      <div className="@container relative z-[6] flex w-full flex-col [--u:0.069444444cqw] [--s:min(0.92px,0.232vw)] min-[440px]:[--s:1.04px] min-[600px]:[--s:min(1.04px,0.134vw)] min-[880px]:block min-[880px]:min-h-dvh min-[880px]:[--s:min(0.08333333cqw,0.116dvh)]">
        {/* Massive centered ZIVAN wordmark behind widgets, in front of unified red thread */}
        <div className="pointer-events-none relative z-[6] max-[879px]:order-2 max-[879px]:px-2 max-[879px]:pt-2 max-[879px]:pb-7 min-[880px]:absolute min-[880px]:inset-x-0 min-[880px]:top-[23.5%] min-[880px]:flex min-[880px]:justify-center">
          <h2
            data-zivan-wordmark
            className="pointer-events-auto select-text w-full text-center font-sans font-bold uppercase tracking-[-0.03em] leading-[0.82] text-black max-[879px]:text-[clamp(5.6rem,31.5vw,15.5rem)] min-[880px]:whitespace-nowrap min-[880px]:text-[min(34.5cqw,55dvh)]"
          >
            ZIVAN
          </h2>
        </div>

        {/* Top header bar: Kicker top-left & summary top-right (clear of fixed navbar) */}
        <div className="relative z-10 flex flex-col gap-3 max-[879px]:order-1 max-[879px]:px-6 max-[879px]:pt-10 min-[600px]:max-[879px]:flex-row min-[600px]:max-[879px]:items-start min-[600px]:max-[879px]:justify-between min-[880px]:contents">
          <div
            data-zivan-kicker
            className="font-sans font-normal uppercase tracking-[0.04em] text-black max-[879px]:text-sm min-[880px]:absolute min-[880px]:left-[calc(33*var(--u))] min-[880px]:top-[7.2%] min-[880px]:text-[max(0.875rem,calc(18*var(--u)))]"
          >
            03 / HEALTHCARE PLATFORM
          </div>

          <p className="select-text font-sans font-normal leading-[1.28] tracking-[-0.01em] text-black max-[879px]:text-sm min-[600px]:max-[879px]:text-right min-[880px]:absolute min-[880px]:right-[calc(32*var(--u))] min-[880px]:top-[6.4%] min-[880px]:text-right min-[880px]:text-[max(0.95rem,calc(19*var(--u)))]">
            <span data-zivan-summary-line className="block">
              Everyday health monitoring connected to
            </span>
            <span data-zivan-summary-line className="block">
              emergency assistance and nearby hospitals.
            </span>
          </p>
        </div>

        {/* Desktop spatial workflow stage OR tablet/mobile stack */}
        <div className="relative z-10 max-[879px]:order-3 max-[879px]:flex max-[879px]:flex-col max-[879px]:gap-y-12 max-[879px]:px-5 max-[879px]:py-4 min-[600px]:max-[879px]:grid min-[600px]:max-[879px]:grid-cols-[0.95fr_1.05fr] min-[600px]:max-[879px]:place-items-center min-[600px]:max-[879px]:gap-x-4 min-[600px]:max-[879px]:gap-y-14 min-[880px]:pointer-events-none min-[880px]:absolute min-[880px]:inset-0">
          {/* 01 WATCH */}
          <div className="max-[599px]:self-start max-[599px]:ml-2 min-[880px]:absolute min-[880px]:left-[5.8%] min-[880px]:top-[13.6%]">
            <CardWatch cardRef={watchRef} />
          </div>

          {/* 02 SLEEP & HYDRATION */}
          <div className="max-[599px]:self-end max-[599px]:mr-2 min-[880px]:absolute min-[880px]:left-[39.6%] min-[880px]:top-[9.4%]">
            <CardWellness cardRef={wellnessRef} />
          </div>

          {/* 03 MENTAL WELLBEING */}
          <div className="max-[599px]:self-start max-[599px]:ml-2 min-[880px]:absolute min-[880px]:left-[75.8%] min-[880px]:top-[13.8%]">
            <CardMood cardRef={moodRef} />
          </div>

          {/* 04 TRIGGER EMERGENCY SOS */}
          <div className="max-[599px]:self-end max-[599px]:mr-2 min-[880px]:absolute min-[880px]:left-[60.8%] min-[880px]:top-[60.2%]">
            <CardSiren cardRef={sosRef} />
          </div>

          {/* 05 GET HELP ON THE WAY AMBULANCE */}
          <div className="max-[599px]:self-start max-[599px]:ml-1 min-[600px]:max-[879px]:col-span-2 min-[600px]:max-[879px]:justify-self-center min-[880px]:absolute min-[880px]:left-[7.2%] min-[880px]:top-[58.8%]">
            <CardAmbulance cardRef={ambulanceRef} />
          </div>
        </div>

        {/* Footer EXPLORE PROJECT link */}
        <div
          data-zivan-footer
          className="relative z-10 flex justify-end max-[879px]:order-4 max-[879px]:px-6 max-[879px]:pt-10 max-[879px]:pb-12 min-[880px]:absolute min-[880px]:inset-x-0 min-[880px]:bottom-[3.9%] min-[880px]:pr-[calc(53*var(--u))]"
        >
          <a
            data-zivan-explore
            data-cursor="view"
            href="https://nexora-zivan-patient.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Explore Zivan Project"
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

export default Zivan
