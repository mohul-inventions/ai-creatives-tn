import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import Hero3DVisual from './Hero3DVisual'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-agency-grid"
    >
      {/* Subtle Electric Cobalt Ambient Radiance */}
      <div
        className="pointer-events-none absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#245BFF]/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-[#245BFF]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 border border-white/10 bg-white/[0.03] px-3.5 py-1.5 mb-8"
            >
              <span className="h-2 w-2 rounded-full bg-[#C7FF3D] shadow-[0_0_8px_#C7FF3D]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#92949E]">
                CREATIVE DIGITAL AGENCY
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.45rem] font-extrabold leading-[0.96] tracking-[-0.03em] text-[#F5F5F0]"
            >
              WE TURN
              <br />
              BRANDS INTO
              <br />
              <span className="text-[#245BFF] drop-shadow-[0_0_32px_rgba(36,91,255,0.45)]">
                EXPERIENCES.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#92949E]"
            >
              We build bold digital identities, stunning websites and creative visuals that help
              ambitious businesses stand out.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-3 border border-white/20 bg-white/[0.03] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#F5F5F0] transition-all duration-300 hover:border-[#245BFF] hover:bg-[#245BFF]/15"
              >
                EXPLORE OUR WORK
                <ArrowDownRight className="w-4 h-4 text-[#245BFF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-3 bg-[#C7FF3D] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#08090D] transition-all duration-300 hover:bg-[#d6ff6b] lime-glow"
              >
                START A PROJECT
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right 3D Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <Hero3DVisual />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
