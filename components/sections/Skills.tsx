'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'

const skillGroups = [
  { label: 'Languages', key: 'languages', color: '#00f5ff' },
  { label: 'Backend & APIs', key: 'backend', color: '#0080ff' },
  { label: 'Data Engineering', key: 'data', color: '#7c3aed' },
  { label: 'ML / AI', key: 'ml', color: '#39ff14' },
  { label: 'Databases', key: 'databases', color: '#f97316' },
  { label: 'Cloud & DevOps', key: 'cloud', color: '#ec4899' },
  { label: 'Architecture', key: 'architecture', color: '#facc15' },
]

export default function SkillsSection() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="skills" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,128,255,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="section-label">04 / Skills</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mt-3 text-white">
            My <span className="text-electric">Technical Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, gi) => {
            const skills = portfolioData.skills[group.key as keyof typeof portfolioData.skills] as string[]
            return (
              <motion.div
                key={group.key}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: gi * 0.1, duration: 0.6 }}
                className="glass-card p-5 group"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1.5 h-4" style={{ background: group.color }} />
                  <span className="font-mono text-xs tracking-widest uppercase" style={{ color: group.color }}>
                    {group.label}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, si) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: gi * 0.1 + si * 0.05 + 0.2 }}
                      className="font-mono text-xs px-2.5 py-1.5 border border-white/8 text-white/50 hover:text-white/90 transition-all duration-300 cursor-default"
                      style={{
                        '--hover-border': group.color,
                      } as any}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget
                        el.style.borderColor = `${group.color}60`
                        el.style.color = group.color
                        el.style.background = `${group.color}10`
                        el.style.boxShadow = `0 0 10px ${group.color}20`
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget
                        el.style.borderColor = 'rgba(255,255,255,0.08)'
                        el.style.color = 'rgba(255,255,255,0.5)'
                        el.style.background = 'transparent'
                        el.style.boxShadow = 'none'
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
        >
          {[
            { value: '2025', label: 'CS Graduate, KIIT', color: '#00f5ff' },
            { value: '20%', label: 'Pipeline Latency Cut', color: '#39ff14' },
            { value: '32%', label: 'Forecast Accuracy Gain', color: '#a855f7' },
            { value: '7+', label: 'Microservices Orchestrated', color: '#f97316' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-5 text-center">
              <div className="font-display text-3xl font-black mb-1" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="font-mono text-xs text-white/30 leading-tight">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
