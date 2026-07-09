import { Link } from 'react-router-dom'
import { useEffect } from 'react'

export default function NotFoundPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-8 text-center">
      <p className="text-white/15 text-[10px] tracking-[0.6em] uppercase mb-6">Error // 404</p>
      <h1 className="text-white font-thin text-[clamp(4rem,12vw,10rem)] leading-none tracking-[0.05em]">
        404
      </h1>
      <p className="mt-6 text-white/30 text-sm tracking-[0.2em] uppercase">Page not found</p>
      <p className="mt-3 text-white/20 text-sm max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-10 px-10 py-4 border border-white/15 hover:border-white/40 text-white/40 hover:text-white/80 text-xs tracking-[0.35em] uppercase transition-all duration-300"
      >
        Return Home
      </Link>
    </div>
  )
}
