<script setup lang="ts">
import type { UsageItem } from '../../types/grammar'

defineProps<{
  items: UsageItem[]
}>()
</script>

<template>
  <ul class="usage-list">
    <li v-for="(item, i) in items" :key="i" class="usage-item">
      <span class="situation">{{ item.situation }}</span>
      <span class="example">{{ item.exampleContext }}</span>
    </li>
  </ul>
</template>

<style scoped>
.usage-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.usage-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--space-sm) var(--space-md);
  border-left: 3px solid var(--tense-color, var(--color-accent));
  background: color-mix(in srgb, var(--tense-color, var(--color-accent)) 6%, var(--color-surface));
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.situation {
  font-size: 0.875rem;
  font-weight: 600;
}

.example {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  font-style: italic;
}
</style>
