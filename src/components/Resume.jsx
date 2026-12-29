import Section from './Section.jsx'

export default function Resume() {
  return (
    <Section label="Resume">
      <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-10 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-medium text-paper sm:text-3xl">Want the concise version?</h2>
          <p className="mt-2 max-w-sm font-body text-sm text-paper/60">My resume PDF will be available here once the latest version is added.</p>
        </div>
        <span className="rounded-full border border-white/15 px-6 py-3 font-body text-xs tracking-wide text-paper/45">RESUME FILE TO BE ADDED</span>
      </div>
    </Section>
  )
}
