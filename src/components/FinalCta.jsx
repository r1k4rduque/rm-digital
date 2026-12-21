import { getWhatsAppUrl, siteConfig } from '../config/siteConfig'
import SectionWrapper from './SectionWrapper'

export default function FinalCta() {
  const { finalCta } = siteConfig
  return (
    <SectionWrapper id="contato" className="bg-gradient-to-b from-dark-blue via-deep-navy to-deep-navy">
      <div className="relative overflow-hidden rounded-3xl border border-cyber-cyan/25 bg-gradient-to-br from-dark-blue to-deep-navy px-6 py-16 text-center shadow-glow md:px-12 md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyber-cyan/20 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-cyber-cyan">{finalCta.eyebrow}</p>
          <h2 className="font-heading text-4xl font-bold text-ice-white sm:text-5xl">{finalCta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ice-white/80">{finalCta.description}</p>
          <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-10 rounded-xl px-10 py-5 text-lg">
            {finalCta.primaryCta}
          </a>
        </div>
      </div>
    </SectionWrapper>
  )
}
