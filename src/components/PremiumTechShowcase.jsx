import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PRODUCTS } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

// ─── Typewriter / terminal decode animation ───────────────────────────────────

function useTypewriter(text, running, speed = 28) {
  const [displayed, setDisplayed] = useState('')
  const timerRef = useRef(null)

  useEffect(() => {
    if (!running) { setDisplayed(''); return }
    let i = 0
    setDisplayed('')
    timerRef.current = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) clearInterval(timerRef.current)
    }, speed)
    return () => clearInterval(timerRef.current)
  }, [text, running, speed])

  return displayed
}

// ─── Single spec row with terminal decode ────────────────────────────────────

function SpecRow({ label, value, delay, active }) {
  const [go, setGo] = useState(false)
  const decoded = useTypewriter(value, go, 22)

  useEffect(() => {
    if (!active) { setGo(false); return }
    const t = setTimeout(() => setGo(true), delay)
    return () => clearTimeout(t)
  }, [active, delay])

  return (
    <div className="flex items-center justify-between gap-4 py-2 border-b border-white/5 last:border-0">
      <span
        className="text-[10px] tracking-[0.3em] uppercase shrink-0"
        style={{ color: 'rgba(255,255,255,0.35)' }}
      >
        {label}
      </span>
      <span className="text-xs font-mono text-white/90 tabular-nums min-w-[120px] text-right">
        {go ? decoded : <span className="opacity-0">{value}</span>}
        {go && decoded.length < value.length && (
          <span className="inline-block w-[6px] h-[11px] bg-white/70 ml-0.5 animate-pulse align-middle" />
        )}
      </span>
    </div>
  )
}

// ─── Glassmorphic spec card ───────────────────────────────────────────────────

function SpecCard({ product, visible, index, total, onEnter, onLeave, onAcquire }) {
  const cardRef = useRef(null)
  // Place card on the LEFT for the last product, RIGHT for everyone else.
  // This prevents overflow on the rightmost item.
  const openLeft = index === total - 1

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const enterX = openLeft ? -24 : 24
    const exitX  = openLeft ? -16 : 16
    if (visible) {
      gsap.killTweensOf(el)
      gsap.fromTo(
        el,
        { opacity: 0, x: enterX, scale: 0.94, filter: 'blur(6px)' },
        { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)', duration: 0.45, ease: 'power3.out' }
      )
    } else {
      gsap.killTweensOf(el)
      gsap.to(el, { opacity: 0, x: exitX, scale: 0.96, filter: 'blur(4px)', duration: 0.3, ease: 'power2.in' })
    }
  }, [visible, openLeft])

  return (
    <div
      ref={cardRef}
      className="absolute top-1/2 -translate-y-1/2"
      style={{
        opacity: 0,
        zIndex: 100,
        width: 260 + 24,          /* 260px card + 24px transparent bridge */
        ...(openLeft
          ? { right: '100%', paddingRight: 24 }
          : { left: '100%',  paddingLeft:  24 }),
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* Card shell */}
      <div
        className="relative overflow-hidden rounded-sm"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0.6) 100%)',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          boxShadow: `0 0 0 1px rgba(255,255,255,0.04) inset, 0 24px 60px rgba(0,0,0,0.7), 0 0 40px rgba(${product.accentHue},0.06)`,
        }}
      >
        {/* Header */}
        <div
          className="px-4 py-3 border-b border-white/8 flex items-center justify-between"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-white/40">SPEC MATRIX</span>
          </div>
          <span
            className="text-[9px] tracking-[0.25em] uppercase font-mono px-2 py-0.5"
            style={{
              color: product.badgeColor,
              border: `1px solid ${product.badgeColor}33`,
              background: `${product.badgeColor}11`,
            }}
          >
            {product.badge}
          </span>
        </div>

        {/* Spec rows */}
        <div className="px-4 py-3">
          {product.specs.map((s, i) => (
            <SpecRow
              key={s.key}
              label={s.key}
              value={s.value}
              delay={i * 90}
              active={visible}
            />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="px-4 pb-4 pt-1">
          <button
            className="w-full py-2.5 text-[10px] tracking-[0.35em] uppercase transition-all duration-300 hover:opacity-80 active:scale-[0.97]"
            style={{
              border: `1px solid rgba(${product.accentHue},0.3)`,
              color: `rgba(${product.accentHue},0.8)`,
              background: `rgba(${product.accentHue},0.05)`,
            }}
            onClick={(e) => { e.stopPropagation(); onAcquire?.(product) }}
          >
            Acquire Unit
          </button>
        </div>

        {/* Corner scan-line accent */}
        <div
          className="absolute top-0 left-0 w-6 h-6 pointer-events-none"
          style={{
            borderTop: `1px solid rgba(${product.accentHue},0.4)`,
            borderLeft: `1px solid rgba(${product.accentHue},0.4)`,
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-6 h-6 pointer-events-none"
          style={{
            borderBottom: `1px solid rgba(${product.accentHue},0.4)`,
            borderRight: `1px solid rgba(${product.accentHue},0.4)`,
          }}
        />
      </div>
    </div>
  )
}

// ─── Achievement badge pop ────────────────────────────────────────────────────

function AchievementBadge({ product, visible }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    if (visible) {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: -20, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)', delay: 0.3 }
      )
    } else {
      gsap.to(ref.current, { opacity: 0, y: -10, scale: 0.9, duration: 0.3 })
    }
  }, [visible])

  return (
    <div
      ref={ref}
      className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5"
      style={{
        opacity: 0,
        background: `${product.badgeColor}18`,
        border: `1px solid ${product.badgeColor}44`,
        backdropFilter: 'blur(10px)',
        whiteSpace: 'nowrap',
      }}
    >
      <svg width="10" height="10" viewBox="0 0 10 10">
        <polygon points="5,0 6.2,3.8 10,3.8 7,6.1 8.1,10 5,7.6 1.9,10 3,6.1 0,3.8 3.8,3.8" fill={product.badgeColor} />
      </svg>
      <span className="text-[9px] tracking-[0.3em] uppercase font-mono" style={{ color: product.badgeColor }}>
        {product.badge} ITEM UNLOCKED
      </span>
    </div>
  )
}

