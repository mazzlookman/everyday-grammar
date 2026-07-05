import { presentSimple } from './present-simple'
import { pastSimple } from './past-simple'
import { futureSimple } from './future-simple'
import { presentContinuous } from './present-continuous'
import { presentPerfect } from './present-perfect'
import type { Tense } from '../../types/grammar'

export const tenses: Tense[] = [
  presentSimple,
  pastSimple,
  futureSimple,
  presentContinuous,
  presentPerfect,
]

export const tenseColorMap: Record<string, string> = {
  'present-simple': 'var(--color-present-simple)',
  'past-simple': 'var(--color-past-simple)',
  'future-simple': 'var(--color-future-simple)',
  'present-continuous': 'var(--color-present-continuous)',
  'present-perfect': 'var(--color-present-perfect)',
}
