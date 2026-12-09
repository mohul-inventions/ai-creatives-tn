import { motion } from 'framer-motion'
import { Instagram, ArrowUpRight } from 'lucide-react'

const INSTAGRAM_URL = 'https://www.instagram.com/aicreatives.tn/'

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 sm:py-36 border-t border-white/[0.06] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-[#245BFF]/18 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="glass-panel border border-white/10 p-10 sm:p-16 cobalt-glow"
        >
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#245BFF]">
            // CONNECT
          </span>

          <h2 className="mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.02em] leading-[1.02] text-[#F5F5F0]">
            LET&apos;S CREATE SOMETHING ICONIC.
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#92949E]">
            Have a creative idea? Let&apos;s turn it into reality.
          </p>

          <div className="mt-8 inline-flex items-center gap-2.5 border border-white/10 bg-white/[0.03] px-4 py-2">
            <Instagram className="w-4 h-4 text-[#245BFF]" />
            <span className="font-mono text-xs sm:text-sm tracking-[0.08em] text-[#F5F5F0]">
              Instagram: @aicreatives.tn
            </span>
          </div>

          <div className="mt-9">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-[#C7FF3D] text-[#08090D] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-all duration-300 hover:bg-[#d6ff6b] lime-glow"
            >
              <Instagram className="w-4 h-4" />
              CONNECT ON INSTAGRAM
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
