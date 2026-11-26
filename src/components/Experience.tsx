import { useState } from 'react'
import { useLang } from '../i18n/context'
import { Reveal } from './Reveal'

export function Experience() {
  const { t, lang } = useLang()
  const jobs = t.experience.jobs
  const [open, setOpen] = useState<number[]>([])
  const more = lang === 'pt' ? 'Ver mais' : 'Show more'
  const less = lang === 'pt' ? 'Ver menos' : 'Show less'

  return (
    <section id="experiencia" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
        <Reveal>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">{t.experience.title}</h2>
          <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-muted">{t.experience.sub}</p>
        </Reveal>

        <ol className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-0">
          {jobs.map((job, i) => (
            <li key={job.org} className="border-t border-line pt-8 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
              <Reveal delay={i * 0.08}>
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-[#fbfbfa] ring-1 ring-line">
                    {job.logo ? (
                      <img src={job.logo} alt={`${t.experience.logoAlt} ${job.org}`} className={`h-full w-full object-contain ${job.logoPadding ?? 'p-3'}`} />
                    ) : (
                      <span aria-hidden className="text-xl font-semibold text-fg/30">
                        {job.org[0]}
                      </span>
                    )}
                  </span>
                  <span className="pt-1 font-mono text-sm text-muted">{job.dates}</span>
                </div>
                <h3 className="mt-6 flex items-center gap-3 text-3xl font-semibold tracking-[-0.04em]">
                  {job.org}
                  <img
                    src={`https://flagcdn.com/w40/${job.country}.png`}
                    alt={job.place}
                    title={job.place}
                    className="h-4 w-6 rounded-[3px] object-cover outline outline-1 -outline-offset-1 outline-fg/10"
                  />
                </h3>
                <p className="mt-1.5 font-medium">
                  {job.role}
                  <span className="text-muted"> · {job.place}</span>
                </p>
                <ul className="mt-6 grid gap-3">
                  {job.bullets.map((b, j) => (
                    <li key={b} className={`gap-3 text-[15px] leading-relaxed text-muted ${j > 1 && !open.includes(i) ? 'hidden md:flex' : 'flex'}`}>
                      <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-fg/40" />
                      {b}
                    </li>
                  ))}
                </ul>
                {job.bullets.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))}
                    aria-expanded={open.includes(i)}
                    className="mt-4 text-sm font-medium underline decoration-fg/30 underline-offset-4 md:hidden"
                  >
                    {open.includes(i) ? less : more}
                  </button>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