// ─── Product placeholder / asset container ───────────────────────────────────
// This is the swap layer: everything inside scales perfectly when you drop
// a real transparent PNG or a <video> loop in place of the CSS shape.

function ProductAsset({ product, size }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [vidReady, setVidReady]   = useState(false)

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size * 1.1 }}
    >
      {/* ── CSS placeholder (always rendered; hidden once asset loads) ── */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ opacity: imgLoaded || vidReady ? 0 : 1, transition: 'opacity 0.6s' }}
      >
        {/* Outer hex ring */}
        <svg
          className="absolute"
          width={size * 0.96}
          height={size * 0.96}
          viewBox="0 0 200 200"
          style={{ animation: 'ring-spin 20s linear infinite' }}
        >
          <polygon
            points="100,4 190,52 190,148 100,196 10,148 10,52"
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1"
            strokeDasharray="8 4"
          />
        </svg>

        {/* Inner product silhouette block */}
        <div
          className="relative flex items-center justify-center"
          style={{
            width: size * 0.55,
            height: size * 0.7,
            background: 'linear-gradient(160deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 60%, transparent 100%)',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: `0 0 60px rgba(${product.accentHue},0.08), inset 0 1px 0 rgba(255,255,255,0.1)`,
          }}
        >
          {/* Corner ticks */}
          {[
            'top-0 left-0 border-t border-l',
            'top-0 right-0 border-t border-r',
            'bottom-0 left-0 border-b border-l',
            'bottom-0 right-0 border-b border-r',
          ].map((cls, i) => (
            <div
              key={i}
              className={`absolute w-3 h-3 ${cls}`}
              style={{ borderColor: `rgba(${product.accentHue},0.35)` }}
            />
          ))}

          {/* Centre monogram */}
          <div className="text-center">
            <p
              className="text-4xl font-thin tracking-tighter leading-none"
              style={{ color: `rgba(${product.accentHue},0.2)` }}
            >
              {product.id.slice(0, 2).toUpperCase()}
            </p>
            <p className="text-[9px] tracking-[0.4em] uppercase mt-2" style={{ color: `rgba(${product.accentHue},0.18)` }}>
              ASSET PENDING
            </p>
          </div>

          {/* Shimmer sweep */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.04) 50%, transparent 65%)',
            }}
          />
        </div>

        {/* Product name watermark */}
        <p
          className="absolute bottom-3 left-0 right-0 text-center text-[10px] tracking-[0.4em] uppercase"
          style={{ color: `rgba(${product.accentHue},0.25)` }}
        >
          {product.name}
        </p>
      </div>

      {/* ── Real video (highest priority) ─────────────────────────── */}
      {product.videoSrc && (
        <video
          className="absolute inset-0 w-full h-full object-contain"
          src={product.videoSrc}
          muted
          loop
          playsInline
          autoPlay
          style={{ opacity: vidReady ? 1 : 0, transition: 'opacity 0.8s' }}
          onCanPlayThrough={() => setVidReady(true)}
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
      )}

      {/* ── Real PNG (fallback if no video) ───────────────────────── */}
      <img
        src={product.imageSrc}
        alt={product.name}
        className="absolute inset-0 w-full h-full object-contain"
        style={{ opacity: imgLoaded && !vidReady ? 1 : 0, transition: 'opacity 0.8s' }}
        onLoad={() => setImgLoaded(true)}
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />
    </div>
  )
}

