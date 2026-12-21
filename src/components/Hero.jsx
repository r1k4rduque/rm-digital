import { motion } from 'framer-motion'
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig'
import { fadeUp, staggerContainer } from './motion'
import useMotionSafeMode from './useMotionSafeMode'

export default function Hero() {
  const motionSafeMode = useMotionSafeMode()
  const initial = motionSafeMode ? false : 'hidden'
  return (
    <section
      id="topo"
      className="hero-section relative overflow-hidden bg-gradient-to-b from-deep-navy via-dark-blue to-deep-navy pt-28 pb-16 md:pt-32 md:pb-20 lg:flex lg:min-h-[640px] lg:items-center"
    >
      <div
        aria-hidden="true"
        className="hero-background pointer-events-none absolute inset-0"
        style={{ backgroundImage: `url(${siteConfig.assets.heroArt})` }}
      />
      <motion.img
        src={siteConfig.assets.centralImage}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.96, y: '-50%' }}
        animate={{ opacity: 0.13, scale: 1, y: '-50%' }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="pointer-events-none absolute top-1/2 right-[-60%] w-[150vw] max-w-none select-none sm:right-[-35%] sm:w-[100vw] lg:right-[-14%] lg:w-[min(980px,76vw)]"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 82% at center, black 52%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 82% 82% at center, black 52%, transparent 100%)',
        }}
        width="1081"
        height="1081"
        loading="eager"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deep-navy via-deep-navy/85 to-deep-navy/20"
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial={initial}
          animate="visible"
          className="max-w-2xl"
        >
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
      </div>
    </section>
  )
}
