import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Hero3DVisual() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: ny * -14, y: nx * 16 })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-square max-w-[540px] mx-auto flex items-center justify-center select-none"
      style={{ perspective: '1200px' }}
      aria-hidden="true"
    >
      {/* Ambient Cobalt Volumetric Glow */}
      <div className="absolute inset-8 rounded-full bg-[#245BFF]/25 blur-[90px] pointer-events-none" />
      <div className="absolute right-10 bottom-12 w-36 h-36 rounded-full bg-[#C7FF3D]/15 blur-[70px] pointer-events-none" />

      {/* 3D Interactive Stage */}
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Outer Precision Wireframe Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[84%] h-[84%] rounded-full border border-dashed border-[#245BFF]/35"
          style={{ transform: 'translateZ(-40px)' }}
        />

        {/* Tilted Acid-Lime Orbital Ring */}
        <motion.div
          animate={{ rotateZ: [0, 360] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[74%] h-[74%] rounded-full border border-[#C7FF3D]/55 shadow-[0_0_25px_rgba(199,255,61,0.2)]"
          style={{ transform: 'rotateX(66deg) rotateY(-18deg) translateZ(20px)' }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#C7FF3D] shadow-[0_0_16px_#C7FF3D]" />
        </motion.div>

        {/* Central Sculptural Cobalt Monolith */}
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-48 h-64 sm:w-56 sm:h-72 glass-panel border border-[#245BFF]/60 cobalt-glow overflow-hidden flex flex-col justify-between p-5"
          style={{ transform: 'translateZ(35px) rotateY(-12deg) rotateX(6deg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#245BFF]/30 via-transparent to-[#08090D]/90 pointer-events-none" />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#C7FF3D]">SYS // 01</span>
            <span className="w-2 h-2 rounded-full bg-[#C7FF3D] shadow-[0_0_10px_#C7FF3D]" />
          </div>

          {/* Abstract Geometric Core SVG */}
          <svg viewBox="0 0 180 180" className="relative w-full h-36 my-auto">
            <defs>
              <linearGradient id="cobaltFacet" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#245BFF" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0D1E59" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="limeEdge" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C7FF3D" />
                <stop offset="100%" stopColor="#245BFF" />
              </linearGradient>
            </defs>
            {/* Isometric Cube / Prism */}
            <polygon
              points="90,18 152,54 152,126 90,162 28,126 28,54"
              fill="url(#cobaltFacet)"
              stroke="#245BFF"
              strokeWidth="1.5"
            />
            <polyline
              points="28,54 90,90 152,54"
              fill="none"
              stroke="#F5F5F0"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <line
              x1="90"
              y1="90"
              x2="90"
              y2="162"
              stroke="#C7FF3D"
              strokeWidth="1.6"
            />
            <circle cx="90" cy="90" r="14" fill="#08090D" stroke="url(#limeEdge)" strokeWidth="2" />
            <circle cx="90" cy="90" r="4" fill="#C7FF3D" />
          </svg>

          <div className="relative flex items-center justify-between border-t border-white/10 pt-3">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#92949E]">
              DIGITAL CRAFT
            </span>
            <span className="font-mono text-[10px] text-[#F5F5F0]">4K / 60FPS</span>
          </div>
        </motion.div>

        {/* Floating Cobalt Glass Cube (Top Left) */}
        <motion.div
          animate={{ y: [6, -10, 6], rotate: [0, 8, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 left-4 sm:left-8 w-24 h-24 glass-panel border border-[#245BFF]/70 bg-[#245BFF]/20 p-3 flex flex-col justify-between"
          style={{ transform: 'translateZ(75px)' }}
        >
          <div className="w-3 h-3 border-t-2 border-l-2 border-[#C7FF3D]" />
          <div className="font-mono text-[9px] tracking-[0.18em] text-[#F5F5F0]/80">
            IDENTITY
            <div className="h-1 w-10 bg-[#245BFF] mt-1" />
          </div>
        </motion.div>

        {/* Floating Acid-Lime Accent Pill (Bottom Right) */}
        <motion.div
          animate={{ y: [-6, 9, -6] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="absolute bottom-12 right-2 sm:right-6 bg-[#0E111A]/90 backdrop-blur-xl border border-[#C7FF3D]/60 px-4 py-3 shadow-[0_0_30px_rgba(199,255,61,0.18)]"
          style={{ transform: 'translateZ(90px)' }}
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 bg-[#C7FF3D]" />
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#F5F5F0]">
              EXPERIENCE ENGINE
            </span>
          </div>
        </motion.div>

        {/* Floating Cobalt Geometric Sphere Node (Top Right) */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], y: [0, -8, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-16 right-10 sm:right-14 w-12 h-12 rounded-full bg-gradient-to-br from-[#245BFF] to-[#0B1437] border border-white/25 shadow-[0_0_32px_rgba(36,91,255,0.65)]"
          style={{ transform: 'translateZ(65px)' }}
        />
      </motion.div>
    </div>
  )
}
