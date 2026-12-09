<script setup lang="ts">
import { computed } from 'vue'

export type StatHeroTone = 'brand' | 'accent'

defineOptions({ name: 'CmStatHero' })

const props = withDefaults(defineProps<{
  /** 顶部小标题 */
  label: string
  /** 核心数值（如 ¥1,200 或 81） */
  value: string | number
  /** 数值右侧单位（如 元 / %） */
  unit?: string
  /** 底部摘要条目列表 */
  footerItems?: readonly string[]
  /** 渐变基调：brand（主色渐变）/ accent（辅助玉青渐变） */
  tone?: StatHeroTone
  /** 右上角可选标签文案 */
  tag?: string
}>(), {
  unit: '',
  footerItems: () => [],
  tone: 'brand',
  tag: '',
})

const heroStyle = computed(() => {
  const bg = props.tone === 'accent'
    ? 'var(--cm-accent-gradient, linear-gradient(145deg, #1B3A57 0%, #2C8C7D 100%))'
    : 'var(--cm-brand-gradient, linear-gradient(135deg, #1B3A57 0%, #2C8C7D 100%))'
  return `background-image:${bg};color:var(--cm-on-primary, #ffffff);`
})
</script>

<template>
  <view
    class="relative overflow-hidden rounded-2xl p-5 shadow-brand"
    :style="heroStyle"
  >
    <view
      class="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-10"
      style="background-color: var(--cm-on-primary, #ffffff);"
    />
    <view class="relative">
      <view class="flex flex-row items-center justify-between">
        <text class="type-caption opacity-85" style="color: inherit;">
          {{ label }}
        </text>
        <view
          v-if="tag"
          class="rounded-pill px-2.5 py-0.5"
          style="background-color: rgba(255, 255, 255, 0.16);"
        >
          <text class="type-caption" style="color: inherit;">
            {{ tag }}
          </text>
        </view>
      </view>

      <view class="mt-2 flex flex-row items-baseline">
        <text class="type-display num" style="color: inherit; font-size: 32px; line-height: 38px;">
          {{ value }}
        </text>
        <text v-if="unit" class="type-body ml-1 opacity-85" style="color: inherit;">
          {{ unit }}
        </text>
      </view>

      <view v-if="footerItems.length > 0" class="mt-3 flex flex-row flex-wrap items-center">
        <text
          v-for="(item, idx) in footerItems"
          :key="idx"
          class="type-caption mr-4 opacity-80"
          style="color: inherit;"
        >
          {{ item }}
        </text>
      </view>
      <slot name="footer" />
    </view>
  </view>
</template>
