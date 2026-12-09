import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import logoImg from '../assets/logo.jpg'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#08090D]/85 backdrop-blur-xl border-b border-white/[0.07] py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="AI CREATIVES TN Home"
        >
          <img
            src={logoImg}
            alt="AI CREATIVES TN Logo"
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover border border-[#245BFF]/60 transition-transform duration-300 group-hover:scale-105 group-hover:border-[#C7FF3D]"
          />
          <span className="font-heading text-sm sm:text-base font-bold tracking-[0.14em] text-[#F5F5F0]">
            AI CREATIVES <span className="text-[#245BFF]">TN</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#92949E] hover:text-[#F5F5F0] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#245BFF] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 bg-[#C7FF3D] text-[#08090D] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:bg-[#d6ff6b] hover:shadow-[0_0_24px_rgba(199,255,61,0.4)]"
          >
            LET&apos;S TALK
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center p-2 text-[#F5F5F0] border border-white/10 bg-white/[0.03] hover:border-[#245BFF]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#08090D]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-heading uppercase tracking-[0.14em] text-[#92949E] hover:text-[#F5F5F0] py-1.5 border-b border-white/[0.05]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#C7FF3D] text-[#08090D] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em]"
              >
                LET&apos;S TALK
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
