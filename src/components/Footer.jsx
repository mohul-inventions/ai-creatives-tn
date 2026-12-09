import { Instagram, ArrowUpRight } from 'lucide-react'
import logoImg from '../assets/logo.jpg'

const INSTAGRAM_URL = 'https://www.instagram.com/aicreatives.tn/'

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'About', href: '#about' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#08090D] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <img
            src={logoImg}
            alt="AI CREATIVES TN Logo"
            className="h-11 w-11 rounded-full object-cover border border-white/15"
          />
          <div>
            <div className="font-heading text-base font-bold tracking-[0.14em] text-[#F5F5F0]">
              AI CREATIVES <span className="text-[#245BFF]">TN</span>
            </div>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-[#92949E]">
              CREATIVITY MEETS TECHNOLOGY.
            </p>
          </div>
        </div>

        <nav
          className="flex flex-wrap items-center gap-6 sm:gap-8"
          aria-label="Footer navigation"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#92949E] hover:text-[#F5F5F0] transition-colors"
            >
              {link.label}
            </a>
          ))}

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#C7FF3D] hover:text-[#d6ff6b] transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            Instagram: @aicreatives.tn
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>
      </div>
    </footer>
  )
}
