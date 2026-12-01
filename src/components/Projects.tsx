import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, GithubLogoIcon } from '@phosphor-icons/react'
import { useRef } from 'react'
import type { Project } from '../i18n/content'
import { useLang } from '../i18n/context'
import { GitHubActivity } from './GitHubActivity'
import { Reveal } from './Reveal'
import { SkillIcon } from './Skills'

const label = (name: string) => name.replace(/ \(.*\)$/, '')

function StackList({ items, small }: { items: string[]; small?: boolean }) {
  if (!items.length) return null
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li
          key={s}
          className={`inline-flex items-center gap-2 rounded-full bg-bg font-medium ring-1 ring-line ${small ? 'px-2.5 py-1 text-[13px]' : 'px-3 py-1.5 text-sm'}`}
        >
          <SkillIcon name={s} />
          {label(s)}
        </li>
      ))}
    </ul>
  )
}

function Status({ text }: { text?: string }) {
  return text ? <p className="w-fit rounded-full bg-accent px-2.5 py-0.5 text-sm font-medium">{text}</p> : null
}

function Links({ p }: { p: Project }) {
  const { t } = useLang()
  if (!p.site && !p.repo) return null
  return (
    <div className="flex flex-wrap gap-2">
      {p.site && (
        <a
          href={p.site}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-transform active:scale-[0.98]"
        >
          {t.projects.siteLabel}
          <ArrowUpRightIcon className="size-4" />
        </a>
      )}
      {p.repo && (
        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-bg px-4 py-2 text-sm font-medium ring-1 ring-line transition-colors duration-300 hover:bg-fg hover:text-bg active:scale-[0.98]"
        >
          <GithubLogoIcon className="size-4" weight="fill" />
          {t.projects.codeLabel}
        </a>
      )}
    </div>
  )
}

function Card({ p }: { p: Project }) {
  const { t } = useLang()
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-[#fbfbfa] ring-1 ring-line transition-colors duration-300 hover:ring-fg/30">
      <div className="relative aspect-[16/10] bg-surface">
        {p.image ? (
          <img src={p.image} alt={`${t.projects.imageAlt} ${p.title}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-left-top" />
        ) : (
          <span aria-hidden className="absolute inset-0 grid place-items-center text-6xl font-semibold tracking-[-0.05em] text-fg/10">
            {p.title[0]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-6 p-6 md:p-7">
        <div>
          <Status text={p.status} />
          <h3 className={`text-2xl font-semibold leading-tight tracking-[-0.04em] md:text-3xl ${p.status ? 'mt-4' : ''}`}>{p.title}</h3>
          <p className="mt-3 leading-relaxed text-fg/70">{p.description}</p>
        </div>
        <div className="mt-auto flex flex-col gap-5">
          <StackList items={p.stack} small />
          <Links p={p} />
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const { t, lang } = useLang()
  const items = [...t.projects.items].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
  const rail = useRef<HTMLUListElement>(null)
  const slide = (dir: number) => {
    const el = rail.current
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' })
  }

  return (
    <section id="projetos" className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-4 md:px-8">
      <Reveal className="flex flex-row-reverse items-end justify-between gap-6">
        <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">{t.projects.title}</h2>
        <div className="hidden gap-2 md:flex">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => slide(d)}
              aria-label={d < 0 ? 'Previous' : 'Next'}
              className="grid size-11 place-items-center rounded-full ring-1 ring-line transition-colors duration-300 hover:bg-fg hover:text-bg active:scale-[0.98]"
            >
              {d < 0 ? <ArrowLeftIcon className="size-4" /> : <ArrowRightIcon className="size-4" />}
            </button>
          ))}
        </div>
      </Reveal>

      <ul
        ref={rail}
        className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:-mx-8 md:mt-16 md:scroll-px-8 md:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p, i) => (
          <li key={p.title} className="w-[85%] shrink-0 snap-start md:w-[calc((100%-0.75rem)/2)] lg:w-[calc((100%-1.5rem)/3)]">
            <Reveal delay={Math.min(i, 2) * 0.06} className="h-full">
              <Card p={p} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={0.06} className="mt-3">
        <GitHubActivity username="yuri-g1" lang={lang} className="w-full" />
      </Reveal>
    </section>
  )
}
