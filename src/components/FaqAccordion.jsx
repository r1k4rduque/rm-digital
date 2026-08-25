import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionWrapper from './SectionWrapper'
import { getWhatsAppUrl } from '../config/siteConfig'

const faqs = [
  {
    question: 'Preciso saber alguma coisa de informática para começar?',
    answer:
      'Não. O aluno começa com uma Base Comum de informática. Se você já tiver experiência, podemos orientar a entrada direta na especialização mais adequada.',
  },
  {
    question: 'Quanto tempo dura o curso completo?',
    answer:
      'A Base Comum tem 16 aulas e dura em torno de 1 a 3 meses. Depois, cada especialização tem seu próprio ritmo e duração estimada, apresentada nas ementas. O plano de aulas é personalizado para o aluno.',
  },
  {
    question:
      'Posso escolher a especialização depois de já ter começado?',
    answer:
      'Sim. Após a Base Comum, é possível continuar em Informática Essencial ou escolher Tecnologia Gamer, Informática para Negócios ou Programação. Também podemos montar aulas avulsas ou uma combinação de conteúdos.',
  },
  {
    question: 'Como funciona a reposição de aulas?',
    answer:
      'O aluno tem direito a uma reposição de aula por mês. Para uma necessidade maior de flexibilidade, oferecemos um pacote especial de reposições.',
  },
  {
    question: 'Eu recebo certificado?',
    answer:
      'Sim. O aluno recebe um certificado para cada módulo concluído, de acordo com os conteúdos que fizer durante a sua trilha.',
  },
  {
    question: 'Como recebo o material complementar?',
    answer:
      'O Pin da Tecnologia é um chaveiro com QR Code que dá acesso a uma página particular com exemplos, exercícios, apostilas e uma área para dúvidas. O conteúdo é personalizado conforme o ritmo e as aulas do aluno.',
  },
  {
    question: 'Quanto custa o curso?',
    answer:
      'Os valores variam conforme a trilha e o plano. Fale com a gente no WhatsApp para saber os valores atualizados.',
    cta: true,
  },
]

function FaqItem({ item, open, onToggle }) {
  const panelId = useId()
  const buttonId = useId()

  return (
    <div className="border-b border-electric-blue/20 last:border-b-0">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-4 text-left font-heading text-base font-semibold text-ice-white transition-colors hover:text-cyber-cyan"
        >
          {item.question}
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-cyber-cyan transition-transform ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="pb-4 text-sm leading-relaxed text-ice-white/75"
      >
        <p>{item.answer}</p>
        {item.cta && (
          <a
            href={getWhatsAppUrl(
              'Olá! Gostaria de saber os valores atualizados dos cursos.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex text-cyber-cyan underline-offset-2 hover:underline"
          >
            Falar no WhatsApp
          </a>
        )}
      </div>
    </div>
  )
}

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <SectionWrapper
      id="faq"
      className="bg-gradient-to-b from-deep-navy to-dark-blue"
    >
      <div className="mb-8 max-w-2xl">
        <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-cyber-cyan">
          FAQ
        </p>
        <h2 className="font-heading text-2xl font-bold text-ice-white sm:text-3xl">
          Perguntas frequentes
        </h2>
      </div>

      <div className="rounded-2xl border border-electric-blue/25 bg-dark-blue/80 px-5 md:px-6">
        {faqs.map((item, index) => (
          <FaqItem
            key={item.question}
            item={item}
            open={openIndex === index}
            onToggle={() =>
              setOpenIndex((current) => (current === index ? -1 : index))
            }
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
