export const motionTokens = {
  duration: {
    instant: 0.12,
    fast: 0.18,
    standard: 0.28,
    considered: 0.4,
    exit: 0.2,
  },
  ease: {
    standard: [0.4, 0, 0.2, 1],
    enter: [0, 0, 0.2, 1],
    exit: [0.4, 0, 1, 1],
  },
  spring: {
    // criticamente amortecida: nunca ultrapassa o destino e pode inverter a meio
    smooth: { type: 'spring', bounce: 0, visualDuration: 0.4 },
    snappy: { type: 'spring', bounce: 0, visualDuration: 0.25 },
  },
  blur: { subtle: 2, soft: 4 },
  stagger: { word: 0.03 },
} as const;
