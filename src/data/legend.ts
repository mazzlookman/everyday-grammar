import type { LegendItem } from '../types/grammar'

export const legendItems: LegendItem[] = [
  {
    symbol: 'S',
    meaning: 'Subject — subjek / pelaku kalimat',
    example: 'I, She, They, The cat',
  },
  {
    symbol: 'O',
    meaning: 'Object — objek / penerima aksi',
    example: 'a book, him, the report',
  },
  {
    symbol: 'V1',
    meaning: 'Verb base form — bentuk dasar kata kerja',
    example: 'work, go, eat, study',
  },
  {
    symbol: 'V2',
    meaning: 'Past form — bentuk lampau (regular: +ed, irregular: bentuk khusus)',
    example: 'worked, went, ate, studied',
  },
  {
    symbol: 'V3',
    meaning: 'Past participle — bentuk ketiga (untuk perfect & passive)',
    example: 'worked, gone, eaten, studied',
  },
  {
    symbol: 'V-ing',
    meaning: 'Present participle — bentuk -ing (untuk continuous)',
    example: 'working, going, eating',
  },
  {
    symbol: 'Adj',
    meaning: 'Adjective — kata sifat',
    example: 'happy, tired, busy',
  },
  {
    symbol: 'Noun',
    meaning: 'Noun — kata benda',
    example: 'a teacher, a student, an engineer',
  },
]
