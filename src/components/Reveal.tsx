import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { distance, duration, ease } from '../motion'

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  )
}
