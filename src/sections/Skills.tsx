import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import type { IconType } from 'react-icons'
import {
  FaAws,
  FaCode,
  FaCogs,
  FaCss3Alt,
  FaDatabase,
  FaDocker,
  FaFlask,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaLeaf,
  FaMicrosoft,
  FaNodeJs,
  FaPython,
  FaChartLine,
} from 'react-icons/fa'
import ThrowIn from '../components/ThrowIn'

type SkillItem = {
  name: string
  icon: IconType
}

type SkillCategory = {
  category: string
  accent: string
  skills: SkillItem[]
}

const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    accent: 'from-cyan-400/20 to-blue-500/10',
    skills: [
      { name: 'C++', icon: FaCode },
      { name: 'Python', icon: FaPython },
      { name: 'JavaScript', icon: FaJs },
      { name: 'C', icon: FaCode },
    ],
  },
  {
    category: 'Web',
    accent: 'from-fuchsia-400/20 to-cyan-400/10',
    skills: [
      { name: 'HTML', icon: FaHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
      { name: 'JavaScript', icon: FaJs },
    ],
  },
  {
    category: 'Frameworks',
    accent: 'from-emerald-400/20 to-cyan-400/10',
    skills: [
      { name: 'MERN', icon: FaNodeJs },
      { name: 'Flask', icon: FaFlask },
    ],
  },
  {
    category: 'Tools / Platforms',
    accent: 'from-sky-400/20 to-indigo-500/10',
    skills: [
      { name: 'AWS', icon: FaAws },
      { name: 'Azure', icon: FaMicrosoft },
      { name: 'Prometheus', icon: FaChartLine },
      { name: 'Grafana', icon: FaChartLine },
      { name: 'Git', icon: FaGitAlt },
      { name: 'Docker', icon: FaDocker },
      { name: 'Terraform', icon: FaCogs },
    ],
  },
  {
    category: 'Databases',
    accent: 'from-purple-400/20 to-fuchsia-500/10',
    skills: [
      { name: 'MongoDB', icon: FaLeaf },
      { name: 'MySQL', icon: FaDatabase },
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const skillVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" ref={ref} className="section-padding section-max-width relative overflow-hidden">
      <div className="absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-heading-1 text-gradient-full mb-16 text-center"
      >
        <span className="text-neon-cyan">Skills</span> & <span className="text-neon-purple">Expertise</span>
      </motion.h2>

      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={containerVariants}
        className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
      >
        {skillCategories.map((category, categoryIndex) => (
          <ThrowIn
            key={category.category}
            delay={0.18 + categoryIndex * 0.1}
            directionIndex={categoryIndex}
            directionSeed={`skills-${category.category}`}
            className="card-glow-elevated group relative overflow-hidden rounded-3xl p-6"
          >
            <div className={`absolute inset-0 bg-linear-to-br ${category.accent} opacity-70`} />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)]" />

            <div className="relative z-10">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/90">Category</p>
                  <h3 className="mt-3 text-2xl font-bold text-gradient-cyan">{category.category}</h3>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300">
                  {category.skills.length} skills
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = skill.icon

                  return (
                    <motion.div
                      key={skill.name}
                      variants={skillVariants}
                      whileHover={{ scale: 1.04, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="group/card relative overflow-hidden rounded-2xl border border-cyan-300/15 bg-slate-950/50 p-4 shadow-[0_0_0_rgba(0,217,255,0)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/60 hover:shadow-[0_0_24px_rgba(0,217,255,0.22)]"
                      style={{ transitionDelay: `${(categoryIndex * 2 + skillIndex) * 20}ms` }}
                    >
                      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,217,255,0.08),transparent_45%,rgba(167,139,250,0.08))] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
                      <div className="relative z-10 flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/10 text-xl text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.18)]">
                          <Icon />
                        </div>
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Skill</p>
                          <p className="mt-1 text-base font-semibold text-slate-100">{skill.name}</p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </ThrowIn>
        ))}
      </motion.div>
    </section>
  )
}
