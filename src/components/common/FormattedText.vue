<script setup lang="ts">
import { computed } from 'vue'
import { formatInlineMarkdown } from '../../utils/formatInlineMarkdown'

const props = defineProps<{
  text: string
}>()

const html = computed(() => formatInlineMarkdown(props.text))
</script>

<template>
  <span class="formatted-text" v-html="html" />
</template>
