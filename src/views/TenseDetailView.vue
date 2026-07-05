<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import FormattedText from '../components/common/FormattedText.vue'
import SectionTitle from '../components/common/SectionTitle.vue'
import UsageSection from '../components/tense/UsageSection.vue'
import TimeSignalChips from '../components/tense/TimeSignalChips.vue'
import VoiceTabs from '../components/tense/VoiceTabs.vue'
import { useTenseFromRoute } from '../composables/useTense'
import { tenseColorMap } from '../data/tenses'

const { tense } = useTenseFromRoute()

const tenseColor = computed(() =>
  tense.value ? tenseColorMap[tense.value.id] : 'var(--color-accent)',
)
</script>

<template>
  <div
    v-if="tense"
    class="page tense-detail"
    :style="{ '--tense-color': tenseColor }"
  >
    <header class="tense-header">
      <span class="tense-badge">{{ tense.nameId }}</span>
      <h1>{{ tense.name }}</h1>
      <p class="tense-hint">{{ tense.shortHint }}</p>
    </header>

    <section class="section card">
      <SectionTitle title="Kapan Dipakai" />
      <UsageSection :items="tense.usage" />
    </section>

    <section class="section card">
      <SectionTitle title="Time Signals" subtitle="Kata/frasa penanda waktu — scan cepat saat speaking" />
      <TimeSignalChips :signals="tense.timeSignals" :color="tenseColor" />
    </section>

    <section class="section card">
      <SectionTitle
        title="Rumus"
        subtitle="Verbal Aktif | Verbal Pasif | Non Verbal — Positif, Negatif, Pertanyaan"
      />
      <VoiceTabs :voices="tense.voices" />
    </section>

    <section v-if="tense.speakingTips?.length" class="section card">
      <SectionTitle title="Speaking Tips" subtitle="Tips praktis untuk percakapan sehari-hari" />
      <ul class="tips-list">
        <li v-for="(tip, i) in tense.speakingTips" :key="i"><FormattedText :text="tip" /></li>
      </ul>
    </section>

    <section v-if="tense.commonMistakes?.length" class="section card">
      <SectionTitle title="Kesalahan Umum" subtitle="Hindari error ini saat speaking" />
      <ul class="alert-list">
        <li v-for="(mistake, i) in tense.commonMistakes" :key="i"><FormattedText :text="mistake" /></li>
      </ul>
    </section>
  </div>

  <div v-else class="page not-found">
    <h1>Tense tidak ditemukan</h1>
    <p class="muted">Slug yang diminta tidak ada dalam daftar tense.</p>
    <RouterLink to="/">← Kembali ke Home</RouterLink>
  </div>
</template>

<style scoped>
.tense-header {
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 3px solid var(--tense-color);
}

.tense-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--tense-color);
  background: color-mix(in srgb, var(--tense-color) 12%, var(--color-surface));
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  margin-bottom: var(--space-sm);
}

.tense-header h1 {
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.tense-hint {
  margin-top: var(--space-sm);
  font-size: 0.95rem;
  color: var(--color-text-muted);
}
</style>
