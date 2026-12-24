type Props = { id: string; title: string; intro?: string; tone?: 'white' | 'soft'; children: React.ReactNode }

export default function Section({ id, title, intro, tone = 'white', children }: Props) {
  return (
    <section id={id} className={tone === 'soft' ? 'bg-slate-50' : 'bg-white'}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-xl leading-relaxed text-slate-600">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
