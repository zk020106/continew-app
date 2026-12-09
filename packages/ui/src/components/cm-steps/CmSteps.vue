<script setup lang="ts">
export type StepState = 0 | 1 | 2 | 'pending' | 'done' | 'active'

export interface CmStepItem {
  key: string
  label: string
  /** 0/'pending' 未开始；1/'done' 已完成；2/'active' 进行中 */
  state: StepState
}

defineOptions({ name: 'CmSteps' })

defineProps<{
  items: readonly CmStepItem[]
}>()

function normalizeState(state: StepState): 'pending' | 'done' | 'active' {
  if (state === 1 || state === 'done')
    return 'done'
  if (state === 2 || state === 'active')
    return 'active'
  return 'pending'
}

function circleStyle(state: StepState): string {
  const norm = normalizeState(state)
  if (norm === 'done') {
    return 'background-color:var(--cm-primary);border-color:var(--cm-primary);color:var(--cm-on-primary,#ffffff);'
  }
  if (norm === 'active') {
    return 'background-color:var(--cm-bg-card);border-color:var(--cm-primary);color:var(--cm-primary);box-shadow:0 0 0 3px var(--cm-primary-soft);'
  }
  return 'background-color:var(--cm-bg-sunken);border-color:var(--cm-border-strong);color:var(--wot-text-placeholder);'
}

function lineStyle(state: StepState): string {
  const norm = normalizeState(state)
  return norm === 'done'
    ? 'background-color:var(--cm-primary);'
    : 'background-color:var(--cm-border);'
}
</script>

<template>
  <view class="flex flex-row items-start justify-between py-3">
    <view
      v-for="(step, idx) in items"
      :key="step.key"
      class="relative flex flex-1 flex-col items-center"
    >
      <view
        v-if="idx < items.length - 1"
        class="absolute left-1/2 top-3 h-0.5 w-full"
        :style="lineStyle(step.state)"
      />
      <view
        class="relative z-10 h-6 w-6 flex flex-row items-center justify-center rounded-full border border-solid"
        :style="circleStyle(step.state)"
      >
        <text class="type-caption" style="color: inherit; font-size: 11px;">
          {{ normalizeState(step.state) === 'done' ? '✓' : idx + 1 }}
        </text>
      </view>
      <text
        class="type-caption mt-2 text-center"
        :class="normalizeState(step.state) === 'active' ? 'text-main' : 'text-secondary'"
      >
        {{ step.label }}
      </text>
    </view>
  </view>
</template>
