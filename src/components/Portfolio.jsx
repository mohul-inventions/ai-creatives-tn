import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, X, Layers, Sparkles } from 'lucide-react'
import veloraImage from '../assets/velora-fashion.jpg'

const PROJECTS = [
  {
    id: 'noir-cafe',
    title: 'NOIR CAFÉ',
    subtitle: 'Premium Coffee Brand',
    category: 'BRAND IDENTITY & DIGITAL STOREFRONT',
    conceptLabel: 'CONCEPT PROJECT // DEMO 01',
    summary:
      'A dark-roast specialty coffee house identity pairing monolithic obsidian packaging with an interactive single-origin tasting web experience.',
    palette: ['#0B0B0F', '#D4A373', '#245BFF', '#F5F5F0'],
    deliverables: ['Visual Identity System', 'Packaging Mockup Direction', 'E-Commerce Concept UI'],
    renderMockup: () => (
      <div className="relative w-full h-full bg-[#090A0E] overflow-hidden flex items-center justify-center p-6">
        {/* Studio spotlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(212,163,115,0.18),transparent_60%)]" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#245BFF]/20 blur-[60px]" />

        {/* Architectural Coffee Tin + Espresso Tasting Card Mockup */}
        <div className="relative z-10 flex items-center gap-5 w-full max-w-md justify-center">
          {/* Matte Black Coffee Tin */}
          <div className="relative w-32 h-44 bg-gradient-to-b from-[#1A1B22] to-[#0B0C10] border border-white/15 shadow-2xl flex flex-col justify-between p-4">
            <div className="h-1.5 w-full bg-[#D4A373]/80" />
            <div className="text-center">
              <div className="mx-auto w-7 h-7 rounded-full border border-[#D4A373]/70 flex items-center justify-center mb-2">
                <div className="w-2 h-2 rounded-full bg-[#D4A373]" />
              </div>
              <p className="font-display text-xs tracking-[0.24em] text-[#F5F5F0]">NOIR</p>
              <p className="font-mono text-[8px] tracking-[0.28em] text-[#D4A373] mt-0.5">
                RESERVE
              </p>
            </div>
            <div className="flex justify-between items-center border-t border-white/10 pt-2 font-mono text-[7px] text-[#92949E]">
              <span>ETHIOPIA</span>
              <span>250G</span>
            </div>
          </div>

          {/* Digital Storefront UI Card */}
          <div className="w-44 bg-[#11131B]/90 backdrop-blur-md border border-white/10 p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[8px] tracking-[0.2em] text-[#D4A373]">
                SINGLE ORIGIN
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7FF3D]" />
            </div>
            <p className="font-heading text-sm font-bold text-[#F5F5F0] leading-tight">
              Obsidian Roast No. 04
            </p>
            <p className="text-[10px] text-[#92949E] mt-1.5">
              Dark cacao, bergamot &amp; smoked cedar notes.
            </p>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#F5F5F0]">92 PTS</span>
              <span className="bg-[#D4A373] text-[#08090D] font-mono text-[8px] font-bold px-2 py-1 uppercase tracking-wider">
                EXPLORE
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'velora',
    title: 'VELORA',
    subtitle: 'Fashion & Boutique Brand',
    category: 'EDITORIAL CAMPAIGN & LOOKBOOK',
    conceptLabel: 'CONCEPT PROJECT // DEMO 02',
    summary:
      'An architectural luxury fashion house concept blending stark chiaroscuro editorial photography with a fluid, minimalist digital lookbook.',
    palette: ['#08090D', '#E6E4DD', '#245BFF', '#92949E'],
    deliverables: ['Editorial Art Direction', 'Digital Lookbook UI', 'Social Campaign Suite'],
    renderMockup: () => (
      <div className="relative w-full h-full bg-[#08090D] overflow-hidden">
        <img
          src={veloraImage}
          alt="VELORA Fashion & Boutique Brand concept editorial lookbook"
          className="w-full h-full object-cover object-center opacity-90 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/20 to-transparent" />
        {/* Floating Lookbook UI Overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between border-t border-white/15 pt-3">
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#C7FF3D]">
              AUTUMN / WINTER
            </span>
            <p className="font-display text-lg tracking-[0.22em] text-[#F5F5F0]">VELORA</p>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#F5F5F0]/80 border border-white/20 px-2.5 py-1 bg-[#08090D]/70 backdrop-blur-md">
            LOOKBOOK 01
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'crumb-and-co',
    title: 'CRUMB & CO.',
    subtitle: 'Artisan Bakery',
    category: 'PACKAGING & WEB EXPERIENCE',
    conceptLabel: 'CONCEPT PROJECT // DEMO 03',
    summary:
      'A modern craft sourdough & patisserie brand concept balancing tactile warm-grain packaging with crisp editorial typography.',
    palette: ['#101218', '#E5A95E', '#C7FF3D', '#F5F5F0'],
    deliverables: ['Brand Mark & Packaging', 'Daily Bake Menu Web App', 'Launch Poster Series'],
    renderMockup: () => (
      <div className="relative w-full h-full bg-[#0C0E14] overflow-hidden flex items-center justify-center p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_70%,rgba(229,169,94,0.16),transparent_60%)]" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#245BFF]/15 blur-[70px]" />

        {/* Artisan Bakery Packaging & Menu Mockup */}
        <div className="relative z-10 w-full max-w-md grid grid-cols-12 gap-3 items-center">
          {/* Packaging Box Mockup */}
          <div className="col-span-6 bg-[#17181F] border border-[#E5A95E]/35 p-4 shadow-2xl">
            <div className="border border-[#E5A95E]/30 p-3 text-center">
              <span className="font-mono text-[8px] tracking-[0.26em] text-[#E5A95E] uppercase">
                EST. CONCEPT
              </span>
              <p className="font-display text-sm font-extrabold tracking-tight text-[#F5F5F0] mt-2">
                CRUMB &amp; CO.
              </p>
              <div className="my-3 h-[1px] w-10 mx-auto bg-[#E5A95E]/50" />
              <p className="font-mono text-[8px] tracking-[0.16em] text-[#92949E]">
                WILD SOURDOUGH
              </p>
            </div>
          </div>

          {/* Daily Bake UI Widget */}
          <div className="col-span-6 bg-[#11131B]/95 border border-white/10 p-4 space-y-2.5 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] tracking-[0.18em] text-[#C7FF3D]">
                FRESH BATCH
              </span>
              <span className="font-mono text-[8px] text-[#92949E]">07:00 AM</span>
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div className="flex justify-between text-[#F5F5F0] border-b border-white/5 pb-1">
                <span>Country Loaf</span>
                <span className="text-[#E5A95E]">01</span>
              </div>
              <div className="flex justify-between text-[#F5F5F0] border-b border-white/5 pb-1">
                <span>Cardamom Bun</span>
                <span className="text-[#E5A95E]">02</span>
              </div>
              <div className="flex justify-between text-[#92949E]">
                <span>Rye Miche</span>
                <span>03</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
]

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="work" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#245BFF]">
              // PORTFOLIO SHOWCASE
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.02em] text-[#F5F5F0]">
              SELECTED CREATIONS.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2.5 border border-[#C7FF3D]/30 bg-[#C7FF3D]/5 px-4 py-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C7FF3D]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F0]">
              Fictional Concept Projects — Not Real Client Work
            </span>
          </div>
        </div>

        {/* 3 Concept Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer glass-panel glass-panel-hover flex flex-col overflow-hidden"
            >
              {/* Mockup Frame */}
              <div className="relative h-64 sm:h-72 border-b border-white/[0.08] overflow-hidden">
                {project.renderMockup()}
                <div className="absolute top-3 left-3 z-20 bg-[#08090D]/85 backdrop-blur-md border border-white/15 px-2.5 py-1">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#C7FF3D]">
                    {project.conceptLabel}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#245BFF]">
                    {project.category}
                  </span>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-extrabold text-[#F5F5F0] group-hover:text-[#245BFF] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-[#92949E] group-hover:text-[#C7FF3D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>
                  <p className="text-xs font-heading uppercase tracking-[0.14em] text-[#92949E] mt-1">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-sm text-[#92949E] leading-relaxed">{project.summary}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {project.palette.map((hex) => (
                      <span
                        key={hex}
                        className="w-4 h-4 rounded-full border border-white/20"
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F5F0]/80 group-hover:text-[#C7FF3D] transition-colors">
                    VIEW CONCEPT →
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Concept Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#08090D]/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} Concept Case Study`}
              className="relative w-full max-w-2xl glass-panel border border-[#245BFF]/50 overflow-hidden shadow-[0_30px_90px_rgba(36,91,255,0.28)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-30 p-2 bg-[#08090D]/80 border border-white/15 text-[#F5F5F0] hover:border-[#C7FF3D] hover:text-[#C7FF3D] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="h-64 sm:h-72 border-b border-white/10">
                {selectedProject.renderMockup()}
              </div>

              <div className="p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] bg-[#C7FF3D]/10 border border-[#C7FF3D]/40 text-[#C7FF3D] px-2.5 py-1">
                    {selectedProject.conceptLabel}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#92949E]">
                    FICTIONAL CASE STUDY
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-extrabold text-[#F5F5F0]">
                  {selectedProject.title} —{' '}
                  <span className="text-[#245BFF]">{selectedProject.subtitle}</span>
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#92949E] leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F5F0] mb-3">
                      <Layers className="w-3.5 h-3.5 text-[#245BFF]" />
                      CONCEPT DELIVERABLES
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#92949E]">
                      {selectedProject.deliverables.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F5F0] mb-3">
                      COLOR DIRECTION
                    </p>
                    <div className="flex items-center gap-2.5">
                      {selectedProject.palette.map((hex) => (
                        <div key={hex} className="flex flex-col items-center gap-1">
                          <span
                            className="w-7 h-7 border border-white/20"
                            style={{ backgroundColor: hex }}
                          />
                          <span className="font-mono text-[9px] text-[#92949E]">{hex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
