import SectionWrapper from './SectionWrapper'
import { siteConfig } from '../config/siteConfig'

export default function About() {
  return (
    <SectionWrapper
      id="sobre"
      className="bg-gradient-to-b from-deep-navy to-dark-blue"
    >
      <div className="max-w-3xl">
        <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-cyber-cyan">
          Sobre a escola
        </p>
        <h2 className="font-heading text-2xl font-bold text-ice-white sm:text-3xl">
          Aulas diretas para o seu perfil e necessidade!
        </h2>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-ice-white/75">
          <p>
            A {siteConfig.schoolName} desenvolve alunos desde os primeiros passos
            na informática até áreas atuais da tecnologia. As aulas são
            personalizadas ao ritmo, à necessidade e aos objetivos de cada aluno,
            com professor presente, explicação direta e prática no computador.
          </p>
          <p>
            O caminho mais comum começa pela Base Comum e depois permite
            continuar em Informática Essencial ou seguir para Tecnologia Gamer,
            Informática para Negócios ou Programação.
            Também oferecemos aulas avulsas e pacotes personalizados, inclusive
            combinando especializações ou fazendo uma trilha após a outra.
          </p>
        </div>
      </div>
    </SectionWrapper>
  )
}
