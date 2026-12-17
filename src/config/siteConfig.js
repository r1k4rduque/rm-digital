import logoIcon from '../assets/icone.png'
import heroArt from '../assets/arte_escola.png'
import centralImage from '../assets/imagem_central.jpg'
import winLogo from '../assets/win.png'
import pythonLogo from '../assets/python.png'
import powerbiLogo from '../assets/powerbi.png'

export const siteConfig = {
  schoolName: 'RM Digital',
  tagline: 'Informática, Programação e Excel Avançado',  contactEmail: 'rmdigital.escola@outlook.com',
  whatsappNumber: '55XXXXXXXXXXX',
  whatsappDefaultMessage:
    'Olá! Quero saber mais sobre os cursos da RM Digital.',
  social: {
    instagram: '#',
    whatsapp: null,
  },
  assets: {
    logoIcon,
    heroArt,
    centralImage,
  },
  courses: [
    {
      id: 'essencial',
      name: 'Informática Essencial',
      tagline: 'A base para usar o computador com confiança.',
      audience: 'Para iniciantes e todas as idades',
      topics: ['Windows', 'Internet', 'Word', 'Excel', 'PowerPoint', 'Outlook'],
      description:
        'Uma formação completa para quem quer começar do zero ou ganhar autonomia no computador, no dia a dia e no trabalho.',
      duration: '30 aulas após a Base Comum · cerca de 6 a 7 meses*',
      modules: ['Windows', 'Internet', 'Word', 'Excel', 'PowerPoint', 'Outlook'],
      techLogo: winLogo,
      techLogoAlt: 'Windows',
      icon: 'Monitor',
      whatsappMessage:
        'Olá! Quero saber mais sobre o curso de Informática Essencial.',
    },
    {
      id: 'gamer',
      name: 'Tecnologia Gamer',
      tagline: 'Aprenda programação criando jogos.',
      audience: 'Para jovens',
      topics: [
        'Lógica de programação',
        'Python',
        'Criação de jogos',
        'Inteligência Artificial',
      ],
      description:
        'Uma especialização para jovens que querem entender como os jogos são criados e desenvolver, na prática, habilidades de programação.',
      duration: '44 aulas após a Base Comum · cerca de 9 a 10 meses*',
      modules: [
        'Lógica de Programação',
        'PS Code',
        'Linguagem de Programação Python',
        'PyCharm',
        'Automações com Python',
        'Inteligência Artificial',
        'Desenvolvendo seu próprio projeto de jogo',
      ],
      techLogo: pythonLogo,
      techLogoAlt: 'Python',
      icon: 'Gamepad2',
      whatsappMessage:
        'Olá! Quero saber mais sobre o curso de Tecnologia Gamer.',
    },
    {
      id: 'negocios',
      name: 'Informática para Negócios',
      tagline: 'Transforme dados em decisões.',
      audience: 'Para profissionais',
      topics: ['Excel avançado', 'Macros VBA', 'Power BI', 'Análise de dados'],
      description:
        'Uma trilha voltada a quem deseja fortalecer o currículo e trabalhar melhor com planilhas, dados e relatórios.',
      duration: '31 aulas após a Base Comum · cerca de 3 a 7 meses*',
      modules: [
        'Excel Avançado',
        'Macros VBA',
        'Power BI',
        'Análise e Tratamento de Dados',
      ],
      techLogo: powerbiLogo,
      techLogoAlt: 'Power BI',
      icon: 'BarChart3',
      whatsappMessage:
        'Olá! Quero saber mais sobre o curso de Informática para Negócios.',
    },
    {
      id: 'programacao',
      name: 'Programação',
      tagline: 'Crie aplicativos e sites do zero.',
      audience: 'Para quem quer programar',
      topics: ['Lógica de programação', 'Python', 'HTML e CSS', 'JavaScript'],
      description:
        'Uma especialização para quem busca aprender programação com foco na criação de aplicativos e no desenvolvimento de sites.',
      duration: '31 aulas após a Base Comum · cerca de 3 a 7 meses*',
      modules: [
        'Lógica de Programação',
        'Linguagens de Programação',
        'Python',
        'VS Code',
        'HTML',
        'CSS',
        'JavaScript',
      ],
      techLogo: pythonLogo,
      techLogoAlt: 'Python',
      icon: 'Code2',
      whatsappMessage: 'Olá! Quero saber mais sobre o curso de Programação.',
    },
  ],
  navLinks: [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Jornada', href: '#jornada' },
    { label: 'Cursos', href: '#cursos' },
    { label: 'Ementas', href: '#ementas' },
    { label: 'Metodologia', href: '#metodologia' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contato' },
  ],
}

export function getWhatsAppUrl(message = siteConfig.whatsappDefaultMessage) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`
}
