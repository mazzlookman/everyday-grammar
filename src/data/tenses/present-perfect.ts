import type { Tense } from '../../types/grammar'

export const presentPerfect: Tense = {
  id: 'present-perfect',
  slug: 'present-perfect',
  name: 'Present Perfect',
  nameId: 'Present Perfect (Pengalaman & Hasil)',
  shortHint: 'Hubungkan masa lalu dengan sekarang — pengalaman, hasil, aksi baru selesai',
  usage: [
    {
      situation: 'Pengalaman hidup (ever/never)',
      exampleContext: 'I have visited Japan twice.',
    },
    {
      situation: 'Aksi baru selesai (hasil masih relevan)',
      exampleContext: 'She has just finished her homework.',
    },
    {
      situation: 'Durasi dari masa lalu sampai sekarang',
      exampleContext: 'I have lived here for five years.',
    },
    {
      situation: 'Aksi belum selesai (yet)',
      exampleContext: 'I haven\'t eaten yet.',
    },
  ],
  timeSignals: [
    'just',
    'already',
    'yet',
    'ever',
    'never',
    'since',
    'for',
    'recently',
    'lately',
    'so far',
  ],
  voices: [
    {
      title: 'Verbal Aktif',
      description: 'Subjek telah melakukan aksi (koneksi ke present).',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + have/has + V3 + O',
          formulaDetail: 'He/She/It → has | I/You/We/They → have',
          examples: [
            'I have finished the report.',
            'She has seen that movie.',
            'They have moved to a new city.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + have/has + not + V3 + O',
          formulaDetail: 'have not = haven\'t | has not = hasn\'t',
          examples: [
            'I haven\'t decided yet.',
            'He hasn\'t replied to my message.',
            'We haven\'t met before.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Have/Has + S + V3 + O?',
          examples: [
            'Have you ever been to London?',
            'Has she arrived yet?',
            'Have they finished?',
          ],
        },
      ],
    },
    {
      title: 'Verbal Pasif',
      description: 'Subjek telah menerima aksi.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + have/has + been + V3 (+ by agent)',
          examples: [
            'The work has been completed.',
            'The email has been sent.',
            'All tickets have been sold.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + have/has + not + been + V3',
          examples: [
            'The problem hasn\'t been solved yet.',
            'The form hasn\'t been submitted.',
            'The changes haven\'t been approved.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Have/Has + S + been + V3?',
          examples: [
            'Has the package been delivered?',
            'Have the results been published?',
            'Has it been confirmed?',
          ],
        },
      ],
    },
    {
      title: 'Non Verbal',
      description: 'Pola have/has + been + complement.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + have/has + been + Adj/Noun/Prep phrase',
          examples: [
            'I have been busy lately.',
            'She has been a teacher for ten years.',
            'They have been at the office since morning.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + have/has + not + been + Adj/Noun/Prep phrase',
          examples: [
            'I haven\'t been well recently.',
            'He hasn\'t been home all day.',
            'We haven\'t been friends for long.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Have/Has + S + been + Adj/Noun/Prep phrase?',
          examples: [
            'Have you been okay?',
            'Has she been here before?',
            'Have they been happy?',
          ],
        },
      ],
    },
  ],
  speakingTips: [
    '"Have you ever...?" sangat berguna untuk memulai percakapan: "Have you ever tried sushi?"',
    'since + titik waktu: "since 2020" | for + durasi: "for three years"',
    'yet di akhir kalimat negatif/pertanyaan: "I haven\'t finished **yet**." / "Has she arrived **yet**?"',
  ],
  commonMistakes: [
    '❌ I have went → ✅ I have **gone** (V3, bukan V2)',
    '❌ She has finish → ✅ She has **finished** (V3)',
    '❌ I have seen him yesterday → ✅ I **saw** him yesterday (waktu pasti → past simple)',
  ],
}
