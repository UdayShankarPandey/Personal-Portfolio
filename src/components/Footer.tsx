import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-neon-blue/20 bg-dark-900/50 backdrop-blur-sm">
      <div className="section-padding section-max-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Branding */}
          <div>
            <h3 className="text-xl font-bold text-gradient-cyan mb-2">
              &lt; Dev /&gt;
            </h3>
            <p className="text-sm text-gray-400">
              Building cinematic digital experiences
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 text-2xl">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-neon-blue hover:scale-125 transition-all duration-300"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-neon-purple hover:scale-125 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-neon-cyan hover:scale-125 transition-all duration-300"
              aria-label="Twitter"
            >
              <FaTwitter />
            </a>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 pt-6 border-t border-white/5 text-center text-sm text-gray-500"
        >
          <p>
            © {currentYear} All rights reserved. Crafted with{' '}
            <span className="text-neon-pink">♥</span> using React & Tailwind CSS
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
