import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Sub-components ───────────────────────────────────────────────────────────

/**
 * Shown when the video asset is absent or fails to load.
 * Renders a full-viewport deep-black gradient with a breathing
 * grid pattern and pulsing noise so the section looks intentional.
 */
function VideoFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Deep gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 40%, #111111 0%, #050505 60%, #000000 100%)',
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 placeholder-pulse"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Radial bloom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 40% 30% at 50% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Horizontal scan lines */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,1) 3px, rgba(255,255,255,1) 4px)',
        }}
      />
    </div>
  )
}

/**
 * Scroll-progress indicator bar at the bottom of the hero.
 */
function ScrollProgressBar({ progressRef }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10">
      <div
        ref={progressRef}
        className="h-full bg-white/60 origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HeroVideoScrub() {
  const sectionRef    = useRef(null)
  const videoRef      = useRef(null)
  const overlayRef    = useRef(null)
  const headlineRef   = useRef(null)
  const sublineRef    = useRef(null)
  const scrollLineRef = useRef(null)
  const progressRef   = useRef(null)
  const ctaRef        = useRef(null)

  const [videoReady, setVideoReady] = useState(false)
  const [videoError, setVideoError] = useState(false)

  // ── Video scrubbing via scroll ──────────────────────────────────────────────
  useEffect(() => {
    if (!videoReady || videoError) return
    const video = videoRef.current
    if (!video || !video.duration) return

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        video.currentTime = self.progress * video.duration
      },
    })

    return () => trigger.kill()
  }, [videoReady, videoError])

  // ── Typography & overlay animations ────────────────────────────────────────
  useEffect(() => {
    const section = sectionRef.current
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      })

      // Headline fades in then out
      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 40, letterSpacing: '0.4em' },
        { opacity: 1, y: 0, letterSpacing: '0.25em', duration: 0.3, ease: 'power2.out' },
        0
      )
        .to(headlineRef.current, { opacity: 0, y: -30, duration: 0.25 }, 0.6)

      // Sub-line mirrors headline with a slight delay
      tl.fromTo(
        sublineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
        0.05
      )
        .to(sublineRef.current, { opacity: 0, y: -20, duration: 0.2 }, 0.62)

      // CTA button
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' },
        0.12
      )
        .to(ctaRef.current, { opacity: 0, y: -16, duration: 0.2 }, 0.64)

      // Scroll indicator fades out early
      tl.to(scrollLineRef.current, { opacity: 0, duration: 0.15 }, 0.1)

      // Progress bar fill
      if (progressRef.current) {
        tl.fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: 'none' },
          0
        )
      }
    }, section)

    return () => ctx.revert()
  }, [])

  // ── Initial entrance animation (not scroll-driven) ──────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(overlayRef.current, {
        opacity: 0,
        duration: 1.6,
        ease: 'power2.inOut',
        delay: 0.4,
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    /*
     * The outer section is tall (300vh) so scroll distance maps to
     * scrub progress. The inner sticky container stays pinned in
     * the viewport for the full scroll range.
     */
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: '300vh' }}
    >
      {/* ── Sticky viewport pin ─────────────────────────────────── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Video — Coverr Brooklyn Bridge bokeh (dark, cinematic) */}
        <video
          ref={videoRef}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            videoReady && !videoError ? 'opacity-100' : 'opacity-0'
          }`}
          src="https://cdn.coverr.co/videos/coverr-an-iphone-filming-in-a-shop-5982/1080p.mp4"
          muted
          playsInline
          preload="auto"
          onCanPlayThrough={() => setVideoReady(true)}
          onError={() => setVideoError(true)}
        />

        {/* Fallback renders whenever video is absent / errored */}
        {(!videoReady || videoError) && <VideoFallback />}

        {/* Dark vignette over video / fallback */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(5,5,5,0.35) 0%, rgba(5,5,5,0.15) 50%, rgba(5,5,5,0.7) 100%)',
          }}
        />

        {/* ── Typography overlay ───────────────────────────────── */}
        <div
          ref={overlayRef}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          {/* Pre-title rule */}
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-12 bg-white/30" />
            <span className="text-white/40 text-xs tracking-[0.4em] uppercase">
              Apple Collection 2025
            </span>
            <div className="h-px w-12 bg-white/30" />
          </div>

          {/* Main headline */}
          <h1
            ref={headlineRef}
            className="text-white font-thin text-[clamp(2.5rem,8vw,7rem)] leading-[0.95] tracking-[0.25em] uppercase"
            style={{ willChange: 'transform, opacity' }}
          >
            The Art of<br />
            <span className="font-extralight">Minimalism</span>
          </h1>

          {/* Sub-line */}
          <p
            ref={sublineRef}
            className="mt-8 text-white/40 text-sm tracking-[0.3em] uppercase max-w-sm"
            style={{ willChange: 'transform, opacity' }}
          >
            Curated for those who demand perfection
          </p>

          {/* CTA */}
          <button
            ref={ctaRef}
            className="mt-12 group flex items-center gap-4 border border-white/20 hover:border-white/60 px-10 py-4 text-white/70 hover:text-white text-xs tracking-[0.3em] uppercase transition-all duration-500"
            style={{ willChange: 'transform, opacity' }}
          >
            Explore Collection
            <svg
              className="w-4 h-px group-hover:w-8 transition-all duration-500 overflow-visible"
              viewBox="0 0 32 1"
              fill="none"
            >
              <line x1="0" y1="0.5" x2="28" y2="0.5" stroke="currentColor" strokeWidth="1" />
              <path d="M24 -3 L30 0.5 L24 4" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
          </button>
        </div>

        {/* ── Scroll indicator ─────────────────────────────────── */}
        <div
          ref={scrollLineRef}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-white/30 text-[10px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </div>

        <ScrollProgressBar progressRef={progressRef} />
      </div>
    </section>
  )
}
