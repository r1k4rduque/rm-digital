import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import CourseCard from './CourseCard'
import { siteConfig } from '../config/siteConfig'
import { fadeUp, staggerContainer } from './motion'

export default function CoursesSection() {
  return (
    <SectionWrapper id="cursos" className="bg-gradient-to-b from-dark-blue to-deep-navy" stagger>
      <motion.div variants={fadeUp} className="mx-auto mb-12 max-w-3xl text-center">
        <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-cyber-cyan">Cursos</p>
        <h2 className="font-heading text-3xl font-bold text-ice-white sm:text-4xl">Informática e Arduino</h2>
        <p className="mt-4 text-lg text-ice-white/75">Dois cursos diretos, com aulas feitas para você.</p>
      </motion.div>
      <motion.div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2" variants={staggerContainer}>
        {siteConfig.courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
