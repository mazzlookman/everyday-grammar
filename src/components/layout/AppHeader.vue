<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{
  title?: string
}>()
</script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="brand">
      <span class="brand-icon">G</span>
      <div class="brand-text">
        <span class="brand-title">{{ title ?? 'Grammar Quick Reference' }}</span>
        <span class="brand-sub">Referensi speaking</span>
      </div>
    </RouterLink>
    <nav class="header-nav">
      <RouterLink to="/legend">Legend</RouterLink>
      <RouterLink to="/compare/present-simple-vs-continuous">Compare</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding: var(--space-sm) var(--space-md);
  background: color-mix(in srgb, var(--color-surface) 92%, transparent);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  text-decoration: none;
  color: inherit;
  min-width: 0;
}

.brand:hover {
  text-decoration: none;
}

.brand-icon {
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  display: grid;
  place-items: center;
  border-radius: var(--radius-sm);
  background: var(--color-accent);
  color: white;
  font-weight: 700;
  font-size: 0.95rem;
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-title {
  font-size: 0.9rem;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand-sub {
  font-size: 0.7rem;
  color: var(--color-text-muted);
}

.header-nav {
  display: flex;
  gap: var(--space-sm);
  flex-shrink: 0;
}

.header-nav a {
  font-size: 0.8rem;
  font-weight: 500;
  padding: 0.35rem 0.6rem;
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
  text-decoration: none;
}

.header-nav a:hover,
.header-nav a.router-link-active {
  color: var(--color-accent);
  background: color-mix(in srgb, var(--color-accent) 10%, transparent);
  text-decoration: none;
}
</style>
