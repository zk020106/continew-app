<script setup lang="ts">
import { computed } from 'vue'

export type StatusBadgeTone = 'ok' | 'warn' | 'danger' | 'info' | 'accent' | 'muted'

defineOptions({ name: 'CmStatusBadge' })

const props = withDefaults(defineProps<{
  text: string
  tone?: StatusBadgeTone
  dot?: boolean
}>(), {
  tone: 'muted',
  dot: true,
})

const badgeStyle = computed(() => {
  switch (props.tone) {
    case 'ok':
      return 'background-color:var(--cm-success-soft,rgba(16,185,129,0.12));color:var(--wot-success-main,#16a34a);'
    case 'warn':
      return 'background-color:var(--cm-warning-soft,rgba(245,158,11,0.12));color:var(--wot-warning-main,#d97706);'
    case 'danger':
      return 'background-color:var(--cm-danger-soft,rgba(239,68,68,0.12));color:var(--wot-danger-main,#dc2626);'
    case 'info':
      return 'background-color:var(--cm-primary-soft);color:var(--cm-primary);'
    case 'accent':
      return 'background-color:var(--cm-accent-soft,var(--cm-primary-soft));color:var(--cm-accent,var(--cm-primary));'
    default:
      return 'background-color:var(--cm-bg-sunken);color:var(--wot-text-secondary);border:1px solid var(--cm-border);'
  }
})
</script>

<template>
  <view
    class="inline-flex flex-row items-center rounded-pill px-2.5 py-0.5"
    :style="badgeStyle"
  >
    <view
      v-if="dot"
      class="mr-1.5 h-1.5 w-1.5 rounded-full"
      style="background-color: currentColor;"
    />
    <text class="type-caption" style="color: inherit; font-size: 11px; line-height: 16px;">
      {{ text }}
    </text>
  </view>
</template>
