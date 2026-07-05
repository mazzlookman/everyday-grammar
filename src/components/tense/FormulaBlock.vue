<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  formula: string
  formulaDetail?: string
  label: string
  examples: string[]
}>()

const TOKEN_PATTERN = /\b(S|O|V1|V2|V3|V-ing|Adj|Noun|Prep phrase|by agent)\b/g

const formattedFormula = computed(() => {
  return props.formula.replace(TOKEN_PATTERN, (match) => `<span class="token">${match}</span>`)
})
</script>

<template>
  <div class="formula-block">
    <div class="formula-header">
      <span class="pattern-label">{{ label }}</span>
    </div>
    <p class="formula" v-html="formattedFormula" />
    <p v-if="formulaDetail" class="formula-detail">{{ formulaDetail }}</p>
    <ul v-if="examples.length" class="examples">
      <li v-for="(example, i) in examples" :key="i">{{ example }}</li>
    </ul>
  </div>
</template>

<style scoped>
.formula-block {
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.formula-header {
  margin-bottom: var(--space-sm);
}

.pattern-label {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--tense-color, var(--color-accent));
}

.formula {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  font-weight: 600;
  padding: var(--space-sm) var(--space-md);
  background: var(--color-formula-bg);
  border-radius: var(--radius-sm);
  margin: 0;
  line-height: 1.8;
  word-break: break-word;
}

.formula :deep(.token) {
  display: inline-block;
  padding: 0.05rem 0.35rem;
  margin: 0 1px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--tense-color, var(--color-formula-token)) 18%, var(--color-formula-bg));
  color: var(--tense-color, var(--color-formula-token));
  font-weight: 700;
}

.formula-detail {
  margin-top: var(--space-sm);
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.examples {
  margin-top: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.examples li {
  font-size: 0.9rem;
  padding-left: 1rem;
  position: relative;
  color: var(--color-text);
}

.examples li::before {
  content: '"';
  position: absolute;
  left: 0;
  color: var(--color-text-muted);
  font-style: italic;
}
</style>
