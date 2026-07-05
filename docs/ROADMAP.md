# Roadmap — Grammar Speaking Reference

Dokumen ini mencatat fitur pengembangan lanjutan (Fase 2+) setelah MVP referensi statis selesai.

## Status Saat Ini (MVP / Fase 1)

- [x] 5 tenses: Present Simple, Past Simple, Future Simple, Present Continuous, Present Perfect
- [x] Rumus verbal aktif, pasif, dan non-verbal per tense
- [x] Penjelasan kapan dipakai + time signals
- [x] Speaking tips & common mistakes per tense
- [x] Halaman Legend (S, V1, V2, V3, dll.)
- [x] Halaman Compare (Present Simple vs Present Continuous)
- [x] Mobile-first layout + bottom navigation
- [x] Deploy-ready untuk Vercel (SPA rewrite)

---

## Fase 2 — Fitur Interaktif

### 1. Sentence Builder

**Tujuan:** User pilih tense + voice + polarity → app susun template kalimat dengan slot kosong.

**Spesifikasi awal:**
- Dropdown: tense, voice (aktif/pasif/non-verbal), polarity (positif/negatif/pertanyaan)
- Output: template rumus dengan highlight slot (`I ___ (V1) ___ every day.`)
- Optional: input subject/verb/object → preview kalimat lengkap
- Data source: reuse `src/data/tenses/` + `SentencePattern`

**Komponen baru:** `SentenceBuilderView.vue`, `composables/useSentenceBuilder.ts`

---

### 2. Quick Lookup (Time Signal Search)

**Tujuan:** User ketik keyword ("yesterday", "already", "now") → app suggest tense mana.

**Spesifikasi awal:**
- Search bar di header atau halaman `/lookup`
- Index dari `timeSignals[]` di setiap tense
- Hasil: list tense yang match + link ke detail
- Bonus: fuzzy match untuk typo ringan

**Komponen baru:** `LookupView.vue`, `composables/useTimeSignalLookup.ts`

---

### 3. Speaking Drill Cards

**Tujuan:** Mode flashcard — situasi → tebak tense → reveal rumus.

**Spesifikasi awal:**
- Kartu menampilkan situasi/contoh konteks (dari `usage[]`)
- User tap "Reveal" → tampilkan tense + rumus singkat
- Shuffle mode, progress lokal (localStorage)
- Bisa filter per tense

**Komponen baru:** `DrillView.vue`, `components/drill/FlashCard.vue`

---

## Fase 3 — Pengalaman & Aksesibilitas

### 4. Bookmark / Favorit

- Simpan tense favorit di localStorage
- Pin di home atau shortcut di bottom nav
- Komponen: `composables/useBookmarks.ts`

### 5. Offline PWA

- Service worker via Vite PWA plugin (`vite-plugin-pwa`)
- Cache static assets + data tenses
- Manifest untuk "Add to Home Screen" di HP

### 6. Audio Contoh (Text-to-Speech)

- Tombol play di setiap contoh kalimat
- Web Speech API (`speechSynthesis`)
- Fallback graceful jika browser tidak support

### 7. Dark Mode Toggle Manual

- MVP sudah support `prefers-color-scheme`
- Tambah toggle manual di header + persist preference

---

## Fase 4 — Perluasan Konten

### 8. Tenses Tambahan

Prioritas suggested:
1. Past Continuous
2. Present Perfect Continuous
3. Past Perfect
4. Future Continuous
5. Going to (future plans)

Pattern data: copy struktur `src/data/tenses/present-simple.ts`.

### 9. Compare Pages Lain

- Past Simple vs Present Perfect (sering bingung: "I saw" vs "I have seen")
- Future Simple vs Going to
- Template: reuse `ComparePage` type + `CompareView.vue`

### 10. Stative Verbs Reference

- Halaman khusus daftar verb yang jarang dipakai continuous
- Link dari Present Continuous common mistakes

---

## Catatan Teknis

| Area | Rekomendasi |
|------|-------------|
| State | Pinia jika fitur interaktif bertambah |
| Testing | Vitest + Vue Test Utils untuk composables |
| Analytics | Vercel Analytics (optional, privacy-friendly) |
| i18n | Vue I18n jika nanti perlu English UI |

---

## Prioritas Implementasi (Rekomendasi)

1. **Quick Lookup** — impact tinggi, effort rendah
2. **Sentence Builder** — core value untuk speaking practice
3. **PWA offline** — berguna saat latihan tanpa internet
4. **Speaking Drill Cards** — engagement & retention
5. **Expand tenses** — setelah UX interaktif stabil
