/** Converts inline markdown (currently **bold**) to safe HTML for v-html. */
export function formatInlineMarkdown(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
}
