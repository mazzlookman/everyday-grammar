<script setup lang="ts">
defineProps<{
  label: string
  color?: string
}>()
</script>

<template>
  <span
    class="chip"
    :style="color ? { '--chip-color': color } : undefined"
  >
    {{ label }}
  </span>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 500;
  background: var(--chip-color, var(--color-chip-bg));
  color: var(--color-chip-text);
  white-space: nowrap;
  border: 1px solid color-mix(in srgb, var(--chip-color, var(--color-chip-bg)) 70%, var(--color-border));
}
</style>
