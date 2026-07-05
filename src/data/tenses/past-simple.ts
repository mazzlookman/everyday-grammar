import type { Tense } from '../../types/grammar'

export const pastSimple: Tense = {
  id: 'past-simple',
  slug: 'past-simple',
  name: 'Past Simple',
  nameId: 'Past Tense (Masa Lalu)',
  shortHint: 'Aksi yang sudah selesai di masa lalu',
  usage: [
    {
      situation: 'Aksi selesai di waktu pasti',
      exampleContext: 'I visited Bali last year.',
    },
    {
      situation: 'Cerita berurutan (storytelling)',
      exampleContext: 'She opened the door and smiled.',
    },
    {
      situation: 'Kebiasaan di masa lalu (sudah tidak lagi)',
      exampleContext: 'We played outside when we were kids.',
    },
    {
      situation: 'Pengalaman spesifik di masa lalu',
      exampleContext: 'He called me yesterday.',
    },
  ],
  timeSignals: [
    'yesterday',
    'last week',
    'last month',
    'last year',
    'ago',
    'in 2020',
    'when I was young',
    'the other day',
  ],
  voices: [
    {
      title: 'Verbal Aktif',
      description: 'Subjek melakukan aksi di masa lalu.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + V2 + O',
          formulaDetail: 'Regular: V1+ed | Irregular: bentuk khusus (went, ate, saw)',
          examples: [
            'I worked late yesterday.',
            'She went to the market.',
            'They watched a movie last night.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + did + not + V1 + O',
          examples: [
            'I did not finish the task.',
            'He didn\'t come to the party.',
            'We didn\'t see him there.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Did + S + V1 + O?',
          examples: [
            'Did you enjoy the trip?',
            'Did she call you back?',
            'Did they meet yesterday?',
          ],
        },
      ],
    },
    {
      title: 'Verbal Pasif',
      description: 'Subjek menerima aksi di masa lalu.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + was/were + V3 (+ by agent)',
          examples: [
            'The letter was sent yesterday.',
            'The windows were cleaned last week.',
            'The cake was made by my mom.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + was/were + not + V3',
          examples: [
            'The meeting was not cancelled.',
            'The files weren\'t saved properly.',
            'He wasn\'t invited to the event.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Was/Were + S + V3?',
          examples: [
            'Was the email received?',
            'Were the tickets sold out?',
            'Was the door locked?',
          ],
        },
      ],
    },
    {
      title: 'Non Verbal',
      description: 'Pola was/were + complement di masa lalu.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + was/were + Adj/Noun/Prep phrase',
          examples: [
            'I was tired after work.',
            'She was a nurse before.',
            'They were at the café.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + was/were + not + Adj/Noun/Prep phrase',
          examples: [
            'He was not angry.',
            'We weren\'t ready yet.',
            'It wasn\'t expensive.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Was/Were + S + Adj/Noun/Prep phrase?',
          examples: [
            'Were you busy yesterday?',
            'Was she at home?',
            'Were they happy?',
          ],
        },
      ],
    },
  ],
  speakingTips: [
    'Irregular verbs perlu dihafal: go→went, eat→ate, see→saw. Buat list kecil untuk daily use.',
    'Untuk negatif & pertanyaan, verb kembali ke V1: "Did you **go**?" bukan "Did you went?"',
    'Cerita berurutan: gunakan past simple untuk semua aksi — "I woke up, ate breakfast, and left."',
  ],
  commonMistakes: [
    '❌ Did you went? → ✅ Did you **go**?',
    '❌ I didn\'t went → ✅ I didn\'t **go**',
    '❌ She goed home → ✅ She **went** home (irregular)',
  ],
}
