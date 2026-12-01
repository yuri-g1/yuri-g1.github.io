export const ease = [0.16, 1, 0.3, 1] as const
export const duration = 0.6
export const distance = 12
export const step = 0.08

export const rise = (reduce: boolean | null, index = 0, base = 0.05) => ({
  initial: reduce ? false : { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0 },
  transition: { duration, delay: base + index * step, ease },
})
