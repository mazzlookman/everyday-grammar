import type { Tense } from '../../types/grammar'

export const futureSimple: Tense = {
  id: 'future-simple',
  slug: 'future-simple',
  name: 'Future Simple',
  nameId: 'Future Tense (Masa Depan)',
  shortHint: 'Prediksi, keputusan spontan, dan janji',
  usage: [
    {
      situation: 'Prediksi / perkiraan',
      exampleContext: 'It will rain tomorrow.',
    },
    {
      situation: 'Keputusan spontan (saat speaking)',
      exampleContext: 'I\'ll help you with that.',
    },
    {
      situation: 'Janji / komitmen',
      exampleContext: 'I will call you tonight.',
    },
    {
      situation: 'Offering / menawarkan bantuan',
      exampleContext: 'I\'ll carry your bag.',
    },
  ],
  timeSignals: [
    'tomorrow',
    'next week',
    'next month',
    'next year',
    'soon',
    'in the future',
    'probably',
    'maybe',
    'later',
  ],
  voices: [
    {
      title: 'Verbal Aktif',
      description: 'Subjek akan melakukan aksi di masa depan.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + will + V1 + O',
          formulaDetail: 'will sering disingkat: I\'ll, we\'ll, they\'ll',
          examples: [
            'I will travel next month.',
            'She\'ll finish the report soon.',
            'They will join us later.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + will + not + V1 + O',
          formulaDetail: 'will not = won\'t',
          examples: [
            'I will not be late.',
            'He won\'t forget the meeting.',
            'We won\'t stay long.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Will + S + V1 + O?',
          examples: [
            'Will you come to the party?',
            'Will she accept the offer?',
            'Will it work?',
          ],
        },
      ],
    },
    {
      title: 'Verbal Pasif',
      description: 'Subjek akan menerima aksi di masa depan.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + will + be + V3 (+ by agent)',
          examples: [
            'The package will be delivered tomorrow.',
            'The results will be announced next week.',
            'The room will be cleaned before you arrive.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + will + not + be + V3',
          examples: [
            'The event will not be cancelled.',
            'The files won\'t be shared publicly.',
            'Payment won\'t be processed today.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Will + S + be + V3?',
          examples: [
            'Will the meeting be held online?',
            'Will the tickets be available soon?',
            'Will the project be finished on time?',
          ],
        },
      ],
    },
    {
      title: 'Non Verbal',
      description: 'Pola will + be + complement di masa depan.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + will + be + Adj/Noun/Prep phrase',
          examples: [
            'I will be ready in five minutes.',
            'She will be a manager next year.',
            'They will be at the airport.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + will + not + be + Adj/Noun/Prep phrase',
          examples: [
            'He will not be available today.',
            'We won\'t be late.',
            'It won\'t be easy.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Will + S + be + Adj/Noun/Prep phrase?',
          examples: [
            'Will you be free tonight?',
            'Will she be there?',
            'Will it be enough?',
          ],
        },
      ],
    },
  ],
  speakingTips: [
    'Saat speaking, "I\'ll" sangat natural untuk keputusan cepat: "Oh, I\'ll take the blue one."',
    'Untuk rencana yang sudah dijadwalkan, pertimbangkan "going to" atau present continuous — tapi will tetap OK untuk prediksi.',
    'Kontraksi won\'t (/woʊnt/) — hati-hati jangan tulis "will not" terlalu formal saat speaking casual.',
  ],
  commonMistakes: [
    '❌ I will to go → ✅ I will **go** (no "to" after will)',
    '❌ She wills come → ✅ She **will** come (will tidak berubah bentuk)',
    '❌ Will you coming? → ✅ Will you **come**?',
  ],
}
