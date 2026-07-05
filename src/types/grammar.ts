export interface SentencePattern {
  label: string
  formula: string
  formulaDetail?: string
  examples: string[]
}

export interface VoiceSection {
  title: string
  description: string
  patterns: SentencePattern[]
}

export interface UsageItem {
  situation: string
  exampleContext: string
}

export interface Tense {
  id: string
  slug: string
  name: string
  nameId: string
  shortHint: string
  voices: VoiceSection[]
  usage: UsageItem[]
  timeSignals: string[]
  speakingTips?: string[]
  commonMistakes?: string[]
}

export interface LegendItem {
  symbol: string
  meaning: string
  example: string
}

export interface CompareRow {
  aspect: string
  left: string
  right: string
}

export interface ComparePage {
  title: string
  subtitle: string
  leftTenseSlug: string
  rightTenseSlug: string
  rows: CompareRow[]
  quickExamples: { label: string; left: string; right: string }[]
}
