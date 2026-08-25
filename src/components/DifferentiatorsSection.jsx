import { motion } from 'framer-motion'
import { QrCode, Smartphone, CalendarCheck, Route } from 'lucide-react'
import SectionWrapper from './SectionWrapper'
import { fadeUp, staggerContainer } from './motion'

const items = [
  {
    title: 'Pin da Tecnologia',
    description:
      'Um chaveiro com QR Code que leva a uma página particular com materiais complementares organizados para o aluno.',
    icon: QrCode,
  },
  {
    title: 'Aplicativo de Comandos',
    description:
      'Biblioteca atualizada de comandos de teclado e dicas diárias de tecnologia para reforçar o aprendizado.',
    icon: Smartphone,
  },
  {
    title: 'Uma reposição por mês',
    description:
      'Quando necessário, o aluno tem direito a uma reposição mensal. Há também pacote especial para quem precisa de mais flexibilidade.',
    icon: CalendarCheck,
  },
  {
    title: 'Caminho que acompanha você',
    description:
      'Aulas avulsas, pacotes personalizados e combinações de especializações para atender objetivos diferentes.',
    icon: Route,
  },
]

export default function DifferentiatorsSection() {
  return (
    <SectionWrapper
      id="diferenciais"
      className="bg-gradient-to-b from-deep-navy to-dark-blue"
      stagger
    >
      <motion.div variants={fadeUp} className="mb-10 max-w-2xl">
        <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-cyber-cyan">
          Diferenciais
        </p>
        <h2 className="font-heading text-2xl font-bold text-ice-white sm:text-3xl">
          O que torna a experiência diferente
        </h2>
        <p className="mt-3 text-ice-white/75">
          Recursos e formatos que tornam o acompanhamento mais próximo e útil
          para cada aluno.
        </p>
      </motion.div>

      <motion.div
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2"
        variants={staggerContainer}
      >
        {items.map(({ title, description, icon: Icon }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className="relative rounded-2xl border border-electric-blue/25 bg-dark-blue p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyber-cyan/45 hover:shadow-[0_0_24px_rgba(0,207,255,0.16)]"
          >
            <Icon className="mb-3 h-6 w-6 text-cyber-cyan" aria-hidden="true" />
            <h3 className="font-heading text-lg font-semibold text-ice-white">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ice-white/75">
              {description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
