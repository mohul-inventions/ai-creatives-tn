import { motion } from 'framer-motion'

const STEPS = [
  {
    num: '01',
    title: 'DISCOVER',
    description: 'Understand the business and its goals.',
  },
  {
    num: '02',
    title: 'DESIGN',
    description: 'Create a unique visual direction.',
  },
  {
    num: '03',
    title: 'DEVELOP',
    description: 'Build and refine the digital experience.',
  },
  {
    num: '04',
    title: 'DELIVER',
    description: 'Launch the finished project.',
  },
]

export default function Process() {
  return (
    <section className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#245BFF]">
            // OUR PROCESS
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.02em] text-[#F5F5F0]">
            FROM CONCEPT TO LAUNCH.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="group relative glass-panel p-7 border-t-2 border-t-[#245BFF]/50 hover:border-t-[#C7FF3D] transition-colors"
            >
              <span className="font-mono text-xs tracking-[0.22em] text-[#245BFF] group-hover:text-[#C7FF3D] transition-colors">
                {step.num} —
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold tracking-wide text-[#F5F5F0]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-[#92949E] leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
