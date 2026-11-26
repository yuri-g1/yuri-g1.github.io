import { GithubLogoIcon, LinkedinLogoIcon } from '@phosphor-icons/react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { GITHUB_URL, LINKEDIN_URL } from '../data'
import { useLang } from '../i18n/context'
import { CodeField } from './CodeField'
import { CvButton } from './CvButton'
import { MailButton } from './MailButton'

const ease = [0.16, 1, 0.3, 1] as const
const name = ['Yuri', 'Gabriel']
const icon = 'grid size-12 place-items-center rounded-full border border-line transition-colors duration-300 hover:bg-fg hover:text-bg'

export function Hero() {
  const reduce = useReducedMotion()
  const { t, lang } = useLang()
  const role = t.hero.role

  return (
    <section id="top" className="dark-scope relative overflow-hidden bg-bg text-fg">
      <CodeField className="[mask-image:radial-gradient(ellipse_at_center,transparent_35%,black_85%)]" />

      <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1400px] flex-col items-center justify-center px-4 text-center pb-16 pt-28 md:px-8">
        <div className="max-w-[760px]">
          <h1 className="flex flex-wrap justify-center gap-x-[0.22em] text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
            {name.map((word, i) => (
              <span key={word} className="inline-block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.12, ease }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="mt-5 font-mono text-lg text-muted md:mt-7 md:text-2xl" aria-label={role}>
            <span aria-hidden className="text-fg/40">&gt; </span>
            <span aria-hidden>
              {role.split('').map((ch, i) => (
                <motion.span
                  key={`${lang}-${i}`}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.01, delay: 0.6 + i * 0.045 }}
                  className="text-fg"
                >
                  {ch}
                </motion.span>
              ))}
            </span>
            <span aria-hidden className="ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-fg motion-safe:animate-[blink_1s_steps(1)_infinite]" />
          </p>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={lang}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="mx-auto mt-8 max-w-[62ch] text-[15px] leading-relaxed text-muted md:mt-10 md:text-lg"
            >
              {t.hero.summary}
            </motion.p>
          </AnimatePresence>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <CvButton label={t.hero.cvLabel} />
            {[
              { href: LINKEDIN_URL, label: 'LinkedIn', Icon: LinkedinLogoIcon },
              { href: GITHUB_URL, label: 'GitHub', Icon: GithubLogoIcon },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className={icon}>
                <Icon size={20} weight="fill" />
              </a>
            ))}
            <MailButton className={icon} />
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs text-muted"
          >
            <li>
              {t.education.edu[0].title} <span className="text-fg/30">/</span> <span className="whitespace-nowrap">{t.education.edu[0].dates}</span>
            </li>
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
