<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { tenses } from '../../data/tenses'

const route = useRoute()
const isHome = computed(() => route.path === '/')
</script>

<template>
  <nav v-if="!isHome" class="app-nav" aria-label="Navigasi tense">
    <RouterLink to="/" class="nav-item nav-home">
      <span class="nav-icon">⌂</span>
      <span>Home</span>
    </RouterLink>
    <RouterLink
      v-for="tense in tenses"
      :key="tense.id"
      :to="`/tense/${tense.slug}`"
      class="nav-item"
      :class="{ active: route.params.slug === tense.slug }"
    >
      <span class="nav-dot" :data-tense="tense.id" />
      <span class="nav-label">{{ tense.name.split(' ').pop() }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.app-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 2px;
  padding: var(--space-xs) var(--space-sm);
  padding-bottom: max(var(--space-xs), env(safe-area-inset-bottom));
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  box-shadow: 0 -2px 8px rgba(15, 23, 42, 0.06);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 0.35rem 0.5rem;
  min-width: 3rem;
  font-size: 0.65rem;
  font-weight: 500;
  color: var(--color-text-muted);
  text-decoration: none;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.nav-item:hover,
.nav-item.active {
  color: var(--color-accent);
  text-decoration: none;
  background: color-mix(in srgb, var(--color-accent) 8%, transparent);
}

.nav-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 1rem;
  font-size: 1rem;
  line-height: 1;
}

.nav-dot {
  width: 8px;
  height: 8px;
  margin-block: calc((1rem - 8px) / 2);
  border-radius: 50%;
  background: var(--color-text-muted);
}

.nav-dot[data-tense='present-simple'] { background: var(--color-present-simple); }
.nav-dot[data-tense='past-simple'] { background: var(--color-past-simple); }
.nav-dot[data-tense='future-simple'] { background: var(--color-future-simple); }
.nav-dot[data-tense='present-continuous'] { background: var(--color-present-continuous); }
.nav-dot[data-tense='present-perfect'] { background: var(--color-present-perfect); }

.nav-label {
  white-space: nowrap;
}

@media (min-width: 640px) {
  .app-nav {
    max-width: var(--max-width);
    left: 50%;
    transform: translateX(-50%);
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  }
}
</style>
