<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { legendItems } from '../data/legend'
</script>

<template>
  <div class="page legend-page">
    <header class="hero">
      <h1>Legend Rumus</h1>
      <p class="hero-sub">
        Simbol yang dipakai di semua rumus grammar. Baca sekali, referensi selamanya.
      </p>
    </header>

    <section class="section">
      <div class="legend-grid">
        <article v-for="item in legendItems" :key="item.symbol" class="legend-item card">
          <span class="symbol">{{ item.symbol }}</span>
          <div class="legend-body">
            <p class="meaning">{{ item.meaning }}</p>
            <p class="example muted">Contoh: {{ item.example }}</p>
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
.hero h1 {
  font-size: 1.4rem;
  font-weight: 800;
}

.hero-sub {
  margin-top: var(--space-sm);
  font-size: 0.95rem;
  color: var(--color-text-muted);
}

.legend-grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.legend-item {
  display: flex;
  gap: var(--space-md);
  align-items: flex-start;
}

.symbol {
  flex-shrink: 0;
  min-width: 3.5rem;
  padding: 0.35rem 0.5rem;
  text-align: center;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--color-accent);
  background: var(--color-formula-bg);
  border-radius: var(--radius-sm);
}

.meaning {
  font-size: 0.9rem;
  font-weight: 600;
}

.example {
  margin-top: 4px;
  font-size: 0.8rem;
}

.back-link {
  margin-top: var(--space-lg);
  font-size: 0.9rem;
}
</style>
