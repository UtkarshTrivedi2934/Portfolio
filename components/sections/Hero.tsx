'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, ExternalLink, Code2, Cpu, Database, Zap } from 'lucide-react'
import { portfolioData } from '@/lib/data'
import Image from 'next/image'

const roles = portfolioData.personal.roles

const floatingBadges = [
  { icon: Code2, label: 'Apache Spark', x: '-left-4 top-16', delay: 0 },
  { icon: Cpu, label: 'ML Systems', x: '-right-4 top-24', delay: 0.2 },
  { icon: Database, label: 'Distributed DB', x: '-left-2 bottom-20', delay: 0.4 },
  { icon: Zap, label: 'Real-time APIs', x: '-right-2 bottom-16', delay: 0.6 },
]

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && charIndex <= currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex))
        setCharIndex(c => c + 1)
      }, 80)
    } else if (!isDeleting && charIndex > currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, charIndex))
        setCharIndex(c => c - 1)
      }, 40)
    } else {
      setIsDeleting(false)
      setRoleIndex(i => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(0,245,255,0.04) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px]"
          style={{
            background: 'radial-gradient(ellipse at top right, rgba(124,58,237,0.06) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse shadow-[0_0_8px_#39ff14]" />
            <span className="font-mono text-xs text-[var(--neon-green)] tracking-widest uppercase">
              Available for opportunities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-black mb-4 leading-none tracking-tight"
          >
            <span className="block text-white">UTKARSH</span>
            <span className="block text-shimmer">TRIVEDI</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="h-10 mb-6 flex items-center"
          >
            <span className="font-mono text-lg text-[var(--electric)] tracking-wide">
              {displayText}
              <span className="typing-cursor" />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-white/50 text-base leading-relaxed max-w-lg mb-10 font-body"
          >
            {portfolioData.personal.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="btn-electric px-8 py-3 text-sm font-mono inline-flex items-center gap-2"
            >
              VIEW WORK
              <ExternalLink size={14} />
            </a>
            <a
              href="#contact"
              className="font-mono text-sm text-white/50 hover:text-white transition-colors flex items-center gap-2 group"
            >
              GET IN TOUCH
              <span className="w-8 h-px bg-white/30 group-hover:bg-white transition-all group-hover:w-12" />
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex items-center gap-5 mt-10"
          >
            {[
              { icon: Github, href: portfolioData.personal.github, label: 'GitHub' },
              { icon: Linkedin, href: portfolioData.personal.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${portfolioData.personal.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/40 hover:text-[var(--electric)] hover:border-[var(--electric)] transition-all duration-300 hover:shadow-[0_0_12px_rgba(0,245,255,0.3)]"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-80 h-80 lg:w-96 lg:h-96">
            {/* Floating badges */}
            {floatingBadges.map(({ icon: Icon, label, x, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + delay, type: 'spring' }}
                className={`absolute ${x} glass-card px-3 py-2 flex items-center gap-2 z-20 badge-glow`}
                style={{ border: '1px solid rgba(0,245,255,0.2)' }}
              >
                <Icon size={12} className="text-[var(--electric)]" />
                <span className="font-mono text-xs text-white/70">{label}</span>
              </motion.div>
            ))}

            {/* Rotating rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-[rgba(0,245,255,0.15)]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 rounded-full border border-dashed border-[rgba(124,58,237,0.12)]"
            />

            {/* Corner accents */}
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[var(--electric)]" />
            <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-[var(--electric)]" />
            <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-[var(--electric)]" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[var(--electric)]" />

            {/* Photo */}
            <div className="absolute inset-4 overflow-hidden" style={{ clipPath: 'polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px)' }}>
              <img
                src="/profile.jpg"
                alt="Utkarsh Trivedi"
                className="w-full h-full object-cover object-top"
                style={{ filter: 'contrast(1.05) saturate(0.9)' }}
              />
              {/* Scanline overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
                }}
              />
              {/* Cyan tint overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,245,255,0.08)] to-transparent pointer-events-none" />
            </div>

            {/* Glow behind */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(ellipse, rgba(0,245,255,0.12) 0%, transparent 70%)',
                filter: 'blur(20px)',
                zIndex: -1,
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-white/30 tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={14} className="text-[var(--electric)] opacity-50" />
        </motion.div>
      </motion.div>
    </section>
  )
}
