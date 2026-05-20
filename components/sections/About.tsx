'use client'

import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { CheckCircle, GraduationCap, MapPin, Briefcase } from 'lucide-react'

export default function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" ref={ref} className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section header */}
          <div className="mb-16">
            <span className="section-label">01 / About</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold mt-3 text-white">
              The Engineer <span className="text-electric">Behind the Systems</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Bio */}
            <div>
              {portfolioData.about.bio.split('\n\n').map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.15 }}
                  className="text-white/60 leading-relaxed mb-5 text-base"
                >
                  {paragraph}
                </motion.p>
              ))}

              {/* Quick facts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="flex flex-col gap-3 mt-8"
              >
                {[
                  { icon: Briefcase, text: 'Software Engineer – Analyst @ Deloitte India' },
                  { icon: MapPin, text: 'Pune, India' },
                  { icon: GraduationCap, text: 'B.Tech CSE, KIIT — 8.79 GPA' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <Icon size={14} className="text-[var(--electric)] flex-shrink-0" />
                    <span className="font-mono text-sm text-white/50">{text}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Highlights */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="glass-card p-6 mb-6"
              >
                <h3 className="font-mono text-xs tracking-widest text-[var(--electric)] mb-6 uppercase">
                  Key Impact Metrics
                </h3>
                <div className="flex flex-col gap-4">
                  {portfolioData.about.highlights.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex items-start gap-3 group"
                    >
                      <CheckCircle
                        size={14}
                        className="text-[var(--electric)] flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
                      />
                      <span className="text-white/60 text-sm leading-relaxed font-body">{h}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Education card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.7 }}
                className="glass-card p-6"
              >
                <h3 className="font-mono text-xs tracking-widest text-[var(--electric)] mb-4 uppercase">
                  Education
                </h3>
                <div>
                  <p className="font-display text-sm font-bold text-white mb-1">
                    {portfolioData.education.school}
                  </p>
                  <p className="font-body text-sm text-white/50 mb-2">
                    {portfolioData.education.degree}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-white/30">
                      {portfolioData.education.period}
                    </span>
                    <span className="font-mono text-xs text-[var(--electric)] bg-[var(--electric-dim)] px-2 py-1">
                      GPA: {portfolioData.education.gpa}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
