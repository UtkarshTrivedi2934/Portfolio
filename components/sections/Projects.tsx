'use client'

import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion, AnimatePresence } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { ExternalLink, Github, TrendingUp, Layers, Zap } from 'lucide-react'

const categories = ['All', 'Backend', 'ML Engineering', 'Data Engineering']

export default function ProjectsSection() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })
  const [active, setActive] = useState('All')

  const filtered = portfolioData.projects.filter(
    p => active === 'All' || p.category === active
  )

  return (
    <section id="projects" ref={ref} className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <span className="section-label">03 / Projects</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mt-3 text-white">
            Systems I've <span className="text-electric">Engineered</span>
          </h2>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-mono text-xs px-4 py-2 border transition-all duration-300 ${
                active === cat
                  ? 'border-[var(--electric)] text-[var(--electric)] bg-[var(--electric-dim)]'
                  : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="wait">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} inView={inView} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, inView }: { project: any; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      layout
      className="glass-card p-6 lg:p-7 group flex flex-col h-full relative overflow-hidden"
    >
      {/* Background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
      />

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at top right, ${project.accentColor}, transparent)`,
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="font-mono text-xs px-2 py-0.5 border"
                style={{ borderColor: `${project.accentColor}40`, color: project.accentColor, background: `${project.accentColor}10` }}
              >
                {project.category}
              </span>
              {project.featured && (
                <span className="font-mono text-xs text-[var(--neon-green)] flex items-center gap-1">
                  <Zap size={10} />
                  FEATURED
                </span>
              )}
            </div>
            <h3 className="font-display text-base font-bold text-white leading-tight mb-1">
              {project.title}
            </h3>
            <p className="font-mono text-xs text-white/40">{project.subtitle}</p>
          </div>

          <div className="flex gap-2 flex-shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/40 transition-all"
            >
              <Github size={13} />
            </a>
          </div>
        </div>

        {/* Description */}
        <p className="text-white/50 text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Impact */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={12} style={{ color: project.accentColor }} />
            <span className="font-mono text-xs uppercase tracking-wider text-white/30">Impact</span>
          </div>
          <ul className="flex flex-col gap-2">
            {project.impact.slice(0, 3).map((imp: string, i: number) => (
              <li key={i} className="flex items-start gap-2">
                <span style={{ color: project.accentColor }} className="text-xs mt-0.5 flex-shrink-0">▸</span>
                <span className="text-white/45 text-xs leading-relaxed">{imp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tech.map((t: string) => (
            <span
              key={t}
              className="font-mono text-xs px-2 py-0.5 bg-white/4 border border-white/6 text-white/30 hover:text-white/60 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
