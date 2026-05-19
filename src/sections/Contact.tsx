import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiMail, FiPhone, FiSend, FiUser, FiMessageSquare } from 'react-icons/fi'
import { FaLinkedinIn, FaGithub, FaDownload } from 'react-icons/fa'

/* ─── Contact metadata ─────────────────────────────────── */
const contactLinks = [
  {
    label: 'Email',
    value: 'udayshankarpandey.03@gmail.com',
    href: 'mailto:udayshankarpandey.03@gmail.com',
    icon: FiMail,
    accent: 'from-cyan-400/20 to-blue-500/10',
    iconColor: 'text-cyan-300',
    borderHover: 'hover:border-cyan-300/40',
    glow: 'hover:shadow-[0_0_28px_rgba(0,217,255,0.15)]',
  },
  {
    label: 'Phone',
    value: '+91 8092827394',
    href: 'tel:+918092827394',
    icon: FiPhone,
    accent: 'from-emerald-400/20 to-cyan-500/10',
    iconColor: 'text-emerald-300',
    borderHover: 'hover:border-emerald-300/40',
    glow: 'hover:shadow-[0_0_28px_rgba(52,211,153,0.15)]',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/uday-shankar-pandey',
    href: 'https://www.linkedin.com/in/uday-shankar-pandey/',
    icon: FaLinkedinIn,
    accent: 'from-blue-400/20 to-indigo-500/10',
    iconColor: 'text-blue-300',
    borderHover: 'hover:border-blue-300/40',
    glow: 'hover:shadow-[0_0_28px_rgba(147,197,253,0.15)]',
  },
  {
    label: 'GitHub',
    value: 'github.com/UdayShankarPandey',
    href: 'https://github.com/UdayShankarPandey',
    icon: FaGithub,
    accent: 'from-fuchsia-400/20 to-purple-500/10',
    iconColor: 'text-fuchsia-300',
    borderHover: 'hover:border-fuchsia-300/40',
    glow: 'hover:shadow-[0_0_28px_rgba(232,121,249,0.15)]',
  },
]

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/uday-shankar-pandey/',
    icon: FaLinkedinIn,
    color: 'hover:bg-blue-500/20 hover:border-blue-400/50 hover:text-blue-300 hover:shadow-[0_0_20px_rgba(99,179,237,0.3)]',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/UdayShankarPandey',
    icon: FaGithub,
    color: 'hover:bg-fuchsia-500/20 hover:border-fuchsia-400/50 hover:text-fuchsia-300 hover:shadow-[0_0_20px_rgba(232,121,249,0.3)]',
  },
  {
    label: 'Email',
    href: 'mailto:udayshankarpandey.03@gmail.com',
    icon: FiMail,
    color: 'hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(0,217,255,0.3)]',
  },
]

/* ─── Form types ────────────────────────────────────────── */
type FormFields = { name: string; email: string; subject: string; message: string }
type FormErrors = Partial<Record<keyof FormFields, string>>

function validate(fields: FormFields): FormErrors {
  const errors: FormErrors = {}
  if (!fields.name.trim()) errors.name = 'Name is required.'
  if (!fields.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!fields.subject.trim()) errors.subject = 'Subject is required.'
  if (!fields.message.trim()) {
    errors.message = 'Message is required.'
  } else if (fields.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.'
  }
  return errors
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">{label}</label>
      {children}
      {error && <p className="mt-0.5 text-xs font-medium text-red-400">{error}</p>}
    </div>
  )
}

const inputBase =
  'w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm text-slate-200 placeholder-slate-500 backdrop-blur-sm outline-none transition-all duration-300 focus:border-cyan-300/50 focus:bg-white/8 focus:shadow-[0_0_24px_rgba(0,217,255,0.12)]'

const inputError = 'border-red-400/50 focus:border-red-400/70'

