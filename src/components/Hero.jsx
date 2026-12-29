import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import FloatingSticker from './FloatingSticker.jsx'
import { profile, floatingLabels } from '../data/content.js'

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden px-6 pt-24 md:pt-0">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-coral/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-mint/10 blur-3xl" />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div className="max-w-2xl">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }} className="mb-4 font-body text-sm font-semibold tracking-[0.18em] text-coral">
            HELLO, WORLD. I'M
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="font-display text-6xl font-medium leading-[0.98] text-paper sm:text-7xl lg:text-8xl">
            NOOR<span className="text-coral">.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="mt-5 font-body text-sm font-semibold tracking-[0.16em] text-paper/65">
            AI DATA ANALYST · CREATIVE TECHNOLOGIST
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="mt-5 max-w-md font-body text-lg leading-relaxed text-paper/75">
            {profile.heroLine}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }} className="mt-9 flex flex-wrap items-center gap-4">
            <button data-cursor="GO" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="rounded-full bg-coral px-7 py-3.5 font-body text-sm font-semibold text-ink transition-transform hover:scale-105">
              {profile.cta}
            </button>
            <button data-cursor="VIEW" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-body text-sm font-semibold text-paper transition-colors hover:bg-white/10">
              View projects <ArrowUpRight size={15} />
            </button>
          </motion.div>
        </div>
        <div className="relative hidden h-[520px] md:block">
          <div className="absolute inset-8 rounded-full border border-white/10" />
          <div className="absolute inset-16 rounded-full border border-dashed border-coral/20" />
          {floatingLabels.map((label, i) => (
            <FloatingSticker key={label} label={label} delay={i * 0.4} rotate={i % 2 === 0 ? -6 : 5} className={POSITIONS[i % POSITIONS.length]} />
          ))}
          <div className="absolute bottom-8 right-4 rounded-full border border-white/10 bg-ink/50 px-4 py-2 font-body text-[10px] tracking-[0.2em] text-paper/55 backdrop-blur">
            SCROLL TO EXPLORE THE UNIVERSE
          </div>
        </div>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-paper/40">
        <ArrowDown size={20} className="animate-bounce" />
      </motion.div>
    </section>
  )
}

const POSITIONS = ['top-8 left-2', 'top-20 right-0', 'top-1/2 -left-4', 'bottom-20 -right-2', 'bottom-8 left-4']
