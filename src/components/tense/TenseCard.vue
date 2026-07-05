<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Chip from '../common/Chip.vue'
import type { Tense } from '../../types/grammar'
import { tenseColorMap } from '../../data/tenses'

defineProps<{
  tense: Tense
}>()
</script>

<template>
  <RouterLink
    :to="`/tense/${tense.slug}`"
    class="tense-card"
    :style="{ '--tense-color': tenseColorMap[tense.id] }"
  >
    <div class="card-accent" />
    <div class="card-body">
      <div class="card-header">
        <h3>{{ tense.name }}</h3>
        <span class="name-id">{{ tense.nameId }}</span>
      </div>
      <p class="hint">{{ tense.shortHint }}</p>
      <div class="preview-chips">
        <Chip
          v-for="signal in tense.timeSignals.slice(0, 3)"
          :key="signal"
          :label="signal"
          :color="`color-mix(in srgb, ${tenseColorMap[tense.id]} 15%, var(--color-surface))`"
        />
      </div>
    </div>
    <span class="arrow" aria-hidden="true">→</span>
  </RouterLink>
</template>

<style scoped>
.tense-card {
  display: flex;
  align-items: stretch;
  gap: var(--space-md);
  padding: var(--space-md);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.15s, transform 0.15s;
}

.tense-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
  text-decoration: none;
}

.card-accent {
  width: 4px;
  flex-shrink: 0;
  border-radius: 999px;
  background: var(--tense-color);
}

.card-body {
  flex: 1;
  min-width: 0;
}

.card-header h3 {
  font-size: 1rem;
  font-weight: 700;
}

.name-id {
  display: block;
  font-size: 0.8rem;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.hint {
  margin-top: var(--space-sm);
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.preview-chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-top: var(--space-sm);
}

.arrow {
  align-self: center;
  font-size: 1.1rem;
  color: var(--tense-color);
  flex-shrink: 0;
}
</style>
