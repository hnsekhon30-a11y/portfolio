import { motion } from 'framer-motion'
import Section from './Section.jsx'
import { profile, stickers } from '../data/content.js'

export default function About() {
  return (
    <Section id="about" label="About">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-5">
        <div className="md:col-span-3">
          <p className="mb-4 font-body text-xs font-semibold tracking-[0.2em] text-coral">THE PERSON BEHIND THE DATA</p>
          <h2 className="font-display text-3xl font-medium text-paper sm:text-5xl">A curious mind, a multidisciplinary path.</h2>
          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-paper/70">{profile.about}</p>
          <div className="mt-10 space-y-3">
            {profile.education.map((e) => (
              <div key={e.degree} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-white/10 pt-3">
                <p className="font-body text-sm font-semibold text-paper">{e.degree}</p>
                <p className="font-body text-sm text-paper/50">{e.school}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-wide text-paper/40">Certifications & learning</p>
            <div className="space-y-2">
              {profile.certifications.map((c) => <p key={c.name} className="font-body text-sm text-paper/65">{c.name} <span className="text-paper/35">— {c.issuer}</span></p>)}
            </div>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative md:col-span-2">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink2/65 p-7">
            <p className="font-body text-xs uppercase tracking-[0.2em] text-paper/40">CURRENTLY EXPLORING</p>
            <p className="mt-8 font-display text-3xl leading-tight text-paper">Where data meets imagination.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {stickers.map((label) => <span key={label} className="rounded-full border border-coral/30 bg-coral/10 px-3 py-2 font-body text-[10px] tracking-wide text-paper/75">{label}</span>)}
            </div>
            <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-5">
              <span className="h-2 w-2 rounded-full bg-mint" />
              <span className="font-body text-xs text-paper/55">Curiosity is always in progress.</span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
