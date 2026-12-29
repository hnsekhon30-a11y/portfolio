import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react'
import Section from './Section.jsx'
import { social } from '../data/content.js'

export default function Contact() {
  return (
    <Section id="contact" label="Contact">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-4 font-body text-xs font-semibold tracking-[0.2em] text-coral">THE NEXT CHAPTER</p>
          <h2 className="font-display text-4xl font-medium leading-tight text-paper sm:text-6xl">Have something interesting in mind?</h2>
          <p className="mt-5 max-w-md font-body leading-relaxed text-paper/60">
            I'm open to interesting ideas, meaningful collaborations and opportunities to build something useful across data, AI and technology.
          </p>
          <a href={`mailto:${social.email}`} data-cursor="SAY HI" className="mt-8 inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 font-body text-sm font-semibold text-ink transition-transform hover:scale-105">
            Let's connect <Mail size={16} />
          </a>
          <div className="mt-8 flex gap-4">
            <a href={social.linkedin} target="_blank" rel="noreferrer" data-cursor="OPEN" aria-label="LinkedIn" className="rounded-full border border-white/15 p-3 text-paper/70 hover:text-paper"><Linkedin size={18} /></a>
            <a href={social.github} target="_blank" rel="noreferrer" data-cursor="OPEN" aria-label="GitHub" className="rounded-full border border-white/15 p-3 text-paper/70 hover:text-paper"><Github size={18} /></a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10">
          <p className="font-body text-xs tracking-[0.2em] text-paper/40">A NOTE TO THE FUTURE</p>
          <p className="mt-6 font-display text-3xl leading-tight text-paper">Curiosity makes the best starting point.</p>
          <p className="mt-5 font-body text-sm leading-relaxed text-paper/55">Thanks for taking the time to explore my work. I hope something here sparks an idea.</p>
          <a href={`mailto:${social.email}`} className="mt-8 inline-flex items-center gap-2 font-body text-sm text-coral hover:text-paper">Say hello <ArrowUpRight size={15} /></a>
        </motion.div>
      </div>
    </Section>
  )
}
