import type { Tense } from '../../types/grammar'

export const presentContinuous: Tense = {
  id: 'present-continuous',
  slug: 'present-continuous',
  name: 'Present Continuous',
  nameId: 'Present Continuous (Sedang Berlangsung)',
  shortHint: 'Aksi yang sedang berlangsung sekarang atau rencana dekat',
  usage: [
    {
      situation: 'Sedang berlangsung saat ini',
      exampleContext: 'I am studying right now.',
    },
    {
      situation: 'Perubahan sementara (bukan kebiasaan)',
      exampleContext: 'She is staying with her parents this week.',
    },
    {
      situation: 'Rencana personal yang sudah dijadwalkan',
      exampleContext: 'We are meeting them tomorrow.',
    },
    {
      situation: 'Situasi yang berkembang / trend',
      exampleContext: 'More people are working from home.',
    },
  ],
  timeSignals: [
    'now',
    'right now',
    'at the moment',
    'currently',
    'today',
    'this week',
    'these days',
    'look! / listen!',
  ],
  voices: [
    {
      title: 'Verbal Aktif',
      description: 'Subjek sedang melakukan aksi.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + am/is/are + V-ing + O',
          formulaDetail: 'I→am | He/She/It→is | You/We/They→are',
          examples: [
            'I am reading a book.',
            'She is cooking dinner.',
            'They are playing outside.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + am/is/are + not + V-ing + O',
          examples: [
            'I am not sleeping.',
            'He isn\'t working today.',
            'We aren\'t going out tonight.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Am/Is/Are + S + V-ing + O?',
          examples: [
            'Are you listening?',
            'Is he coming with us?',
            'What are they doing?',
          ],
        },
      ],
    },
    {
      title: 'Verbal Pasif',
      description: 'Subjek sedang menerima aksi (jarang di speaking, tapi penting dipahami).',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + am/is/are + being + V3 (+ by agent)',
          examples: [
            'The road is being repaired.',
            'Dinner is being prepared.',
            'The documents are being reviewed.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + am/is/are + not + being + V3',
          examples: [
            'The issue is not being addressed.',
            'He isn\'t being told the truth.',
            'Changes aren\'t being made yet.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Am/Is/Are + S + being + V3?',
          examples: [
            'Is the package being shipped today?',
            'Are the rules being followed?',
            'Is he being watched?',
          ],
        },
      ],
    },
    {
      title: 'Non Verbal',
      description: 'Pola am/is/are + adjective (keadaan sementara) — bukan aksi.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + am/is/are + Adj',
          formulaDetail: 'Untuk keadaan sementara: "I am feeling tired" vs "I feel tired"',
          examples: [
            'I am feeling great today.',
            'She is being nice to everyone.',
            'They are getting better at English.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + am/is/are + not + Adj',
          examples: [
            'I am not feeling well.',
            'He isn\'t being helpful.',
            'Things aren\'t getting easier.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Am/Is/Are + S + Adj?',
          examples: [
            'Are you feeling okay?',
            'Is she being serious?',
            'Are they getting along?',
          ],
        },
      ],
    },
  ],
  speakingTips: [
    'Kontraksi natural: I\'m, she\'s, they\'re — "I\'m working" lebih natural dari "I am working" saat speaking.',
    'Stative verbs (know, like, want, believe) jarang pakai continuous — pakai present simple.',
    'Untuk rencana dekat: "I\'m meeting John tomorrow" = sudah dijadwalkan.',
  ],
  commonMistakes: [
    '❌ I am knowing him → ✅ I **know** him (stative verb)',
    '❌ She is go to school → ✅ She **is going** to school',
    '❌ Are you work now? → ✅ Are you **working** now?',
  ],
}
