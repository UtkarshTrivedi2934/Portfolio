'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { Calendar, MapPin, ChevronRight } from 'lucide-react'

export default function ExperienceSection() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="experience" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[rgba(0,245,255,0.1)] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="section-label">02 / Experience</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mt-3 text-white">
            Where I've <span className="text-electric">Shipped Systems</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline spine */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--electric)] via-[rgba(0,245,255,0.3)] to-transparent hidden md:block" />

          <div className="flex flex-col gap-12">
            {portfolioData.experience.map((exp, i) => (
              <ExperienceCard key={i} exp={exp} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ exp, index, inView }: { exp: any; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.2 }}
      className="relative md:pl-16 group"
    >
      {/* Timeline dot */}
      <div
        className="absolute left-3.5 top-6 w-5 h-5 rounded-full border-2 border-[var(--electric)] bg-[var(--deep-bg)] hidden md:flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_16px_rgba(0,245,255,0.5)]"
        style={{ transform: 'translateX(-50%)' }}
      >
        <div className="w-2 h-2 rounded-full bg-[var(--electric)]" />
      </div>

      <div className="glass-card p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
          <div className="flex items-start gap-4">
            {/* Company initial badge */}
            <div
              className="w-12 h-12 flex items-center justify-center font-display font-bold text-lg flex-shrink-0"
              style={{
                border: `1px solid ${exp.color}30`,
                color: exp.color,
                background: `${exp.color}10`,
              }}
            >
              {exp.logo}
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-1">{exp.role}</h3>
              <div className="flex items-center gap-2">
                <span style={{ color: exp.color }} className="font-mono text-sm font-medium">
                  {exp.company}
                </span>
                <span className="text-white/20">·</span>
                <span className="font-mono text-xs text-white/30 uppercase">{exp.type}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1 lg:text-right lg:items-end flex-shrink-0">
            <div className="flex items-center gap-1.5 text-white/40">
              <Calendar size={11} />
              <span className="font-mono text-xs">{exp.period}</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/30">
              <MapPin size={11} />
              <span className="font-mono text-xs">{exp.location}</span>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <ul className="flex flex-col gap-3 mb-6">
          {exp.highlights.map((h: string, j: number) => (
            <li key={j} className="flex items-start gap-3 group/item">
              <ChevronRight
                size={12}
                className="text-[var(--electric)] flex-shrink-0 mt-1 opacity-60 group-hover/item:opacity-100 transition-opacity"
              />
              <span className="text-white/55 text-sm leading-relaxed">{h}</span>
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {exp.tags.map((tag: string) => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 border border-white/8 text-white/35 hover:border-[rgba(0,245,255,0.3)] hover:text-[var(--electric)] transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
