import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { useState } from 'react'
import type { Lang } from '../i18n/content'
import { useLang } from '../i18n/context'

import { distance, duration, ease } from '../motion'

const langs: { code: Lang; flag: string; name: string }[] = [
  { code: 'pt', flag: 'br', name: 'Português' },
  { code: 'en', flag: 'us', name: 'English' },
]

function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center gap-1">
      {langs.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          aria-label={l.name}
          title={l.name}
          className="grid size-8 place-items-center rounded-full"
        >
          <img
            src={`https://flagcdn.com/w40/${l.flag}.png`}
            alt=""
            className={`size-5 rounded-full object-cover ${lang === l.code ? '' : 'opacity-35 grayscale hover:opacity-90 hover:grayscale-0'}`}
          />
        </button>
      ))}
    </div>
  )
}

export function Nav() {
  const reduce = useReducedMotion()
  const { t } = useLang()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 8))
  const links = [
    { label: t.nav.experience, href: '#experiencia' },
    { label: t.nav.projects, href: '#projetos' },
    { label: t.nav.skills, href: '#habilidades' },
  ]

  return (
    <motion.header
      initial={reduce ? false : { opacity: 0, y: -distance }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : duration, delay: 0.3, ease }}
      className={`fixed inset-x-0 top-0 z-50 isolate ${scrolled ? '' : 'dark-scope'}`}
    >
      <motion.span
        aria-hidden
        initial={false}
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.4, ease }}
        className="absolute inset-0 -z-10 border-b border-line bg-bg/85 backdrop-blur-xl"
      />
      <motion.nav
        initial={false}
        animate={{ height: scrolled ? 60 : 76 }}
        transition={reduce ? { duration: 0 } : { duration: 0.4, ease }}
        className="nav-fade mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-4 text-fg md:px-8"
      >
        <a href="#top" className="text-[15px] font-semibold tracking-tight whitespace-nowrap">
          Yuri Gabriel
        </a>
        <div className="flex items-center gap-2 md:gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <LangSwitch />
          <a
            href="#contato"
            className="inline-flex h-9 items-center whitespace-nowrap rounded-full bg-fg px-4 text-sm font-medium text-bg active:scale-[0.98]"
          >
            {t.nav.contact}
          </a>
        </div>
      </motion.nav>
    </motion.header>
  )
}
