import { motion } from 'framer-motion'
import { Cpu, Monitor } from 'lucide-react'
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig'
import { fadeUp, staggerContainer } from './motion'
import useMotionSafeMode from './useMotionSafeMode'

const pillars = [
  { label: 'Informática personalizada', icon: Monitor, href: '#informatica' },
  { label: 'Arduino básico', icon: Cpu, href: '#arduino' },
]

export default function Hero() {
  const motionSafeMode = useMotionSafeMode()
  const initial = motionSafeMode ? false : 'hidden'
  const { hero } = siteConfig

  return (
    <section
      id="inicio"
      className="hero-section relative overflow-hidden bg-gradient-to-b from-deep-navy via-dark-blue to-deep-navy pt-32 pb-20 text-center md:pt-40 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="hero-background pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `url(${siteConfig.assets.centralImage})`,
          opacity: 0.18,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep-navy/70 via-deep-navy/55 to-deep-navy"
      />
      <motion.div
        variants={staggerContainer}
        initial={initial}
        animate="visible"
        className="relative mx-auto flex max-w-4xl flex-col items-center px-4 sm:px-6 lg:px-8"
      >
        <motion.p
          variants={fadeUp}
          className="mb-3 font-heading text-sm font-semibold tracking-wide text-cyber-cyan"
        >
          {siteConfig.schoolName}
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="font-heading text-4xl font-bold leading-tight text-ice-white sm:text-5xl lg:text-6xl"
        >
          {hero.headline} <span className="text-cyber-cyan">{hero.highlight}</span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-2xl text-base leading-relaxed text-ice-white/80 sm:text-lg"
        >
          {hero.subheadline}
        </motion.p>
        <motion.div variants={fadeUp} className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-7 py-4 text-base"
          >
            {hero.primaryCta}
          </a>
          <a href="#informatica" className="btn-outline px-7 py-4 text-base">
            {hero.secondaryCta}
          </a>
        </motion.div>
        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap justify-center gap-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <a key={pillar.label} href={pillar.href} className="pillar-chip">
                <Icon className="h-4 w-4 text-cyber-cyan" aria-hidden="true" />
                {pillar.label}
              </a>
            )
          })}
        </motion.div>
      </motion.div>
    </section>
  )
}
