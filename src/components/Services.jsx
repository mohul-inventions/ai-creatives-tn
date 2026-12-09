import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Megaphone, Fingerprint, Sparkles, ArrowUpRight } from 'lucide-react'

const SERVICES = [
  {
    num: '01',
    title: 'WEBSITE DEVELOPMENT',
    description: 'Modern, responsive and conversion-focused websites.',
    deliverables: ['Custom React & Web Experiences', 'Mobile-First Architecture', 'Speed & SEO Optimization'],
    icon: Code2,
  },
  {
    num: '02',
    title: 'SOCIAL MEDIA DESIGN',
    description: 'Eye-catching posters, advertisements and promotional creatives.',
    deliverables: ['Campaign Key Visuals', 'High-Converting Ad Creatives', 'Editorial Feed Systems'],
    icon: Megaphone,
  },
  {
    num: '03',
    title: 'BRAND IDENTITY',
    description: 'Professional logos, visual identities and brand guidelines.',
    deliverables: ['Logo & Monogram Systems', 'Typography & Color Direction', 'Comprehensive Brand Books'],
    icon: Fingerprint,
  },
  {
    num: '04',
    title: 'DIGITAL EXPERIENCES',
    description: 'Landing pages, product showcases and digital campaigns.',
    deliverables: ['Interactive Product Launches', 'High-Impact Landing Pages', 'Motion & Micro-Interactions'],
    icon: Sparkles,
  },
]

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="services" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#245BFF]">
              // WHAT WE DO
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.02em] text-[#F5F5F0] max-w-2xl">
              CREATIVITY THAT MOVES BUSINESS.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#92949E] max-w-sm">
            Four focused disciplines engineered to elevate your brand presence and turn attention
            into measurable growth.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon
            const isActive = activeIndex === idx
            return (
              <motion.div
                key={service.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group relative cursor-pointer p-8 sm:p-10 glass-panel glass-panel-hover overflow-hidden ${
                  isActive ? 'border-[#245BFF]/60 shadow-[0_20px_60px_-20px_rgba(36,91,255,0.35)]' : ''
                }`}
              >
                {/* Subtle Cobalt Lighting Accent */}
                <div
                  className={`pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#245BFF]/20 blur-[70px] transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-80'
                  }`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#245BFF]">
                    {service.num} —
                  </span>
                  <div
                    className={`p-3 border transition-colors duration-300 ${
                      isActive
                        ? 'border-[#245BFF] bg-[#245BFF]/15 text-[#C7FF3D]'
                        : 'border-white/10 bg-white/[0.02] text-[#92949E] group-hover:border-[#245BFF]/50 group-hover:text-[#F5F5F0]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="relative mt-8 font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F0]">
                  {service.title}
                </h3>

                <p className="relative mt-3 text-sm sm:text-base text-[#92949E] leading-relaxed">
                  {service.description}
                </p>

                {/* Interactive Deliverables List */}
                <ul className="relative mt-7 pt-6 border-t border-white/[0.07] space-y-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between text-xs font-mono text-[#92949E] group-hover:text-[#F5F5F0]/80 transition-colors"
                    >
                      <span>+ {item}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#245BFF] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
