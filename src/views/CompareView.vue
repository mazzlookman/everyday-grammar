<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '../components/common/SectionTitle.vue'
import { presentSimpleVsContinuous } from '../data/compare/present-simple-vs-continuous'
import { tenseColorMap } from '../data/tenses'

const compare = presentSimpleVsContinuous
const leftColor = tenseColorMap[compare.leftTenseSlug]
const rightColor = tenseColorMap[compare.rightTenseSlug]
</script>

<template>
  <div class="page compare-page">
    <header class="hero">
      <h1>{{ compare.title }}</h1>
      <p class="hero-sub">{{ compare.subtitle }}</p>
      <div class="tense-links">
        <RouterLink
          :to="`/tense/${compare.leftTenseSlug}`"
          class="tense-link"
          :style="{ '--link-color': leftColor }"
        >
          Present Simple →
        </RouterLink>
        <RouterLink
          :to="`/tense/${compare.rightTenseSlug}`"
          class="tense-link"
          :style="{ '--link-color': rightColor }"
        >
          Present Continuous →
        </RouterLink>
      </div>
    </header>

    <section class="section card">
      <SectionTitle title="Perbandingan Cepat" />
      <div class="compare-table">
        <div class="compare-header">
          <span class="col-aspect">Aspek</span>
          <span class="col-left" :style="{ color: leftColor }">Simple</span>
          <span class="col-right" :style="{ color: rightColor }">Continuous</span>
        </div>
        <div v-for="row in compare.rows" :key="row.aspect" class="compare-row">
          <span class="col-aspect">{{ row.aspect }}</span>
          <span class="col-left">{{ row.left }}</span>
          <span class="col-right">{{ row.right }}</span>
        </div>
      </div>
    </section>

    <section class="section card">
      <SectionTitle title="Contoh Berdampingan" />
      <div class="examples-compare">
        <article v-for="ex in compare.quickExamples" :key="ex.label" class="example-pair">
          <h3>{{ ex.label }}</h3>
          <div class="pair-row">
            <p class="pair-left" :style="{ borderColor: leftColor }">{{ ex.left }}</p>
            <p class="pair-right" :style="{ borderColor: rightColor }">{{ ex.right }}</p>
          </div>
        </article>
      </div>
    </section>

    <p class="back-link">
      <RouterLink to="/">← Kembali ke Home</RouterLink>
    </p>
  </div>
</template>

<style scoped>
.hero {
  margin-bottom: var(--space-lg);
}

.hero h1 {
  font-size: 1.3rem;
  font-weight: 800;
  line-height: 1.3;
}

.hero-sub {
  margin-top: var(--space-sm);
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.tense-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-top: var(--space-md);
}

.tense-link {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--link-color) 12%, var(--color-surface));
  color: var(--link-color);
  text-decoration: none;
}

.tense-link:hover {
  text-decoration: none;
  opacity: 0.9;
}

.compare-table {
  display: flex;
  flex-direction: column;
  gap: 1px;
  background: var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.compare-header,
.compare-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--color-surface);
  font-size: 0.8rem;
}

.compare-header {
  font-weight: 700;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.col-aspect {
  font-weight: 600;
  color: var(--color-text-muted);
}

.examples-compare {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.example-pair h3 {
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: var(--space-sm);
}

.pair-row {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.pair-left,
.pair-right {
  font-size: 0.875rem;
  font-style: italic;
  padding: var(--space-sm) var(--space-md);
  border-left: 3px solid;
  background: var(--color-formula-bg);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  margin: 0;
}

.back-link {
  margin-top: var(--space-lg);
  font-size: 0.9rem;
}

@media (max-width: 520px) {
  .compare-header,
  .compare-row {
    grid-template-columns: 1fr;
    gap: var(--space-xs);
  }

  .col-left,
  .col-right {
    padding-left: var(--space-sm);
  }
}
</style>
