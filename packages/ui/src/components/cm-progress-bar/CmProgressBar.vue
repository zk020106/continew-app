<script setup lang="ts">
import { computed } from 'vue'

export type ProgressTone = 'brand' | 'accent' | 'ok' | 'warn' | 'danger'

defineOptions({ name: 'CmProgressBar' })

const props = withDefaults(defineProps<{
  /** 百分比（0~100） */
  percent: number
  tone?: ProgressTone
  height?: number
}>(), {
  tone: 'brand',
  height: 6,
})

const clamped = computed(() => Math.min(100, Math.max(0, Number.isFinite(props.percent) ? props.percent : 0)))

const fillColor = computed(() => {
  switch (props.tone) {
    case 'accent':
      return 'var(--cm-accent, var(--cm-primary))'
    case 'ok':
      return 'var(--wot-success-main, #16a34a)'
    case 'warn':
      return 'var(--wot-warning-main, #d97706)'
    case 'danger':
      return 'var(--wot-danger-main, #dc2626)'
    default:
      return 'var(--cm-primary)'
  }
})
</script>

<template>
  <view
    class="w-full overflow-hidden rounded-pill"
    :style="`height:${height}px;background-color:var(--cm-bg-sunken);`"
  >
    <view
      class="h-full rounded-pill"
      :style="`width:${clamped}%;background-color:${fillColor};`"
    />
  </view>
</template>
