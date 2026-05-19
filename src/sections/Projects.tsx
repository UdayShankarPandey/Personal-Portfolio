import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import type { IconType } from 'react-icons'
import { FaBrain, FaChartLine, FaGithub, FaTimes } from 'react-icons/fa'
import ThrowIn from '../components/ThrowIn'

type Project = {
  title: string
  description: string
  tech: string[]
  features: string[]
  details: string
  github: string
  accent: string
  icon: IconType
}

const projects: Project[] = [
  {
    title: 'AI Chatbot (Wishlist Management System)',
    description: 'An intelligent wishlist assistant designed to organize, prioritize, and enhance decision-making with conversational AI.',
    tech: ['Python', 'Flask', 'JavaScript'],
    features: ['AI responses', 'Priority tags', 'Categories', 'Voice input (planned)', 'Chat history'],
    details:
      'This project blends conversational AI with wishlist management to help users sort ideas, discover priorities, and interact through a natural chat interface. It is structured for future expansion into voice-driven workflows and richer personalization.',
    github: 'https://github.com/UdayShankarPandey/Wishlist-Chatbot',
    accent: 'from-cyan-400/20 via-blue-500/10 to-fuchsia-500/20',
    icon: FaBrain,
  },
  {
    title: 'Client Billing System',
    description: 'A robust billing workflow platform for managing invoices, client records, payment visibility, and business performance insights.',
    tech: ['MERN', 'Analytics', 'Billing Automation'],
    features: ['Invoice generation', 'Client management', 'Payment tracking', 'Dashboard analytics'],
    details:
      'Built as a practical operations-focused system, this project centralizes billing workflows into a single dashboard. It aims to simplify invoicing, improve payment monitoring, and give businesses clear analytics around financial activity.',
    github: 'https://github.com/UdayShankarPandey/client-billing-tracker',
    accent: 'from-fuchsia-400/20 via-purple-500/10 to-cyan-400/20',
    icon: FaChartLine,
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <section id="projects" ref={ref} className="section-padding section-max-width relative overflow-hidden">
      <div className="absolute inset-x-0 top-12 -z-10 h-72 bg-[radial-gradient(circle_at_center,rgba(0,217,255,0.09),transparent_60%)]" />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-6 text-center text-gradient-full"
      >
        Premium <span className="text-neon-cyan">Projects</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mx-auto mb-14 max-w-3xl text-center text-base leading-8 text-slate-400 md:text-lg"
      >
        A focused selection of product-driven builds combining intelligent workflows, polished interfaces, and scalable engineering thinking.
      </motion.p>

      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project, index) => {
          const Icon = project.icon

          return (
            <ThrowIn
              key={project.title}
              delay={0.16 + index * 0.12}
              directionIndex={index}
              directionSeed={`project-${project.title}`}
              amount={0.16}
            >
              <motion.article
                whileHover={{ y: -10, scale: 1.01 }}
                className="group relative overflow-hidden rounded-4xl border border-white/10 bg-[linear-gradient(160deg,rgba(7,12,24,0.92),rgba(19,16,42,0.88))] p-7 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl"
              >
                <div className={`absolute inset-0 bg-linear-to-br ${project.accent} opacity-60`} />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_40%)]" />
                <div className="absolute -inset-px rounded-4xl border border-cyan-300/0 transition-all duration-300 group-hover:border-cyan-300/35 group-hover:shadow-[0_0_40px_rgba(0,217,255,0.16)]" />

                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-2xl text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
                        <Icon />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">Featured Build</p>
                        <h3 className="mt-3 text-2xl font-black leading-tight text-white transition-colors duration-300 group-hover:text-cyan-200">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mb-6 text-base leading-8 text-slate-300">{project.description}</p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-300/15 bg-cyan-300/8 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mb-8 grid gap-3 sm:grid-cols-2">
                  {project.features.slice(0, 4).map((feature) => (
                    <div
                      key={feature}
                      className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-slate-300"
                    >
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow-secondary inline-flex items-center gap-3 px-5 py-3 text-sm"
                  >
                    <FaGithub />
                    GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="btn-glow-primary inline-flex items-center gap-3 px-5 py-3 text-sm"
                  >
                    View Details
                  </button>
                </div>
                </div>
              </motion.article>
            </ThrowIn>
          )
        })}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 py-8 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-4xl border border-white/10 bg-[linear-gradient(165deg,rgba(9,14,28,0.96),rgba(22,18,49,0.95))] p-8 shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
            >
              <div className={`absolute inset-0 bg-linear-to-br ${activeProject.accent} opacity-40`} />
              <div className="relative z-10">
                <div className="mb-8 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">Project Deep Dive</p>
                    <h3 className="mt-3 text-3xl font-black text-gradient-full">{activeProject.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition-colors duration-200 hover:text-cyan-300"
                    aria-label="Close project details"
                  >
                    <FaTimes />
                  </button>
                </div>

                <p className="text-base leading-8 text-slate-300 md:text-lg">{activeProject.details}</p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {activeProject.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {activeProject.features.map((feature, index) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + index * 0.06, duration: 0.3 }}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200"
                    >
                      {feature}
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow-secondary inline-flex items-center gap-3 px-5 py-3 text-sm"
                  >
                    <FaGithub />
                    Open GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="btn-glow-primary px-5 py-3 text-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
