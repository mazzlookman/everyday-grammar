import type { ComparePage } from '../../types/grammar'

export const presentSimpleVsContinuous: ComparePage = {
  title: 'Present Simple vs Present Continuous',
  subtitle: 'Perbedaan paling sering muncul saat speaking — baca cepat sebelum merangkai kalimat.',
  leftTenseSlug: 'present-simple',
  rightTenseSlug: 'present-continuous',
  rows: [
    {
      aspect: 'Fokus waktu',
      left: 'Kebiasaan, fakta, rutinitas',
      right: 'Sedang berlangsung sekarang',
    },
    {
      aspect: 'Rumus aktif (+)',
      left: 'S + V1(s/es) + O',
      right: 'S + am/is/are + V-ing + O',
    },
    {
      aspect: 'Time signal',
      left: 'always, usually, every day',
      right: 'now, right now, at the moment',
    },
    {
      aspect: 'Stative verbs',
      left: 'Dipakai normal: know, like, want',
      right: 'Jarang dipakai continuous: ❌ I am knowing',
    },
    {
      aspect: 'Contoh situasi',
      left: 'I work from home.',
      right: 'I am working from home right now.',
    },
  ],
  quickExamples: [
    {
      label: 'Kebiasaan vs sedang berlangsung',
      left: 'She drinks coffee every morning.',
      right: 'She is drinking coffee right now.',
    },
    {
      label: 'Fakta vs aksi sementara',
      left: 'He lives in Jakarta.',
      right: 'He is staying with his friend this week.',
    },
    {
      label: 'Jadwal vs rencana dekat',
      left: 'The train leaves at 8.',
      right: 'I am meeting her tomorrow.',
    },
  ],
}
