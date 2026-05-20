'use client'

import { portfolioData } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono text-xs text-white/20">
          © {new Date().getFullYear()} Utkarsh Trivedi · Built with Next.js & Framer Motion
        </div>
        <div className="font-mono text-xs text-white/15">
          <span className="text-[var(--electric)] opacity-60">▸</span> Pune, India
        </div>
      </div>
    </footer>
  )
}
