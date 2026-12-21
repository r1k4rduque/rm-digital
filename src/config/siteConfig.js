import logoIcon from '../assets/icone.png'
import heroArt from '../assets/arte_escola.png'
import centralImage from '../assets/imagem_central.jpg'

export const siteConfig = {
  schoolName: 'RM Digital',
  tagline: 'Informática personalizada e Arduino básico',
  contactEmail: 'rmdigital.escola@outlook.com',
  whatsappNumber: '5519993180737',
  whatsappDefaultMessage: 'Olá! Quero saber mais sobre os cursos da RM Digital.',
  social: {
    instagram: '#',
    whatsapp: null,
  },
  assets: {
    logoIcon,
    heroArt,
    centralImage,
  },
  navLinks: [
    { label: 'Capa', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Informática', href: '#informatica' },
    { label: 'Arduino', href: '#arduino' },
    { label: 'Entre em Contato', href: '#contato' },
  ],
  hero: {
    badge: 'RM Digital',
    headline: 'Informática no seu ritmo,',
    highlight: 'do seu jeito.',
    subheadline:
      'Aulas personalizadas para a sua necessidade. Você forma suas aulas, seu tempo e sua grade, do básico ao avançado. Também temos Arduino básico, com montagem e programação.',
    primaryCta: 'Falar no WhatsApp',
    secondaryCta: 'Ver os cursos',
  },
  courses: [
    {
      id: 'informatica',
      name: 'Informática',
      tagline: 'Voltada para a necessidade do aluno.',
      audience: 'Aulas personalizadas, no ritmo de cada aluno',
      topics: ['Do básico ao avançado', 'Sem tempo fixo', 'Sua grade, do seu jeito'],
      description:
        'Você forma suas aulas, seu tempo e sua grade. Aprenda o que você precisa, no seu ritmo, sem tempo fixo.',
      icon: 'Monitor',
      whatsappMessage: 'Olá! Quero saber mais sobre o curso de Informática da RM Digital.',
    },
    {
      id: 'arduino',
      name: 'Arduino básico',
      tagline: 'Montagem e programação na prática.',
      audience: 'Aprenda passo a passo, fazendo',
      topics: ['Peças e kits', 'Montagem', 'Programação'],
      description:
        'Monte projetos com peças e kits e aprenda programação de forma simples, passo a passo.',
      icon: 'Cpu',
      whatsappMessage: 'Olá! Quero saber mais sobre o curso de Arduino básico da RM Digital.',
    },
  ],
  finalCta: {
    eyebrow: 'Entre em Contato',
    title: 'Saiba mais',
    description: 'Toque no botão e fale com a RM Digital no WhatsApp. Conte o que você quer aprender.',
    primaryCta: 'Entrar no WhatsApp',
    secondaryCta: 'Ver os cursos',
  },
}

export function getWhatsAppUrl(message = siteConfig.whatsappDefaultMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}
