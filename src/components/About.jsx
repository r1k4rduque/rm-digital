import SectionWrapper from './SectionWrapper'
import { siteConfig } from '../config/siteConfig'

export default function About() {
  return (
    <SectionWrapper id="sobre" className="bg-gradient-to-b from-deep-navy to-dark-blue">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-cyber-cyan">
          Sobre a escola
        </p>
        <h2 className="font-heading text-3xl font-bold text-ice-white sm:text-4xl">
          Aulas diretas para a sua necessidade
        </h2>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-ice-white/75 sm:text-lg">
          <p>
            Na {siteConfig.schoolName}, as aulas de informática são personalizadas para cada aluno, no seu ritmo e sem tempo fixo. Você forma suas aulas, seu tempo e sua grade, do básico ao avançado.
          </p>
          <p>
            Também temos Arduino básico, com montagem com peças e kits e programação de forma simples.
          </p>
        </div>
      </div>
    </SectionWrapper>
  )
}
