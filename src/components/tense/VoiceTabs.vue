<script setup lang="ts">
import { ref } from 'vue'
import type { VoiceSection } from '../../types/grammar'
import FormulaBlock from './FormulaBlock.vue'

defineProps<{
  voices: VoiceSection[]
}>()

const activeTab = ref(0)
</script>

<template>
  <div class="voice-tabs">
    <div class="tab-list" role="tablist">
      <button
        v-for="(voice, index) in voices"
        :key="voice.title"
        role="tab"
        class="tab-btn"
        :class="{ active: activeTab === index, secondary: index > 0 }"
        :aria-selected="activeTab === index"
        @click="activeTab = index"
      >
        {{ voice.title }}
      </button>
    </div>

    <div
      v-for="(voice, index) in voices"
      v-show="activeTab === index"
      :key="voice.title"
      class="tab-panel"
      role="tabpanel"
    >
      <p class="voice-desc">{{ voice.description }}</p>
      <div class="patterns">
        <FormulaBlock
          v-for="pattern in voice.patterns"
          :key="pattern.label"
          :label="pattern.label"
          :formula="pattern.formula"
          :formula-detail="pattern.formulaDetail"
          :examples="pattern.examples"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.tab-list {
  display: flex;
  gap: var(--space-xs);
  margin-bottom: var(--space-md);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: var(--space-xs);
}

.tab-btn {
  flex-shrink: 0;
  padding: 0.5rem 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-muted);
  transition: all 0.15s;
}

.tab-btn.active {
  background: color-mix(in srgb, var(--tense-color, var(--color-accent)) 12%, var(--color-surface));
  border-color: var(--tense-color, var(--color-accent));
  color: var(--tense-color, var(--color-accent));
}

.tab-btn.secondary:not(.active) {
  opacity: 0.85;
}

.voice-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  margin-bottom: var(--space-md);
}

.patterns {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}
</style>
