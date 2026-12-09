<script setup lang="ts">
defineOptions({ name: 'CmSectionHeader' })

withDefaults(defineProps<{
  title: string
  /** 右侧文字（如「查看明细」「近 4 个月」） */
  actionText?: string
  /** 右侧是否为可点击操作态（高亮主题色） */
  clickable?: boolean
}>(), {
  actionText: '',
  clickable: false,
})

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <view class="flex flex-row items-center justify-between px-0.5">
    <text class="type-title text-main">
      {{ title }}
    </text>
    <slot name="right">
      <view v-if="actionText" class="py-0.5" @click="clickable ? emit('action') : undefined">
        <text class="type-caption" :class="clickable ? 'text-brand' : 'text-secondary'">
          {{ actionText }}
        </text>
      </view>
    </slot>
  </view>
</template>
