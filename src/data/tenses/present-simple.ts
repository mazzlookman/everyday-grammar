import type { Tense } from '../../types/grammar'

export const presentSimple: Tense = {
  id: 'present-simple',
  slug: 'present-simple',
  name: 'Present Simple',
  nameId: 'Present Tense (Sekarang)',
  shortHint: 'Kebiasaan, fakta, dan rutinitas sehari-hari',
  usage: [
    {
      situation: 'Kebiasaan / rutinitas',
      exampleContext: 'I usually wake up at 6.',
    },
    {
      situation: 'Fakta umum / kebenaran',
      exampleContext: 'Water boils at 100°C.',
    },
    {
      situation: 'Jadwal tetap (transport, acara)',
      exampleContext: 'The bus leaves at 7:30.',
    },
    {
      situation: 'Instruksi / petunjuk',
      exampleContext: 'Mix the flour and add water.',
    },
  ],
  timeSignals: [
    'always',
    'usually',
    'often',
    'sometimes',
    'never',
    'every day',
    'every week',
    'on Mondays',
    'once a week',
  ],
  voices: [
    {
      title: 'Verbal Aktif',
      description: 'Subjek melakukan aksi secara langsung.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + V1(s/es) + O',
          formulaDetail: 'He/She/It → tambahkan -s/-es pada V1',
          examples: [
            'I work every day.',
            'She works at a bank.',
            'They play football on weekends.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + do/does + not + V1 + O',
          formulaDetail: 'He/She/It → does not (doesn\'t)',
          examples: [
            'I do not like spicy food.',
            'She doesn\'t watch TV much.',
            'We don\'t live here.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Do/Does + S + V1 + O?',
          examples: [
            'Do you speak English?',
            'Does he know the answer?',
            'Do they work together?',
          ],
        },
      ],
    },
    {
      title: 'Verbal Pasif',
      description: 'Subjek menerima aksi; fokus pada objek, bukan pelaku.',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + am/is/are + V3 (+ by agent)',
          examples: [
            'English is spoken worldwide.',
            'The report is written every month.',
            'Letters are delivered daily.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + am/is/are + not + V3',
          examples: [
            'This room is not used often.',
            'The door isn\'t locked at night.',
            'Rules aren\'t broken here.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Am/Is/Are + S + V3?',
          examples: [
            'Is the meeting held today?',
            'Are these products made locally?',
            'Is the form filled out correctly?',
          ],
        },
      ],
    },
    {
      title: 'Non Verbal',
      description: 'Pola be + complement (adjective/noun/prepositional phrase).',
      patterns: [
        {
          label: 'Positif',
          formula: 'S + am/is/are + Adj/Noun/Prep phrase',
          examples: [
            'I am happy today.',
            'She is a doctor.',
            'They are at home.',
          ],
        },
        {
          label: 'Negatif',
          formula: 'S + am/is/are + not + Adj/Noun/Prep phrase',
          examples: [
            'He is not ready yet.',
            'We aren\'t students.',
            'It isn\'t on the table.',
          ],
        },
        {
          label: 'Pertanyaan',
          formula: 'Am/Is/Are + S + Adj/Noun/Prep phrase?',
          examples: [
            'Are you tired?',
            'Is she your sister?',
            'Are they in the office?',
          ],
        },
      ],
    },
  ],
  speakingTips: [
    'Untuk he/she/it, ingat tambahkan -s pada verb: "She work**s**", bukan "She work".',
    'Pakai do/does untuk negatif & pertanyaan — verb tetap V1: "Does he **go**?"',
    'Time signal seperti "always" atau "usually" biasanya di tengah kalimat: "I **usually** eat rice."',
  ],
  commonMistakes: [
    '❌ He go to school → ✅ He **goes** to school',
    '❌ Does she works? → ✅ Does she **work**?',
    '❌ I am go every day → ✅ I **go** every day (bukan continuous untuk kebiasaan)',
  ],
}
