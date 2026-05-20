import Navigation from '@/components/sections/Navigation'
import HeroSection from '@/components/sections/Hero'
import AboutSection from '@/components/sections/About'
import ExperienceSection from '@/components/sections/Experience'
import ProjectsSection from '@/components/sections/Projects'
import SkillsSection from '@/components/sections/Skills'
import ContactSection from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'
import CustomCursor from '@/components/shared/CustomCursor'
import ParticleField from '@/components/shared/ParticleField'

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      {/* Global effects */}
      <div className="scan-effect" />
      <ParticleField />
      <CustomCursor />

      {/* Navigation */}
      <Navigation />

      {/* Page sections */}
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