// ─── Single product card (focus + hover logic lives here) ─────────────────────

function ProductCard({ product, index, isFocused, cardRef, onAcquire }) {
  const elRef       = useRef(null)       // local DOM ref (cardRef prop is a callback, not a ref obj)
  const innerRef    = useRef(null)
  const floatTween  = useRef(null)
  const hoverCount  = useRef(0)
  const [hovered, setHovered] = useState(false)
  const ASSET_SIZE = 220

  // ── Shared enter/leave helpers ─────────────────────────────────────────────
  // We track two zones: the product card itself, and the spec card.
  // The spec card stays visible as long as the cursor is in either zone.
  const onZoneEnter = () => {
    if (!isFocused) return
    hoverCount.current += 1
    if (hoverCount.current === 1) setHovered(true)
  }

  const onZoneLeave = () => {
    if (!isFocused) return
    hoverCount.current = Math.max(0, hoverCount.current - 1)
    // 300ms delay — enough time to move cursor to spec card and click the button
    setTimeout(() => {
      if (hoverCount.current === 0) {
        setHovered(false)
        gsap.to(innerRef.current, { rotationX: 0, rotationY: 5, duration: 0.6, ease: 'elastic.out(1,0.5)' })
      }
    }, 300)
  }

  // ── Blur / fade background cards ───────────────────────────────────────────
  useEffect(() => {
    const el = elRef.current
    if (!el) return
    if (isFocused) {
      gsap.to(el, { filter: 'blur(0px)', opacity: 1, duration: 0.6, ease: 'power2.out' })
    } else {
      gsap.to(el, { filter: 'blur(20px)', opacity: 0.15, duration: 0.6, ease: 'power2.out' })
    }
  }, [isFocused])

  // Reset hover state when focus is lost
  useEffect(() => {
    if (!isFocused) {
      hoverCount.current = 0
      setHovered(false)
    }
  }, [isFocused])

  // ── Start/stop levitation when focus changes ────────────────────────────────
  useEffect(() => {
    const inner = innerRef.current
    if (!inner) return

    if (isFocused) {
      gsap.set(inner, { y: 0, rotationY: 0, transformPerspective: 900 })
      floatTween.current = gsap.to(inner, {
        y: '+=15',
        rotationY: 10,
        duration: 2.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    } else {
      floatTween.current?.kill()
      gsap.to(inner, { y: 0, rotationY: 0, duration: 0.7, ease: 'power2.inOut' })
    }

    return () => floatTween.current?.kill()
  }, [isFocused])

  // ── Hover tilt (only when focused) ─────────────────────────────────────────
  const handleMouseMove = (e) => {
    if (!isFocused) return
    const rect = elRef.current?.getBoundingClientRect()
    if (!rect) return
    const cx = rect.left + rect.width  / 2
    const cy = rect.top  + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width  / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    gsap.to(innerRef.current, {
      rotationX: -dy * 6,
      rotationY: dx * 6 + 5,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  return (
    <div
      ref={(el) => { elRef.current = el; cardRef(el) }}
      className="relative flex items-center justify-center"
      style={{
        willChange: 'filter, opacity',
        zIndex: isFocused ? 50 : 1,
        padding: `${ASSET_SIZE * 0.25}px ${ASSET_SIZE * 0.2}px`,
        margin:  `-${ASSET_SIZE * 0.25}px -${ASSET_SIZE * 0.2}px`,
      }}
      onMouseEnter={onZoneEnter}
      onMouseLeave={onZoneLeave}
      onMouseMove={handleMouseMove}
    >
      {/* Levitation wrapper */}
      <div
        ref={innerRef}
        className="relative"
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
        {/* Achievement badge */}
        <AchievementBadge product={product} visible={isFocused} />

        <ProductAsset product={product} size={ASSET_SIZE} />

      </div>

      {isFocused && (
        <SpecCard
          product={product}
          visible={hovered}
          index={index}
          total={PRODUCTS.length}
          onEnter={onZoneEnter}
          onLeave={onZoneLeave}
          onAcquire={onAcquire}
        />
      )}

      {/* Label below asset */}
      <div
        className="absolute bottom-0 left-0 right-0 text-center"
        style={{
          opacity: isFocused ? 1 : 0,
          transform: isFocused ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.5s, transform 0.5s',
          pointerEvents: 'none',
        }}
      >
        <p className="text-white text-xs tracking-[0.3em] uppercase font-light">{product.name}</p>
        <p className="text-white/35 text-[10px] tracking-[0.2em] mt-0.5">{product.tagline}</p>
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function PremiumTechShowcase() {
  const navigate    = useNavigate()
  const sectionRef  = useRef(null)
  const stickyRef   = useRef(null)
  const headingRef  = useRef(null)
  const gridRef     = useRef(null)
  const rowRef      = useRef(null)
  const cardRefs    = useRef([])

  const [focusedIndex, setFocusedIndex] = useState(-1)
  const focusedIndexRef = useRef(-1)

  // Center the focused card by translating the row
  useEffect(() => {
    if (!rowRef.current) return
    const CARD_PITCH = 316   // ~220px asset + 96px gap-24
    const mid = (PRODUCTS.length - 1) / 2
    const targetX = focusedIndex < 0 ? 0 : -(focusedIndex - mid) * CARD_PITCH
    gsap.to(rowRef.current, { x: targetX, duration: 0.75, ease: 'power3.out' })
  }, [focusedIndex])

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Heading entrance ───────────────────────────────────────────────────
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // ── Per-product: pin → zoom → blur others ─────────────────────────────
      PRODUCTS.forEach((_, i) => {
        const card = cardRefs.current[i]
        if (!card) return

        // Scroll panel: each product gets 120vh of scroll real-estate
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: `top+=${i * window.innerHeight * 1.2} top`,
          end:   `top+=${(i + 1) * window.innerHeight * 1.2} top`,
          onEnter:      () => { focusedIndexRef.current = i; setFocusedIndex(i) },
          onEnterBack:  () => { focusedIndexRef.current = i; setFocusedIndex(i) },
          onLeave:      () => { if (i === PRODUCTS.length - 1) { focusedIndexRef.current = -1; setFocusedIndex(-1) } },
          onLeaveBack:  () => { if (i === 0) { focusedIndexRef.current = -1; setFocusedIndex(-1) } },
        })

        // Zoom animation for the focused card
        const zoomTl = gsap.timeline({ paused: true })
        zoomTl.fromTo(
          card,
          { scale: 0.85, opacity: 0.6 },
          { scale: 1.18, opacity: 1, duration: 1, ease: 'power3.out' }
        )

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: `top+=${i * window.innerHeight * 1.2 + 60} top`,
          end:   `top+=${i * window.innerHeight * 1.2 + window.innerHeight * 0.8} top`,
          scrub: 1.4,
          animation: zoomTl,
        })
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Total scroll height = heading + N products × 1.2vh each + exit buffer
  const totalScrollHeight = `${PRODUCTS.length * 120 + 60}vh`

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#050505]"
      style={{ height: totalScrollHeight }}
    >
      {/* ── Sticky viewport ─────────────────────────────────────── */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col"
      >
        {/* Ambient background */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 50% at 50% 40%, #0c0c0c 0%, #050505 100%)',
            }}
          />
          {/* Scanline texture */}
          <div
            className="absolute inset-0 opacity-[0.022]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,1) 3px, rgba(255,255,255,1) 4px)',
            }}
          />
          {/* Focused product accent glow */}
          {focusedIndex >= 0 && (
            <div
              className="absolute inset-0 transition-opacity duration-700"
              style={{
                background: `radial-gradient(ellipse 40% 35% at 50% 50%, rgba(${PRODUCTS[focusedIndex].accentHue},0.05) 0%, transparent 70%)`,
              }}
            />
          )}
        </div>

        {/* ── Section heading ───────────────────────────────────── */}
        <div ref={headingRef} className="relative z-10 text-center pt-16 pb-8">
          <span className="text-white/20 text-[10px] tracking-[0.6em] uppercase">System // Inventory</span>
          <h2 className="mt-3 text-white font-thin text-[clamp(1.8rem,4vw,3.8rem)] leading-tight tracking-[0.12em] uppercase">
            Equip Your<br />
            <span className="text-white/35">Arsenal</span>
          </h2>

          {/* Focus indicator */}
          <div className="mt-4 flex items-center justify-center gap-3">
            {PRODUCTS.map((p, i) => (
              <div
                key={p.id}
                className="h-px transition-all duration-500"
                style={{
                  width: focusedIndex === i ? 32 : 12,
                  background: focusedIndex === i ? `rgb(${p.accentHue})` : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>
        </div>

        {/* ── Product grid ──────────────────────────────────────── */}
        <div
          ref={gridRef}
          className="relative z-10 flex-1 flex items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          <div ref={rowRef} className="flex items-center justify-center gap-16 lg:gap-24">
            {PRODUCTS.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                isFocused={focusedIndex === i}
                cardRef={(el) => (cardRefs.current[i] = el)}
                onAcquire={(p) => navigate(`/product/${p.id}`)}
              />
            ))}
          </div>
        </div>

        {/* ── HUD chrome: bottom bar ────────────────────────────── */}
        <div className="relative z-10 px-8 pb-8 flex items-end justify-between">
          {/* Left: active product info */}
          <div className="h-10 flex items-center gap-3">
            {focusedIndex >= 0 ? (
              <>
                <div
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: `rgb(${PRODUCTS[focusedIndex].accentHue})` }}
                />
                <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase font-mono">
                  {PRODUCTS[focusedIndex].name} — ACTIVE
                </span>
              </>
            ) : (
              <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase font-mono">
                SCROLL TO INSPECT
              </span>
            )}
          </div>

          {/* Right: scroll progress */}
          <div className="flex flex-col items-end gap-1">
            <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase font-mono">
              {focusedIndex >= 0 ? `${focusedIndex + 1} / ${PRODUCTS.length}` : '— / —'}
            </span>
            <div className="flex items-center gap-1">
              {PRODUCTS.map((_, i) => (
                <div
                  key={i}
                  className="h-0.5 transition-all duration-400"
                  style={{
                    width: 20,
                    background:
                      i < focusedIndex
                        ? 'rgba(255,255,255,0.6)'
                        : i === focusedIndex
                        ? 'rgba(255,255,255,1)'
                        : 'rgba(255,255,255,0.12)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
