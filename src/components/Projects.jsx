import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, BarChart3, Palette, Workflow, Flower2, Factory, Film, House, Sparkles, Mail, Route, BriefcaseBusiness, Shirt, HeartPulse, Gamepad2, Stethoscope } from 'lucide-react'
import Section from './Section.jsx'
import ProjectModal from './ProjectModal.jsx'
import { projects } from '../data/projects.js'

const ART = {
  'ads-audit': BarChart3,
  shadeai: Palette,
  'lead-scoring': Workflow,
  'ga4-dashboard': Sparkles,
  'forging-ops': Factory,
  'manifestation-garden': Flower2,
  'netflix-analysis': Film,
  'housing-prediction': House,
  'little-lore': HeartPulse,
  'little-letters': Mail,
  runroute: Route,
  careerpilot: BriefcaseBusiness,
  'threads-style': Shirt,
  'mood-mind': HeartPulse,
  'aajao-kheliye': Gamepad2,
  'no-show-reducer': Stethoscope,
  'julius-analysis-dashboard': BarChart3,
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <Section id="work" label="Work">
      <p className="mb-4 font-body text-xs font-semibold tracking-[0.2em] text-coral">SELECTED PROJECTS & EXPERIMENTS</p>
      <h2 className="font-display text-3xl font-medium text-paper sm:text-5xl">Things I've built.</h2>
      <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-paper/55">A mix of analytics tools, AI concepts and experiments at the intersection of technology and creativity.</p>
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {projects.map((p, i) => {
          const Icon = ART[p.id] || Sparkles
          return (
            <motion.button key={p.id} data-cursor="OPEN" onClick={() => setSelected(p)} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.45, delay: (i % 2) * 0.08 }} whileHover={{ y: -5 }} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-4 text-left">
              <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl border border-white/10" style={{ background: `radial-gradient(circle at 50% 45%, ${p.accent}35, transparent 60%), linear-gradient(135deg, #242236, #151521)` }}>
                <div className="absolute inset-5 rounded-full border border-white/10" />
                <div className="absolute inset-10 rounded-full border border-dashed border-white/10" />
                <Icon size={58} strokeWidth={1.15} style={{ color: p.accent }} className="relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
                <span className="absolute bottom-4 left-4 font-body text-[10px] tracking-[0.2em] text-paper/45">NOOR / PROJECT {String(i + 1).padStart(2, '0')}</span>
                <ArrowUpRight size={18} className="absolute right-4 top-4 text-paper/45 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <div className="flex items-start justify-between gap-4 px-2 pt-5">
                <div>
                  <p className="font-display text-xl font-medium text-paper sm:text-2xl">{p.title}</p>
                  <p className="mt-2 font-body text-sm text-paper/55">{p.tagline}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 px-2 pb-2">
                {p.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 font-body text-[10px] text-paper/50">{tag}</span>)}
              </div>
            </motion.button>
          )
        })}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
