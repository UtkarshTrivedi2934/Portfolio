'use client'

import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { Mail, Github, Linkedin, Send, Code, ExternalLink } from 'lucide-react'

export default function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailto = `mailto:${portfolioData.personal.email}?subject=Portfolio Contact: ${formState.name}&body=${encodeURIComponent(formState.message + '\n\nFrom: ' + formState.email)}`
    window.location.href = mailto
    setSent(true)
  }

  return (
    <section id="contact" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,245,255,0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label">05 / Contact</span>
          <h2 className="font-display text-4xl lg:text-6xl font-black mt-3 text-white">
            Let's Build <span className="text-shimmer">Something</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-xl mx-auto font-body">
            Open to backend engineering roles, distributed systems contracts, and AI infrastructure collaborations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {[
                { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                { key: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block font-mono text-xs text-white/30 tracking-widest uppercase mb-2">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    value={formState[field.key as keyof typeof formState]}
                    onChange={e => setFormState(s => ({ ...s, [field.key]: e.target.value }))}
                    className="w-full bg-white/3 border border-white/8 text-white/80 font-mono text-sm px-4 py-3 outline-none focus:border-[var(--electric)] focus:shadow-[0_0_12px_rgba(0,245,255,0.1)] transition-all placeholder-white/20"
                  />
                </div>
              ))}

              <div>
                <label className="block font-mono text-xs text-white/30 tracking-widest uppercase mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell me about the opportunity..."
                  value={formState.message}
                  onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                  className="w-full bg-white/3 border border-white/8 text-white/80 font-mono text-sm px-4 py-3 outline-none focus:border-[var(--electric)] focus:shadow-[0_0_12px_rgba(0,245,255,0.1)] transition-all resize-none placeholder-white/20"
                />
              </div>

              <button
                type="submit"
                className="btn-electric py-3 px-8 flex items-center justify-center gap-2 text-sm mt-2"
              >
                <Send size={14} />
                {sent ? 'OPENING MAIL CLIENT...' : 'SEND MESSAGE'}
              </button>
            </form>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-4"
          >
            <div className="glass-card p-6 mb-2">
              <p className="font-mono text-xs text-[var(--electric)] mb-1 tracking-widest">CURRENTLY</p>
              <p className="font-display text-sm font-bold text-white">Software Engineer @ Deloitte India</p>
              <p className="font-mono text-xs text-white/40 mt-1">Pune, India · Building distributed data systems</p>
            </div>

            {[
              {
                icon: Mail,
                label: 'Email',
                value: portfolioData.personal.email,
                href: `mailto:${portfolioData.personal.email}`,
                color: '#00f5ff',
              },
              {
                icon: Github,
                label: 'GitHub',
                value: 'github.com/UtkarshTrivedi2934',
                href: portfolioData.personal.github,
                color: '#ffffff',
              },
              {
                icon: Linkedin,
                label: 'LinkedIn',
                value: 'linkedin.com/in/utkarsh-trivedi-8b1a74220',
                href: portfolioData.personal.linkedin,
                color: '#0080ff',
              },
              {
                icon: Code,
                label: 'LeetCode',
                value: 'leetcode.com/u/user0082NE',
                href: portfolioData.personal.leetcode,
                color: '#f97316',
              },
            ].map(({ icon: Icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-4 flex items-center gap-4 group"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{ border: `1px solid ${color}30`, color }}
                >
                  <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs text-white/30 uppercase tracking-wider">{label}</div>
                  <div className="font-mono text-xs text-white/60 truncate">{value}</div>
                </div>
                <ExternalLink size={12} className="text-white/20 group-hover:text-white/60 transition-colors flex-shrink-0" />
              </a>
            ))}

            {/* Resume download */}
            <a
              href="/resume.pdf"
              download="Utkarsh_Trivedi_Resume.pdf"
              className="btn-electric py-3 px-6 flex items-center justify-center gap-2 text-sm mt-2"
            >
              <ExternalLink size={14} />
              DOWNLOAD RESUME
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
