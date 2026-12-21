import { motion } from 'framer-motion'
import { Cpu, Monitor } from 'lucide-react'
import { fadeUp } from './motion'
import { getWhatsAppUrl } from '../config/siteConfig'

const icons = { Monitor, Cpu }

export default function CourseCard({ course }) {
  const Icon = icons[course.icon] || Monitor
  return (
    <motion.article
      id={course.id}
      variants={fadeUp}
      className="group flex h-full scroll-mt-28 flex-col items-center rounded-2xl border border-electric-blue/25 bg-dark-blue p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-cyber-cyan/60 hover:shadow-glow"
    >
      <span className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-cyber-cyan/30 bg-deep-navy text-cyber-cyan transition-all duration-300 group-hover:scale-110">
        <Icon className="h-8 w-8" aria-hidden="true" />
      </span>
      <span className="mb-4 inline-flex rounded-md border border-cyber-cyan/25 bg-deep-navy/60 px-3 py-1.5 font-mono text-xs text-cyber-cyan">
        {course.audience}
      </span>
      <h3 className="font-heading text-3xl font-bold text-ice-white">{course.name}</h3>
      <p className="mt-3 text-base italic text-ice-white/70">{course.tagline}</p>
      <p className="mt-5 text-base leading-relaxed text-ice-white/85">{course.description}</p>
      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        {course.topics.map((topic) => (
          <li key={topic} className="rounded-full border border-cyber-cyan/25 bg-deep-navy/60 px-3 py-1.5 text-sm text-ice-white/85">
            {topic}
          </li>
        ))}
      </ul>
      <a href={getWhatsAppUrl(course.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 px-6 py-3.5 text-base">
        Saiba mais no WhatsApp
      </a>
    </motion.article>
  )
}
