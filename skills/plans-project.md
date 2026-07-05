---
name: Grammar Speaking Docs
overview: Rancangan aplikasi referensi grammar berbasis Vue 3 + TypeScript + Vite untuk belajar speaking, fokus 5 tenses dengan rumus verbal aktif/pasif/non-verbal, penjelasan pemakaian, dan time signal — deploy ke Vercel. MVP statis; fitur interaktif didokumentasikan untuk fase berikutnya.
todos:
  - id: scaffold
    content: Scaffold Vite + Vue 3 + TypeScript + Vue Router + struktur folder
    status: in_progress
  - id: types-data
    content: Buat types/grammar.ts dan isi data 5 tenses (aktif/pasif/non-verbal + usage + time signals)
    status: pending
  - id: components
    content: Bangun komponen FormulaBlock, TimeSignalChips, UsageSection, TenseCard, layout
    status: pending
  - id: views
    content: Implement HomeView, TenseDetailView, LegendView (+ optional CompareView)
    status: pending
  - id: styling
    content: Mobile-first styling dengan color coding per tense dan formula highlight
    status: pending
  - id: roadmap-docs
    content: Tulis docs/ROADMAP.md untuk fitur interaktif fase 2+
    status: pending
  - id: deploy
    content: Setup vercel.json dan deploy ke Vercel
    status: pending
isProject: false
---

# Rancangan: Grammar Speaking Reference (Vue + TS + Vite)

## Tujuan Produk

Aplikasi web **quick-reference** yang bisa dibuka saat speaking/practice — bukan kursus panjang. Pengguna bingung merangkai kalimat → buka halaman tense yang relevan → lihat rumus + contoh + kapan dipakai dalam hitungan detik.

**Prinsip UX untuk speaking:**
- Satu layar = satu tense (scroll minimal)
- Rumus ditampilkan sebagai **template slot** (`Subject + V2 + Object`) bukan paragraf panjang
- Contoh kalimat **pendek & situasional** (daily conversation)
- Time signal sebagai **chip/tag** yang bisa discan cepat
- Mobile-first (sering dipakai di HP saat latihan)

---

## Stack & Deployment

| Layer | Pilihan |
|-------|---------|
| Framework | Vue 3 (Composition API + `<script setup>`) |
| Language | TypeScript |
| Build | Vite |
| Routing | Vue Router (history mode) |
| Styling | CSS scoped + CSS variables (tanpa UI library berat di MVP) |
| Deploy | Vercel (static SPA, zero config) |

```mermaid
flowchart LR
  dev[Developer] --> vite[Vite Build]
  vite --> dist[dist static]
  dist --> vercel[Vercel CDN]
  user[User HP/Desktop] --> vercel
```

**Vercel config** (rencana): `vercel.json` dengan rewrite `/* → /index.html` untuk SPA routing.

---

## Struktur Proyek (Rencana Folder)

```
grammar/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── vercel.json
├── package.json
├── public/
│   └── favicon.svg
├── docs/                          # Pengembangan lanjutan (bukan kode MVP)
│   └── ROADMAP.md                 # Fitur interaktif fase 2+
└── src/
    ├── main.ts
    ├── App.vue
    ├── router/
    │   └── index.ts
    ├── types/
    │   └── grammar.ts             # TypeScript interfaces konten
    ├── data/
    │   └── tenses/
    │       ├── index.ts             # Aggregator 5 tenses
    │       ├── present-simple.ts
    │       ├── past-simple.ts
    │       ├── future-simple.ts
    │       ├── present-continuous.ts
    │       └── present-perfect.ts
    ├── composables/
    │   └── useTense.ts              # Helper ambil tense by slug
    ├── components/
    │   ├── layout/
    │   │   ├── AppHeader.vue
    │   │   └── AppNav.vue
    │   ├── tense/
    │   │   ├── TenseCard.vue        # Card di home
    │   │   ├── FormulaBlock.vue     # Render rumus aktif/pasif/non-verbal
    │   │   ├── UsageSection.vue     # Kapan dipakai
    │   │   ├── TimeSignalChips.vue  # Tag time signal
    │   │   └── ExampleList.vue      # Contoh kalimat situasional
    │   └── common/
    │       ├── Chip.vue
    │       └── SectionTitle.vue
    ├── views/
    │   ├── HomeView.vue             # Daftar 5 tenses
    │   └── TenseDetailView.vue      # Detail satu tense
    └── assets/
        └── styles/
            ├── variables.css        # Warna, spacing, font
            └── base.css
```

