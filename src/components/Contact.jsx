import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buildMorphedContactPath } from '../utils/threadPaths'
import { isMobilePerfDevice } from '../utils/motionConfig'

gsap.registerPlugin(ScrollTrigger)

const HEADING_LINES = [
  { text: 'HAVE A', accent: false },
  { text: 'PROBLEM', accent: false },
  { text: 'WORTH', accent: false },
  { text: 'UNTANGLING?', accent: true },
]

const DIRECT_CHANNELS = [
  { label: 'EMAIL', href: 'mailto:abhijeetdas1423@gmail.com', external: false },
  { label: 'GITHUB', href: 'https://github.com/ABH1DAS', external: true },
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/abhijeet-das-2a6131303', external: true },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ArrowUpRightIcon({ className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 18L18 6" />
      <path d="M8 6H18V16" />
    </svg>
  )
}

function ContactModal({ open, onClose }) {
  const backdropRef = useRef(null)
  const dialogRef = useRef(null)
  const nameInputRef = useRef(null)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    const raf = requestAnimationFrame(() => {
      nameInputRef.current?.focus({ preventScroll: true })
    })

    const ctx = gsap.context(() => {
      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.42, ease: 'power2.out' }
        )
      }
      if (dialogRef.current) {
        gsap.fromTo(
          dialogRef.current,
          { y: 28, scale: 0.94 },
          { y: 0, scale: 1, duration: 0.56, ease: 'power3.out' }
        )
      }
    })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', handleKeyDown)
      ctx.revert()
    }
  }, [open, onClose])

  if (!open || typeof document === 'undefined') return null

  const handleSubmit = (event) => {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanMessage = message.trim()

    if (!cleanName) {
      setError('Please enter your name.')
      return
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!cleanMessage) {
      setError("Tell me what's on your mind before sending.")
      return
    }

    setError('')
    setSubmittedName(cleanName)
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setMessage('')
    setError('')
    setSubmittedName('')
  }

  return createPortal(
    <div
      ref={backdropRef}
      onClick={(event) => {
        if (event.target === backdropRef.current) onClose()
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-[2px] sm:px-8"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="relative w-full max-w-[920px] border border-white/15 bg-[#000000] p-7 text-canvas shadow-[0_28px_90px_rgba(0,0,0,0.88)] sm:p-11 lg:p-14"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 inline-flex size-9 cursor-pointer items-center justify-center text-canvas/75 transition-colors duration-200 hover:text-signal sm:top-7 sm:right-7"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            className="size-6"
          >
            <path d="M5 5L19 19M19 5L5 19" />
          </svg>
        </button>

        <div className="grid gap-10 md:grid-cols-[minmax(210px,0.74fr)_minmax(0,1.26fr)] md:gap-12">
          <div className="flex flex-col justify-between">
            <div>
              <h3
                id="contact-modal-title"
                className="font-sans text-[clamp(2.5rem,5vw,4.35rem)] leading-[0.88] font-bold tracking-[-0.03em] uppercase"
              >
                <span className="block text-canvas">LET&apos;S</span>
                <span className="block text-signal">TALK.</span>
              </h3>
              <p className="mt-7 font-sans text-sm leading-[1.45] text-[#C9C6BE] sm:mt-8 sm:text-base">
                A problem, an idea,
                <br />a possibility.
              </p>
            </div>
          </div>

          {submittedName ? (
            <div className="flex flex-col justify-between py-2">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-signal uppercase">
                  THREAD UNTANGLED
                </p>
                <h4 className="mt-4 font-sans text-2xl font-bold tracking-[-0.02em] text-canvas uppercase sm:text-3xl">
                  THANKS, {submittedName}.
                </h4>
                <p className="mt-3 max-w-md font-sans text-sm leading-[1.55] text-[#AEAEB2] sm:text-base">
                  Your message is captured and ready. Looking forward to untangling it together.
                </p>
              </div>
              <div className="mt-10 flex items-center gap-6">
                <button
                  type="button"
                  data-cursor="talk"
                  onClick={handleReset}
                  className="cursor-pointer border-b-2 border-canvas pb-1 font-sans text-sm font-bold tracking-[0.03em] text-canvas uppercase transition-colors hover:border-signal hover:text-signal sm:text-base"
                >
                  SEND ANOTHER
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer font-mono text-xs tracking-[0.14em] text-[#8E8E93] uppercase transition-colors hover:text-canvas"
                >
                  CLOSE
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col justify-between pt-2">
              <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.14em] text-[#9A9A9E] uppercase"
                  >
                    YOUR NAME
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (error) setError('')
                    }}
                    placeholder="Your name"
                    autoComplete="name"
                    className="mt-2.5 w-full border-b border-white/25 bg-transparent pb-2.5 font-sans text-sm text-canvas placeholder:text-[#7E7D82] focus:border-signal focus:outline-none sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.14em] text-[#9A9A9E] uppercase"
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError('')
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="mt-2.5 w-full border-b border-white/25 bg-transparent pb-2.5 font-sans text-sm text-canvas placeholder:text-[#7E7D82] focus:border-signal focus:outline-none sm:text-base"
                  />
                </div>
              </div>

              <div className="mt-8">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.14em] text-[#9A9A9E] uppercase"
                >
                  WHAT&apos;S ON YOUR MIND?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="A problem, an idea, or something you're figuring out."
                  className="mt-2.5 w-full resize-none border-b border-white/25 bg-transparent pb-2.5 font-sans text-sm text-canvas placeholder:text-[#7E7D82] focus:border-signal focus:outline-none sm:text-base"
                />
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                {error ? (
                  <p role="alert" className="font-mono text-xs tracking-[0.04em] text-signal">
                    {error}
                  </p>
                ) : (
                  <span aria-hidden="true" />
                )}

                <button
                  type="submit"
                  data-cursor="talk"
                  className="group ml-auto inline-flex cursor-pointer items-center gap-2.5 border-b-2 border-canvas pb-1 font-sans text-base font-bold tracking-[0.02em] text-canvas uppercase transition-colors duration-200 hover:border-signal hover:text-signal sm:text-xl"
                >
                  <span>SEND MESSAGE</span>
                  <ArrowUpRightIcon className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}

export const Contact = () => {
  const sectionRef = useRef(null)
  const overlayPathRef = useRef(null)
  const handleRef = useRef(null)
  const contactMetaRef = useRef(null)
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    maxDist: 0,
  })
  const morphRef = useRef({ untangle: 0, pullDx: 0, pullDy: 0, waveDx: 0, waveDy: 0 })
  const stateFlagsRef = useRef({
    anchorReached: false,
    isDragging: false,
    isUntangling: false,
    modalOpen: false,
  })
  const activeTweenRef = useRef(null)
  const pullTweenRef = useRef(null)
  const delayCallRef = useRef(null)

  const [contactMeta, setContactMeta] = useState(null)
  const [anchorReached, setAnchorReached] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isUntangling, setIsUntangling] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.02 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    stateFlagsRef.current = { anchorReached, isDragging, isUntangling, modalOpen }
  }, [anchorReached, isDragging, isUntangling, modalOpen])

  const notifyScrollThread = useCallback((active) => {
    window.dispatchEvent(new CustomEvent('scrollthread:contact-untangle', { detail: { active } }))
  }, [])

  const syncVisuals = useCallback(() => {
    const meta = contactMetaRef.current
    if (!meta) return

    const { untangle, pullDx, pullDy, waveDx, waveDy } = morphRef.current
    const { d, handlePt } = buildMorphedContactPath({
      startPt: meta.localStartPt,
      tangledSegs: meta.localSegs,
      untangledSegs: meta.untangledLocalSegs,
      tailWeights: meta.tailWeights,
      staticPrefixCmd: meta.staticPrefixCmd,
      flexStartIdx: meta.flexStartIdx,
      untangleT: untangle,
      pullDx,
      pullDy,
      waveDx,
      waveDy,
    })

    if (overlayPathRef.current) {
      overlayPathRef.current.setAttribute('d', d)
    }
    if (handleRef.current) {
      handleRef.current.style.transform = `translate3d(${handlePt.x.toFixed(2)}px, ${handlePt.y.toFixed(2)}px, 0)`
    }
  }, [])

  const overlayVisible = Boolean(contactMeta) && (anchorReached || isDragging || isUntangling || modalOpen)

  // Hand over Contact segment cleanly once ScrollThread reaches the anchor (or while pulling/modal open)
  useEffect(() => {
    notifyScrollThread(overlayVisible)
    if (overlayVisible) syncVisuals()
  }, [overlayVisible, notifyScrollThread, syncVisuals])

  // Gentle pendulum wave along only the loose ~3cm tail end once anchor is reached and section is visible
  useEffect(() => {
    if (!overlayVisible || !inView) return undefined

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const morph = morphRef.current
    if (prefersReduced) {
      morph.waveDx = 0
      morph.waveDy = 0
      syncVisuals()
      return undefined
    }

    const mobilePerf = isMobilePerfDevice()
    const startTime = gsap.ticker.time
    let lastWaveTick = 0
    const tick = (time) => {
      const { isDragging: dragging, isUntangling: untangling, modalOpen: open } =
        stateFlagsRef.current
      if (dragging || untangling) {
        morph.waveDx *= 0.85
        morph.waveDy *= 0.85
        syncVisuals()
        return
      }
      if (mobilePerf && time - lastWaveTick < 0.032) return
      lastWaveTick = time

      const ramp = Math.min(1, Math.max(0, (time - startTime) / 0.65))
      const ampScale = (open ? 0.45 : 1) * ramp * ramp * (3 - 2 * ramp)
      morph.waveDx =
        (Math.sin(time * 1.85) * 9 + Math.sin(time * 3.1 + 0.6) * 2.6) * ampScale
      morph.waveDy = Math.cos(time * 3.7) * 2.2 * ampScale
      syncVisuals()
    }

    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      morph.waveDx = 0
      morph.waveDy = 0
    }
  }, [overlayVisible, inView, syncVisuals])

  useEffect(() => {
    const handleDraw = (event) => {
      const detail = event.detail
      if (!detail) return

      const meta = detail.contactMeta ?? null
      contactMetaRef.current = meta
      setContactMeta((prev) => (prev === meta ? prev : meta))

      if (meta) {
        const reached = detail.drawnLen >= detail.totalLength - 6
        setAnchorReached((prev) => {
          if (prev !== reached && reached) syncVisuals()
          return prev === reached ? prev : reached
        })
      } else {
        setAnchorReached(false)
      }
    }

    window.addEventListener('scrollthread:draw', handleDraw)
    window.dispatchEvent(new Event('scrollthread:request-draw'))

    return () => {
      window.removeEventListener('scrollthread:draw', handleDraw)
    }
  }, [syncVisuals])

  useLayoutEffect(() => {
    const el = sectionRef.current
    if (!el) return undefined

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const mobilePerf = isMobilePerfDevice()
      const shiftLines = Array.from(el.querySelectorAll('[data-contact-shift]'))
      const headingEls = Array.from(el.querySelectorAll('[data-contact-line]'))
      const ctaEl = el.querySelector('[data-contact-cta]')
      const channelsEl = el.querySelector('[data-contact-channels]')

      const getShiftAmp = () => {
        const vw = window.innerWidth
        if (vw >= 880) return Math.min(34, (30 / 1440) * vw)
        if (vw >= 600) return 22
        return 14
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
              end: 'bottom bottom',
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        )
      })

      gsap.set(headingEls, {
        opacity: 0,
        y: 28,
        ...(mobilePerf ? {} : { filter: 'blur(20px)' }),
      })
      if (ctaEl) {
        gsap.set(ctaEl, {
          opacity: 0,
          y: 14,
          ...(mobilePerf ? {} : { filter: 'blur(6px)' }),
        })
      }
      if (channelsEl) {
        gsap.set(channelsEl, {
          opacity: 0,
          y: 14,
          ...(mobilePerf ? {} : { filter: 'blur(6px)' }),
        })
      }

      const tl = gsap.timeline({ paused: true })
      if (headingEls.length) {
        tl.to(headingEls, {
          opacity: 1,
          y: 0,
          ...(mobilePerf ? {} : { filter: 'blur(0px)' }),
          duration: 1.0,
          stagger: 0.18,
          ease: 'power2.out',
        })
      }
      if (ctaEl) {
        tl.to(
          ctaEl,
          {
            opacity: 1,
            y: 0,
            ...(mobilePerf ? {} : { filter: 'blur(0px)' }),
            duration: 0.55,
            ease: 'power2.out',
          },
          '<+0.25'
        )
      }
      if (channelsEl) {
        tl.to(
          channelsEl,
          {
            opacity: 1,
            y: 0,
            ...(mobilePerf ? {} : { filter: 'blur(0px)' }),
            duration: 0.55,
            ease: 'power2.out',
          },
          '<+0.08'
        )
      }

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 82%',
        onEnter: () => tl.play(),
        onEnterBack: () => tl.play(),
        onLeaveBack: () => tl.reverse(),
        onRefresh: (self) => {
          if (self.isActive && tl.progress() === 0) tl.play()
        },
      })

      if (st.isActive) tl.play(0)

      return () => {
        st.kill()
        tl.kill()
        shiftTweens.forEach((tw) => {
          tw.scrollTrigger?.kill()
          tw.kill()
        })
        gsap.set([...shiftLines, ...headingEls, ctaEl, channelsEl].filter(Boolean), {
          clearProps: 'opacity,transform,filter',
        })
      }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(
        el.querySelectorAll(
          '[data-contact-shift], [data-contact-line], [data-contact-cta], [data-contact-channels]'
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

  useEffect(() => {
    return () => {
      activeTweenRef.current?.kill()
      pullTweenRef.current?.kill()
      delayCallRef.current?.kill()
      notifyScrollThread(false)
    }
  }, [notifyScrollThread])

  const triggerUntangleAndOpen = useCallback(() => {
    activeTweenRef.current?.kill()
    pullTweenRef.current?.kill()
    delayCallRef.current?.kill()

    setIsUntangling(true)
    notifyScrollThread(true)
    syncVisuals()

    pullTweenRef.current = gsap.to(morphRef.current, {
      pullDx: 0,
      pullDy: 0,
      waveDx: 0,
      waveDy: 0,
      duration: 0.64,
      ease: 'power3.out',
      onUpdate: syncVisuals,
    })

    activeTweenRef.current = gsap.to(morphRef.current, {
      untangle: 1,
      duration: 1.22,
      ease: 'power2.inOut',
      onUpdate: syncVisuals,
    })

    delayCallRef.current = gsap.delayedCall(0.78, () => {
      setIsUntangling(false)
      setModalOpen(true)
    })
  }, [notifyScrollThread, syncVisuals])

  const handleCloseModal = useCallback(() => {
    setModalOpen(false)
    setIsUntangling(false)
    activeTweenRef.current?.kill()
    pullTweenRef.current?.kill()
    delayCallRef.current?.kill()

    if (!contactMetaRef.current) {
      notifyScrollThread(false)
      return
    }

    activeTweenRef.current = gsap.to(morphRef.current, {
      untangle: 0,
      pullDx: 0,
      pullDy: 0,
      duration: 0.72,
      ease: 'power2.inOut',
      onUpdate: syncVisuals,
    })
  }, [notifyScrollThread, syncVisuals])

  const handlePointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    event.preventDefault()

    activeTweenRef.current?.kill()
    pullTweenRef.current?.kill()
    delayCallRef.current?.kill()

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      maxDist: 0,
    }
    event.currentTarget.setPointerCapture(event.pointerId)

    setIsDragging(true)
    setIsUntangling(false)
    notifyScrollThread(true)
    syncVisuals()
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== event.pointerId) return

    const dxRaw = event.clientX - drag.startX
    const dyRaw = event.clientY - drag.startY
    drag.maxDist = Math.max(drag.maxDist, Math.hypot(dxRaw, dyRaw))

    // During pull, ONLY the trailing ~3cm bends cleanly under cursor while upper knot stays anchored.
    morphRef.current.pullDx = Math.max(-120, Math.min(120, dxRaw))
    morphRef.current.pullDy = Math.max(-45, Math.min(130, dyRaw))
    morphRef.current.waveDx = 0
    morphRef.current.waveDy = 0
    syncVisuals()
  }

  const handlePointerUp = (event) => {
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== event.pointerId) return
    drag.active = false

    const dxRaw = event.clientX - drag.startX
    const dyRaw = event.clientY - drag.startY
    const pullDist = Math.hypot(dxRaw, dyRaw)
    const wasClick = drag.maxDist < 8

    setIsDragging(false)

    if (pullDist >= 34 || dyRaw >= 28 || wasClick) {
      triggerUntangleAndOpen()
      return
    }

    pullTweenRef.current?.kill()
    pullTweenRef.current = gsap.to(morphRef.current, {
      pullDx: 0,
      pullDy: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.48)',
      onUpdate: syncVisuals,
    })
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      triggerUntangleAndOpen()
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="relative overflow-hidden bg-canvas text-black min-[880px]:min-h-dvh"
    >
      {/* Active interactive red thread overlay once reached, waving, pulling, or untangling */}
      <svg
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering={isMobilePerfDevice() ? 'auto' : 'geometricPrecision'}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[6] size-full overflow-visible transition-opacity duration-75 ${
          overlayVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <path
          ref={overlayPathRef}
          d=""
          stroke="#FF1D22"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Moving loose thread end ring (sways and follows 3cm pull) */}
      <div
        ref={handleRef}
        style={
          contactMeta?.localTailPt
            ? {
                transform: `translate3d(${contactMeta.localTailPt.x.toFixed(2)}px, ${contactMeta.localTailPt.y.toFixed(2)}px, 0)`,
              }
            : undefined
        }
        className={`pointer-events-none absolute top-0 left-0 z-[9] transition-opacity duration-300 ${
          overlayVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="relative -translate-x-1/2 -translate-y-1/2">
          <button
            type="button"
            data-cursor="talk"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            aria-label="Pull loose thread end to untangle and open contact form"
            className={`group pointer-events-auto relative flex size-12 touch-none flex-col items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-signal ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {!isDragging && !isUntangling && !modalOpen && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute size-5 rounded-full border border-signal/55 animate-ping"
              />
            )}
            <span
              aria-hidden="true"
              className={`pointer-events-none relative flex size-3.5 items-center justify-center rounded-full border-2 border-signal transition-transform duration-200 group-hover:scale-125 ${
                isDragging || isUntangling ? 'scale-125 bg-signal' : 'bg-canvas'
              }`}
            >
              <span
                className={`size-1 rounded-full transition-colors ${
                  isDragging || isUntangling ? 'bg-canvas' : 'bg-signal'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Stationary anchor micro-label centered underneath resting tail end */}
      <span
        aria-hidden="true"
        style={
          contactMeta?.localTailPt
            ? {
                left: `${contactMeta.localTailPt.x.toFixed(2)}px`,
                top: `${(contactMeta.localTailPt.y + 24).toFixed(2)}px`,
              }
            : undefined
        }
        className={`pointer-events-none absolute z-[8] -translate-x-1/2 font-mono text-[10px] tracking-[0.16em] whitespace-nowrap uppercase transition-all duration-300 ${
          overlayVisible ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
        } ${isDragging || isUntangling ? 'text-signal' : 'text-black/60'}`}
      >
        {isUntangling ? 'UNTANGLING...' : 'PULL TO UNTANGLE'}
      </span>

      {/* Section Content */}
      <div className="@container relative z-[7] flex w-full flex-col [--u:0.069444444cqw] [--s:min(0.069444444cqw,0.09756dvh)] min-[880px]:min-h-dvh min-[880px]:justify-center min-[880px]:px-[calc(48*var(--u))] min-[880px]:py-[9.5vh] max-[879px]:px-6 max-[879px]:pt-16 max-[879px]:pb-10">
        <div className="pointer-events-none max-w-[calc(940*var(--u))] text-left">
          <h2 className="font-sans font-bold tracking-[-0.03em] leading-[0.89] text-black uppercase max-[879px]:text-[clamp(2.9rem,12.5vw,5.25rem)] min-[880px]:text-[calc(124*var(--s))]">
            {HEADING_LINES.map(({ text, accent }) => (
              <span key={text} data-contact-shift className="block will-change-transform">
                <span
                  data-contact-line
                  className={`block ${accent ? 'text-signal' : 'text-black'}`}
                >
                  {text}
                </span>
              </span>
            ))}
          </h2>
        </div>

        {/* Tablet & Mobile thread stage so loops never overlap heading or bottom bar */}
        <div
          data-contact-thread-stage
          aria-hidden="true"
          className="pointer-events-none my-4 h-[370px] w-full min-[600px]:h-[460px] min-[880px]:hidden"
        />

        <div className="mt-auto flex items-end justify-between gap-4 pt-4 min-[880px]:absolute min-[880px]:inset-x-[calc(48*var(--u))] min-[880px]:bottom-[max(1.25rem,2.8vh)] min-[880px]:mt-0 min-[880px]:pt-0">
          <div data-contact-cta className="shrink-0">
            <button
              type="button"
              data-cursor="talk"
              onClick={triggerUntangleAndOpen}
              className="group pointer-events-auto inline-flex cursor-pointer items-center gap-2.5 border-b-2 border-signal pb-1.5 font-sans text-xl font-bold tracking-[0.02em] text-black uppercase transition-colors duration-200 hover:border-black min-[600px]:text-2xl min-[880px]:gap-[calc(12*var(--s))] min-[880px]:pb-[calc(6*var(--s))] min-[880px]:text-[clamp(1.25rem,calc(32*var(--s)),2.25rem)]"
            >
              <span>
                LET&apos;S TALK<span className="text-signal">.</span>
              </span>
              <ArrowUpRightIcon className="size-5 text-black transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 min-[880px]:size-[calc(28*var(--s))]" />
            </button>
          </div>

          <nav
            data-contact-channels
            aria-label="Direct social channels"
            className="pointer-events-auto flex flex-col items-end text-right"
          >
            <ul className="flex flex-col items-end gap-1.5">
              {DIRECT_CHANNELS.map(({ label, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group inline-flex w-[142px] items-center justify-end gap-2.5 border-b border-black/15 pb-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-black/85 uppercase transition-colors duration-200 hover:border-signal hover:text-signal sm:w-[164px] sm:text-xs"
                  >
                    <span>{label}</span>
                    <ArrowUpRightIcon className="size-3.5 text-black/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <ContactModal open={modalOpen} onClose={handleCloseModal} />
    </section>
  )
}

export default Contact
