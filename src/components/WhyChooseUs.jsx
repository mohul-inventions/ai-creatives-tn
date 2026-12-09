import { motion } from 'framer-motion'
import { Gem, Cpu, Smartphone, BadgeCheck } from 'lucide-react'

const BENEFITS = [
  {
    title: 'Premium Designs',
    description:
      'Editorial-grade visual craft tailored to make ambitious brands look unmistakable from day one.',
    icon: Gem,
  },
  {
    title: 'Modern Technology',
    description:
      'Built on fast, future-ready web stacks with fluid motion, crisp rendering, and clean code.',
    icon: Cpu,
  },
  {
    title: 'Mobile-First Websites',
    description:
      'Engineered to feel effortless and razor-sharp across every phone, tablet, and widescreen display.',
    icon: Smartphone,
  },
  {
    title: 'Affordable Creative Solutions',
    description:
      'Studio-caliber creative direction structured transparently for growing businesses and founders.',
    icon: BadgeCheck,
  },
]

export default function WhyChooseUs() {
  return (
    <section id="about" className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#08090D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#245BFF]">
              // WHY CHOOSE US
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.02em] leading-[1.02] text-[#F5F5F0]">
              SMALL BUSINESS.
              <br />
              BIG VISUAL <span className="text-[#C7FF3D]">ENERGY.</span>
            </h2>
            <p className="mt-6 text-sm sm:text-base text-[#92949E] leading-relaxed max-w-md">
              You don&apos;t need an enterprise budget to command an unforgettable digital
              presence. We combine strategic clarity with high-fashion visual execution.
            </p>
          </div>

          {/* Right 4 Benefits Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {BENEFITS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group glass-panel glass-panel-hover p-7"
                >
                  <div className="w-11 h-11 flex items-center justify-center border border-[#245BFF]/40 bg-[#245BFF]/10 text-[#245BFF] group-hover:border-[#C7FF3D] group-hover:text-[#C7FF3D] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-bold text-[#F5F5F0]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#92949E] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
