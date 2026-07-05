<script setup lang="ts">
import Chip from '../common/Chip.vue'

defineProps<{
  signals: string[]
  color?: string
}>()
</script>

<template>
  <div class="time-signals">
    <Chip
      v-for="signal in signals"
      :key="signal"
      :label="signal"
      :color="color ? `color-mix(in srgb, ${color} 15%, var(--color-surface))` : undefined"
    />
  </div>
</template>

<style scoped>
.time-signals {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: var(--space-xs);
}

@media (max-width: 480px) {
  .time-signals {
    flex-wrap: nowrap;
  }
}
</style>
