import { computed, type Ref } from 'vue'
import { useRoute } from 'vue-router'
import { tenses } from '../data/tenses'
import type { Tense } from '../types/grammar'

export function getTenseBySlug(slug: string): Tense | undefined {
  return tenses.find((t) => t.slug === slug)
}

export function useTenseFromRoute() {
  const route = useRoute()
  const slug = computed(() => route.params.slug as string)
  const tense = computed(() => getTenseBySlug(slug.value))
  return { slug, tense }
}

export function useTenseList(): Ref<Tense[]> {
  return computed(() => tenses)
}
