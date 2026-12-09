import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function CallToAction() {
  return (
    <section className="relative py-24 sm:py-32 border-t border-white/[0.06] overflow-hidden">
      {/* Subtle full-width cobalt atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(36,91,255,0.22),transparent_68%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#245BFF]">
            // READY WHEN YOU ARE
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] leading-[0.98] text-[#F5F5F0]">
            YOUR NEXT BIG IDEA STARTS HERE.
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[#92949E] max-w-xl mx-auto">
            Let&apos;s build something extraordinary for your business.
          </p>

          <div className="mt-10">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-[#C7FF3D] text-[#08090D] px-9 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-all duration-300 hover:bg-[#d6ff6b] lime-glow"
            >
              START YOUR PROJECT
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
