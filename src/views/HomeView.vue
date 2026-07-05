<script setup lang="ts">
import { RouterLink } from 'vue-router'
import TenseCard from '../components/tense/TenseCard.vue'
import SectionTitle from '../components/common/SectionTitle.vue'
import { tenses } from '../data/tenses'
</script>

<template>
  <div class="page home">
    <header class="hero">
      <h1>Grammar Quick Reference</h1>
      <p class="hero-sub">
        Referensi cepat untuk merangkai kalimat saat speaking. Pilih tense, lihat rumus, contoh, dan time signal.
      </p>
    </header>

    <section class="section quick-links">
      <RouterLink to="/legend" class="quick-link card">
        <span class="quick-link-title">Legend Rumus</span>
        <span class="quick-link-desc">Penjelasan S, V1, V2, V3, dan slot lainnya</span>
      </RouterLink>
      <RouterLink to="/compare/present-simple-vs-continuous" class="quick-link card">
        <span class="quick-link-title">Simple vs Continuous</span>
        <span class="quick-link-desc">Perbandingan yang paling sering membingungkan</span>
      </RouterLink>
    </section>

    <section class="section">
      <SectionTitle title="5 Tenses" subtitle="Urutan belajar: simple dulu, lalu continuous & perfect" />
      <div class="tense-list">
        <TenseCard v-for="tense in tenses" :key="tense.id" :tense="tense" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  margin-bottom: var(--space-lg);
}

.hero h1 {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.hero-sub {
  margin-top: var(--space-sm);
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
}

.quick-links {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-sm);
}

@media (min-width: 480px) {
  .quick-links {
    grid-template-columns: 1fr 1fr;
  }
}

.quick-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.15s;
}

.quick-link:hover {
  box-shadow: var(--shadow-md);
  text-decoration: none;
}

.quick-link-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-accent);
}

.quick-link-desc {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.tense-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}
</style>
