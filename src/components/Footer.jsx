import { Mail, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-cyber-cyan/15 bg-deep-navy">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-14 text-center sm:px-6">
        <a href="#inicio" className="flex flex-col items-center gap-3">
          <img src={siteConfig.assets.logoIcon} alt="" className="h-14 w-14 rounded-2xl object-cover shadow-glow" width={56} height={56} />
          <span className="font-heading text-2xl font-bold text-ice-white">{siteConfig.schoolName}</span>
        </a>
        <p className="mt-4 max-w-md text-base text-ice-white/70">{siteConfig.tagline}</p>
        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="mt-7 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-cyber-cyan/30 bg-dark-blue px-5 py-3 text-base font-semibold text-cyber-cyan transition-colors hover:border-cyber-cyan hover:text-ice-white"
        >
          <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="break-all">{siteConfig.contactEmail}</span>
        </a>
        <nav aria-label="Rodapé" className="mt-9">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm font-medium text-ice-white/70 transition-colors hover:text-cyber-cyan">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline mt-9 px-6 py-3 text-sm">
          <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
          Falar no WhatsApp
        </a>
        <p className="mt-10 border-t border-cyber-cyan/10 pt-6 text-sm text-ice-white/50">
          © {year} {siteConfig.schoolName}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
