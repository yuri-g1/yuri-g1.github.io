import { GithubLogoIcon, LinkedinLogoIcon } from '@phosphor-icons/react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { GITHUB_URL, LINKEDIN_URL } from '../data'
import { useLang } from '../i18n/context'
import { CodeField } from './CodeField'
import { CvButton } from './CvButton'
import { MailButton } from './MailButton'

import { rise } from '../motion'

const name = ['Yuri', 'Gabriel']
const stack = [
  { name: 'MongoDB', slug: 'mongodb' },
  { name: 'Express', slug: 'express' },
  { name: 'React', slug: 'react' },
  { name: 'Node.js', slug: 'nodedotjs' },
  { name: 'Next.js', slug: 'nextdotjs' },
  { name: 'TypeScript', slug: 'typescript' },
]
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
              <motion.span key={word} className="inline-block pb-[0.06em]" {...rise(reduce, i)}>
                {word}
              </motion.span>
            ))}
          </h1>

          <div className="mt-6 md:mt-8">
            <motion.p className="pb-1 text-2xl font-medium leading-[1.1] tracking-[-0.04em] md:text-4xl" {...rise(reduce, 2)}>
              {role}
            </motion.p>
            <motion.ul
              {...rise(reduce, 3)}
              className="mt-5 flex items-center justify-center gap-6 md:gap-8"
            >
              {stack.map((s) => (
                <li key={s.slug} title={s.name} aria-label={s.name}>
                  <span
                    aria-hidden
                    className="block size-6 bg-fg md:size-7"
                    style={{
                      maskImage: `url(https://cdn.simpleicons.org/${s.slug})`,
                      WebkitMaskImage: `url(https://cdn.simpleicons.org/${s.slug})`,
                      maskSize: 'contain',
                      WebkitMaskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                    }}
                  />
                </li>
              ))}
            </motion.ul>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={lang}
              {...rise(reduce, 4)}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="mx-auto mt-8 max-w-[68ch] text-[15px] leading-relaxed text-fg md:mt-9 md:text-base"
            >
              {t.hero.summary}
            </motion.p>
          </AnimatePresence>

          <motion.div
            {...rise(reduce, 5)}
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
            {...rise(reduce, 6)}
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
