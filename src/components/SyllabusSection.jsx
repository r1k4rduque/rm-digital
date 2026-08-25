import { motion } from 'framer-motion'
import { CheckCircle2, Clock3, MessageCircle } from 'lucide-react'
import SectionWrapper from './SectionWrapper'
import TechBadge from './TechBadge'
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig'
import { fadeUp, staggerContainer } from './motion'

export default function SyllabusSection() {
  return (
    <SectionWrapper
      id="ementas"
      className="bg-gradient-to-b from-deep-navy to-dark-blue"
      stagger
    >
      <motion.div variants={fadeUp} className="mb-10 max-w-3xl">
        <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-cyber-cyan">
          Ementas
        </p>
        <h2 className="font-heading text-2xl font-bold text-ice-white sm:text-3xl">
          Entenda o que será apresentado em cada trilha
        </h2>
        <p className="mt-3 text-ice-white/75">
          A formação começa pela Base Comum: 16 aulas de Windows, internet,
          Word e Excel introdutórios. Quem já tem experiência pode iniciar
          diretamente na especialização mais adequada.
        </p>
      </motion.div>

      <motion.div className="grid gap-6 lg:grid-cols-2" variants={staggerContainer}>
        {siteConfig.courses.map((course) => (
          <motion.article
            key={course.id}
            id={`ementa-${course.id}`}
            variants={fadeUp}
            className="group relative scroll-mt-28 overflow-hidden rounded-2xl border border-electric-blue/25 bg-gradient-to-br from-dark-blue to-deep-navy p-6 transition-colors duration-300 hover:border-cyber-cyan/45"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-cyber-cyan/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full border border-cyber-cyan/25 bg-deep-navy/75 px-2.5 py-1 font-mono text-[11px] text-cyber-cyan">
                  {course.audience}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-ice-white">
                  {course.name}
                </h3>
              </div>
              <TechBadge src={course.techLogo} alt={course.techLogoAlt} />
            </div>

            <p className="relative mt-4 text-sm leading-relaxed text-ice-white/75">
              {course.description}
            </p>

            <p className="relative mt-4 flex items-start gap-2 border-y border-electric-blue/20 py-3 font-mono text-xs leading-relaxed text-ice-white/70">
              <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-cyber-cyan" aria-hidden="true" />
              {course.duration}
            </p>

            <div className="relative mt-5 rounded-xl border border-electric-blue/20 bg-deep-navy/60 p-4">
              <h4 className="font-heading text-sm font-semibold text-ice-white">
                Módulos da trilha
              </h4>
              <ul className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                {course.modules.map((module) => (
                  <li key={module} className="flex gap-2 text-sm text-ice-white/80">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyber-cyan" aria-hidden="true" />
                    {module}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={getWhatsAppUrl(course.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyber-cyan underline-offset-4 hover:underline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Tirar dúvidas sobre esta trilha
            </a>
          </motion.article>
        ))}
      </motion.div>

      <motion.p variants={fadeUp} className="mt-6 text-sm text-ice-white/60">
        * A duração é estimada e pode variar conforme o ritmo, a experiência e
        o plano de aulas de cada aluno.
      </motion.p>
    </SectionWrapper>
  )
}
