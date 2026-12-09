<script setup lang="ts">
import { computed } from 'vue'

export type ListItemTone = 'neutral' | 'brand' | 'accent' | 'ok' | 'warn' | 'danger'

defineOptions({ name: 'CmListItem' })

const props = withDefaults(defineProps<{
  title: string
  subtitle?: string
  rightText?: string
  rightTone?: 'neutral' | 'brand' | 'ok' | 'warn' | 'danger'
  icon?: string
  iconTone?: ListItemTone
  clickable?: boolean
  arrow?: boolean
  border?: boolean
}>(), {
  subtitle: '',
  rightText: '',
  rightTone: 'neutral',
  icon: '',
  iconTone: 'neutral',
  clickable: false,
  arrow: false,
  border: true,
})

const emit = defineEmits<{
  click: []
}>()

const iconBoxStyle = computed(() => {
  switch (props.iconTone) {
    case 'brand':
      return 'background-color:var(--cm-primary-soft);color:var(--cm-primary);'
    case 'accent':
      return 'background-color:var(--cm-accent-soft,var(--cm-primary-soft));color:var(--cm-accent,var(--cm-primary));'
    case 'ok':
      return 'background-color:var(--cm-success-soft,rgba(16,185,129,0.12));color:var(--wot-success-main,#16a34a);'
    case 'warn':
      return 'background-color:var(--cm-warning-soft,rgba(245,158,11,0.12));color:var(--wot-warning-main,#d97706);'
    case 'danger':
      return 'background-color:var(--cm-danger-soft,rgba(239,68,68,0.12));color:var(--wot-danger-main,#dc2626);'
    default:
      return 'background-color:var(--cm-bg-sunken);color:var(--wot-text-secondary);'
  }
})

const rightTextStyle = computed(() => {
  switch (props.rightTone) {
    case 'brand':
      return 'color:var(--cm-primary);'
    case 'ok':
      return 'color:var(--wot-success-main,#16a34a);'
    case 'warn':
      return 'color:var(--wot-warning-main,#d97706);'
    case 'danger':
      return 'color:var(--wot-danger-main,#dc2626);'
    default:
      return 'color:var(--wot-text-secondary);'
  }
})
</script>

<template>
  <view @click="clickable || arrow ? emit('click') : undefined">
    <view class="flex flex-row items-center px-4 py-3.5">
      <view
        v-if="icon"
        class="mr-3 h-9 w-9 flex flex-row shrink-0 items-center justify-center rounded-xl"
        :style="iconBoxStyle"
      >
        <wd-icon :name="icon" size="17px" />
      </view>

      <view class="min-w-0 flex-1">
        <text class="type-label block truncate text-main">
          {{ title }}
        </text>
        <text v-if="subtitle" class="type-caption mt-0.5 block truncate text-secondary">
          {{ subtitle }}
        </text>
      </view>

      <view class="ml-3 flex flex-row shrink-0 items-center">
        <slot name="right">
          <text v-if="rightText" class="type-caption" :style="rightTextStyle">
            {{ rightText }}
          </text>
        </slot>
        <view v-if="arrow" class="ml-1.5" style="color: var(--wot-text-placeholder);">
          <wd-icon name="arrow-right" size="14px" />
        </view>
      </view>
    </view>
    <view v-if="border" class="mx-4 h-px bg-divider" />
  </view>
</template>