**Alasan data-driven:** Semua konten grammar disimpan sebagai TypeScript objects (bukan hardcode di template). Memudahkan review konten, menambah tense nanti, dan nanti bisa di-feed ke fitur interaktif.

---

## Model Data Konten

File [`src/types/grammar.ts`](src/types/grammar.ts) — struktur inti:

```typescript
interface SentencePattern {
  label: string           // "Positif", "Negatif", "Pertanyaan"
  formula: string         // "S + V1(s/es) + O"
  formulaDetail?: string  // Penjelasan singkat slot (V1 = verb base)
  examples: string[]      // ["I work every day.", "She works at a bank."]
}

interface VoiceSection {
  title: string           // "Verbal Aktif" | "Verbal Pasif" | "Non Verbal"
  description: string     // 1-2 kalimat penjelasan
  patterns: SentencePattern[]
}

interface Tense {
  id: string              // "present-simple"
  slug: string
  name: string            // "Present Simple"
  nameId: string          // "Present Tense (Sekarang)"
  shortHint: string       // Satu baris untuk card home
  voices: VoiceSection[]  // [aktif, pasif, non-verbal]
  usage: UsageItem[]      // Kapan dipakai
  timeSignals: string[]   // Chip tags
  speakingTips?: string[] // Tips speaking khusus tense ini
  commonMistakes?: string[] // Optional, sangat membantu speaking
}

interface UsageItem {
  situation: string       // "Kebiasaan / rutinitas"
  exampleContext: string  // "I usually wake up at 6."
}
```

---

## Konten 5 Tenses (Blueprint)

Setiap tense punya **3 blok rumus** + usage + time signals. Ringkasan isi rencana:

### 1. Present Simple
- **Verbal Aktif:** S + V1 / S + do/does + not + V1 / Do/Does + S + V1?
- **Verbal Pasif:** S + am/is/are + V3 / S + am/is/are + not + V3 / Am/Is/Are + S + V3?
- **Non Verbal:** S + am/is/are + Adj/Noun / negatif & pertanyaan serupa
- **Usage:** kebiasaan, fakta umum, jadwal tetap, instruksi
- **Time signals:** always, usually, often, sometimes, never, every day, on Mondays

### 2. Past Simple
- **Verbal Aktif:** S + V2 / S + did + not + V1 / Did + S + V1?
- **Verbal Pasif:** S + was/were + V3
- **Non Verbal:** S + was/were + Adj/Noun
- **Usage:** aksi selesai di masa lalu, cerita berurutan
- **Time signals:** yesterday, last week, ago, in 2020, when I was young

### 3. Future Simple
- **Verbal Aktif:** S + will + V1 / S + will + not + V1 / Will + S + V1?
- **Verbal Pasif:** S + will + be + V3
- **Non Verbal:** S + will + be + Adj/Noun
- **Usage:** prediksi, keputusan spontan, janji
- **Time signals:** tomorrow, next week, soon, in the future, probably

### 4. Present Continuous
- **Verbal Aktif:** S + am/is/are + V-ing
- **Verbal Pasif:** S + am/is/are + being + V3
- **Non Verbal:** S + am/is/are + being + Adj (jarang; catat sebagai catatan) + fokus non-verbal: S + am/is/are + V-ing vs S + am/is/are + Adj
- **Usage:** aksi sedang berlangsung sekarang, rencana dekat, perubahan sementara
- **Time signals:** now, right now, at the moment, currently, today (konteks sedang berlangsung)

### 5. Present Perfect
- **Verbal Aktif:** S + have/has + V3
- **Verbal Pasif:** S + have/has + been + V3
- **Non Verbal:** S + have/has + been + Adj/Noun
- **Usage:** pengalaman (ever/never), hasil masa lalu di masa now, aksi baru selesai
- **Time signals:** just, already, yet, ever, never, since, for, recently

> **Catatan pedagogis:** Blok "Non Verbal" di setiap tense fokus pada pola **be + complement** (adjective/noun/prepositional phrase), bukan kalimat tanpa verb sama sekali — konsisten dengan terminologi grammar Indonesia.

---

## Halaman & Alur Navigasi

```mermaid
flowchart TD
  home[HomeView] -->|"tap card"| detail[TenseDetailView]
  home --> nav[AppNav sidebar/bottom]
  detail --> nav
  nav --> home
```

### HomeView
- Judul: "Grammar Quick Reference"
- Subtitle: "Referensi cepat untuk merangkai kalimat saat speaking"
- 5 card (`TenseCard`) berisi: nama tense, `shortHint`, 2-3 time signal preview
- Urutan disarankan: Present Simple → Past Simple → Future Simple → Present Continuous → Present Perfect (simple dulu, progressive/perfect belakangan)

