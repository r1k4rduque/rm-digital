import { motion } from 'framer-motion'
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig'
import { fadeUp, scaleIn, staggerContainer } from './motion'
import useMotionSafeMode from './useMotionSafeMode'

export default function Hero() {
  const motionSafeMode = useMotionSafeMode()
  const initial = motionSafeMode ? false : 'hidden'
  return (
    <section
      id="topo"
      className="hero-section relative overflow-hidden bg-gradient-to-b from-deep-navy via-dark-blue to-deep-navy pt-28 pb-12 md:pt-32 md:pb-16"
    >
      <div
        aria-hidden="true"
        className="hero-background pointer-events-none absolute inset-0"
        style={{ backgroundImage: `url(${siteConfig.assets.heroArt})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deep-navy via-deep-navy/90 to-deep-navy/70"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <motion.div variants={staggerContainer} initial={initial} animate="visible">
          <motion.p
            variants={fadeUp}
            className="mb-3 font-heading text-sm font-semibold tracking-wide text-cyber-cyan"
          >
            {siteConfig.schoolName}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-heading text-3xl font-bold leading-tight text-ice-white sm:text-4xl lg:text-5xl"
          >
            Aulas personalizadas para você aprender no seu ritmo.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-ice-white/75 sm:text-lg"
          >
            Na RM Digital, cada aluno tem aulas de informática feitas para a sua necessidade, do básico ao avançado. Você também pode aprender Arduino na prática, com montagem e programação passo a passo.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-5 py-3 text-sm"
            >
              Falar no WhatsApp
            </a>
            <a href="#cursos" className="btn-outline px-5 py-3 text-sm">
              Ver os cursos
            </a>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-visual relative mx-auto w-full max-w-md lg:max-w-none"
          variants={scaleIn}
          initial={initial}
          animate="visible"
        >
          <img
            src={siteConfig.assets.centralImage}
            alt="Ilustração digital da RM Digital"
            className="hero-central-image w-full opacity-80"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 88% 88% at center, black 58%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 88% 88% at center, black 58%, transparent 100%)',
            }}
            width="1081"
            height="1081"
            loading="eager"
            fetchPriority="high"
          />
        </motion.div>
      </div>
    </section>
  )
}