/* ─── Main component ────────────────────────────────────── */
export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const [fields, setFields] = useState<FormFields>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setFields((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormFields]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(fields)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '3fd314e3-763c-41f7-90c0-9f88878473aa',
          name: fields.name,
          email: fields.email,
          subject: fields.subject,
          message: fields.message,
        }),
      })
      const result = await response.json()
      if (result.success) {
        setSubmitted(true)
      } else {
        alert('Something went wrong. Please try again later.')
      }
    } catch (error) {
      console.error(error)
      alert('Something went wrong. Please try again later.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
  }

  return (
    <section id="contact" ref={ref} className="section-padding section-max-width relative overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute left-0 top-0 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/8 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-fuchsia-400/8 blur-3xl" />

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="mb-4 text-center text-gradient-full"
      >
        Get In <span className="text-neon-cyan">Touch</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mb-16 max-w-2xl text-center text-base leading-8 text-slate-400"
      >
        Have an idea, opportunity, or just want to say hi? Drop a message and I'll get back to you as soon as possible.
      </motion.p>

      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        {/* ── Left column ─────────────────────────────────── */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="flex flex-col gap-5"
        >
          {/* Contact cards */}
          {contactLinks.map((link) => {
            const Icon = link.icon
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.22 }}
                className={`group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(155deg,rgba(7,12,24,0.92),rgba(19,14,42,0.88))] p-5 backdrop-blur-xl transition-all duration-300 ${link.borderHover} ${link.glow}`}
              >
                <div className={`absolute inset-0 bg-linear-to-br ${link.accent} opacity-60`} />
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg shadow-inner">
                  <Icon className={link.iconColor} />
                </div>
                <div className="relative z-10 min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">{link.label}</p>
                  <p className="mt-1 truncate text-sm font-medium text-slate-200">{link.value}</p>
                </div>
              </motion.a>
            )
          })}

          {/* Social icons row */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 pt-1">
            {socialLinks.map((s) => {
              const Icon = s.icon
              return (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg text-slate-300 backdrop-blur-sm transition-all duration-300 ${s.color}`}
                >
                  <Icon />
                </motion.a>
              )
            })}
          </motion.div>

          {/* Resume download */}
          <motion.div variants={itemVariants}>
            <motion.a
              href="/Uday-Shankar-Pandey-Resume.pdf"
              download="Uday_Shankar_Pandey_Resume.pdf"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex w-full items-center justify-center gap-3 rounded-3xl border border-cyan-300/25 bg-[linear-gradient(135deg,rgba(0,217,255,0.12),rgba(167,139,250,0.12))] px-6 py-4 text-sm font-bold uppercase tracking-[0.2em] text-cyan-200 shadow-[0_0_28px_rgba(0,217,255,0.12)] backdrop-blur-sm transition-all duration-300 hover:border-cyan-300/50 hover:shadow-[0_0_44px_rgba(0,217,255,0.22)]"
            >
              <FaDownload className="text-base" />
              Download Resume
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ── Right column – contact form ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative overflow-hidden rounded-4xl border border-white/10 bg-[linear-gradient(155deg,rgba(7,12,24,0.93),rgba(19,14,42,0.90))] p-8 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,217,255,0.07),transparent_55%)]" />

          <div className="relative z-10">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
                className="flex flex-col items-center justify-center gap-6 py-16 text-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-4xl text-cyan-300 shadow-[0_0_40px_rgba(0,217,255,0.3)]">
                  ✓
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white">Message Sent!</h3>
                  <p className="mt-3 text-base leading-8 text-slate-400">
                    Thanks for reaching out. I'll get back to you as soon as possible.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setFields({ name: '', email: '', subject: '', message: '' })
                  }}
                  className="btn-glow-secondary px-6 py-3 text-sm"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">Send a message</p>
                  <h3 className="mt-2 text-2xl font-black text-white">Let's Connect</h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your Name" error={errors.name}>
                    <div className="relative">
                      <FiUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500" />
                      <input
                        type="text"
                        name="name"
                        placeholder="Uday Pandey"
                        value={fields.name}
                        onChange={handleChange}
                        className={`${inputBase} pl-11 ${errors.name ? inputError : ''}`}
                      />
                    </div>
                  </Field>

                  <Field label="Email Address" error={errors.email}>
                    <div className="relative">
                      <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500" />
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={fields.email}
                        onChange={handleChange}
                        className={`${inputBase} pl-11 ${errors.email ? inputError : ''}`}
                      />
                    </div>
                  </Field>
                </div>

                <Field label="Subject" error={errors.subject}>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Project Collaboration / Opportunity"
                    value={fields.subject}
                    onChange={handleChange}
                    className={`${inputBase} ${errors.subject ? inputError : ''}`}
                  />
                </Field>

                <Field label="Message" error={errors.message}>
                  <div className="relative">
                    <FiMessageSquare className="pointer-events-none absolute left-4 top-4 text-sm text-slate-500" />
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project, idea, or just say hi..."
                      value={fields.message}
                      onChange={handleChange}
                      className={`${inputBase} resize-none pl-11 leading-7 ${errors.message ? inputError : ''}`}
                    />
                  </div>
                </Field>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.03 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.97 }}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[linear-gradient(135deg,#00d9ff,#a78bfa)] px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_28px_rgba(0,217,255,0.45)] transition-all duration-300 hover:shadow-[0_0_48px_rgba(0,217,255,0.65)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <FiSend />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
