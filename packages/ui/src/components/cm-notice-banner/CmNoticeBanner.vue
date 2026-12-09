<script setup lang="ts">
import { computed } from 'vue'

export type NoticeBannerTone = 'info' | 'warn' | 'danger' | 'ok' | 'neutral'

defineOptions({ name: 'CmNoticeBanner' })

const props = withDefaults(defineProps<{
  title?: string
  description: string
  tone?: NoticeBannerTone
  icon?: string
  actionText?: string
}>(), {
  title: '',
  tone: 'info',
  icon: 'info-circle',
  actionText: '',
})

const emit = defineEmits<{
  action: []
}>()

const bannerStyle = computed(() => {
  switch (props.tone) {
    case 'ok':
      return 'background-color:var(--cm-success-soft,rgba(16,185,129,0.12));border:1px solid transparent;color:var(--wot-success-main,#16a34a);'
    case 'warn':
      return 'background-color:var(--cm-warning-soft,rgba(245,158,11,0.12));border:1px solid transparent;color:var(--wot-warning-main,#d97706);'
    case 'danger':
      return 'background-color:var(--cm-danger-soft,rgba(239,68,68,0.12));border:1px solid rgba(239,68,68,0.22);color:var(--wot-danger-main,#dc2626);'
    case 'info':
      return 'background-color:var(--cm-primary-soft);border:1px solid transparent;color:var(--cm-primary);'
    default:
      return 'background-color:var(--cm-bg-sunken);border:1px solid var(--cm-border);color:var(--wot-text-secondary);'
  }
})
</script>

<template>
  <view
    class="flex flex-row items-start rounded-2xl p-3.5"
    :style="bannerStyle"
    @click="actionText ? emit('action') : undefined"
  >
    <view v-if="icon" class="mr-2.5 mt-0.5 shrink-0">
      <wd-icon :name="icon" size="16px" />
    </view>
    <view class="min-w-0 flex-1">
      <text v-if="title" class="type-label mb-0.5 block" style="color: inherit;">
        {{ title }}
      </text>
      <text class="type-caption block text-secondary" style="line-height: 19px;">
        {{ description }}
      </text>
    </view>
    <view v-if="actionText" class="ml-2.5 mt-0.5 shrink-0">
      <text class="type-caption" style="color: inherit;">
        {{ actionText }}
      </text>
    </view>
  </view>
</template>