### TenseDetailView
Urutan section (dari atas ke bawah, optimized for scanning):

1. **Header** — nama tense + one-liner
2. **Kapan Dipakai** (`UsageSection`) — bullet situasi + mini contoh konteks
3. **Time Signals** (`TimeSignalChips`) — chips horizontal scroll di mobile
4. **Rumus** — 3 accordion/tab: Verbal Aktif | Verbal Pasif | Non Verbal
   - Tiap tab: Positif / Negatif / Pertanyaan dengan `FormulaBlock`
5. **Contoh Kalimat** — grouped by voice type, kalimat pendek daily life
6. **Speaking Tips** (jika ada) — 2-3 tips praktis
7. **Kesalahan Umum** (optional) — singkat, fokus speaking

---

## Desain Visual (MVP)

- **Font:** system-ui (cepat load, readable di mobile)
- **Layout:** max-width ~720px, centered — optimal untuk reference reading
- **Color coding per tense** (CSS variable per tense id):
  - Present Simple: teal
  - Past Simple: amber
  - Future Simple: blue
  - Present Continuous: green
  - Present Perfect: purple
- **Formula styling:** monospace slot tokens (`S`, `V1`, `V2`, `V3`) dengan background highlight
- **Dark mode:** CSS variables, toggle di header (opsional MVP — bisa fase 1.1)
- **Bahasa:** UI & penjelasan **Indonesia**; contoh kalimat **English**

---

## Rekomendasi Fitur Tambahan

### Masuk MVP (statis, tanpa interaksi kompleks)
| Fitur | Alasan untuk speaking |
|-------|----------------------|
| **Speaking Tips per tense** | Bridge antara grammar book dan percakapan nyata |
| **Common Mistakes** | Hindari error saat speaking under pressure |
| **Quick Compare box** | Present Simple vs Continuous side-by-side (1 section di home atau halaman terpisah) — sering bingung saat speaking |
| **Irumus slot legend** | Halaman kecil `/legend` menjelaskan S, V1, V2, V3, O — sekali baca, referensi selamanya |

### Dokumentasi di [`docs/ROADMAP.md`](docs/ROADMAP.md) — Fase 2+
| Fitur | Deskripsi |
|-------|-----------|
| **Sentence Builder** | User pilih tense + voice + polarity → app susun template + highlight slot kosong |
| **Quick Lookup** | Input keyword ("yesterday", "already") → suggest tense mana |
| **Speaking Drill Cards** | Flashcard mode: situasi → user tebak tense → reveal rumus |
| **Bookmark / Favorit** | Simpan tense yang sering dipakai |
| **Offline PWA** | Service worker agar bisa dipakai tanpa internet saat latihan |
| **Audio contoh** | Text-to-speech untuk contoh kalimat (Web Speech API) |
| **Expand tenses** | Past Continuous, Present Perfect Continuous, dll. |

---

## Routing (Rencana)

| Path | View |
|------|------|
| `/` | HomeView |
| `/tense/:slug` | TenseDetailView |
| `/legend` | LegendView (slot S, V1, V2, V3) |
| `/compare/present-simple-vs-continuous` | CompareView (optional MVP) |

---

## Vercel Deployment

1. Connect repo GitHub ke Vercel
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`
5. [`vercel.json`](vercel.json):
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Tidak perlu backend — pure static site, gratis tier Vercel cukup.

---

## Urutan Implementasi (Setelah Rancangan Disetujui)

1. Scaffold Vite + Vue + TS + Vue Router
2. Definisikan types + isi data 5 tenses (Present Simple dulu sebagai template)
3. Bangun komponen `FormulaBlock`, `TimeSignalChips`, layout
4. HomeView + TenseDetailView
5. Halaman `/legend` + optional compare page
6. Polish styling mobile-first
7. Tulis `docs/ROADMAP.md`
8. Deploy Vercel + verifikasi routing SPA

---

## Risiko & Mitigasi

| Risiko | Mitigasi |
|--------|----------|
| Konten grammar terlalu panjang → tidak "quick" | Batasi 3-5 contoh per pattern; tips max 3 bullet |
| Passive voice jarang dipakai speaking | Tetap sertakan (permintaan user) tapi visual secondary (tab terakhir / collapsed default) |
| Bingung V1/V2/V3 | Halaman legend + tooltip di formula pertama kali |
