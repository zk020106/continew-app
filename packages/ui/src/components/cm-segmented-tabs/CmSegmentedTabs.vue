<script setup lang="ts">
export interface SegmentedTabOption {
  label: string
  value: string | number
}

defineOptions({ name: 'CmSegmentedTabs' })

defineProps<{
  modelValue: string | number
  options: readonly SegmentedTabOption[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  'change': [value: string | number]
}>()

function onSelect(value: string | number) {
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<template>
  <view
    class="flex flex-row items-center rounded-xl border border-solid p-1"
    style="background-color: var(--cm-bg-sunken); border-color: var(--cm-border);"
  >
    <view
      v-for="item in options"
      :key="item.value"
      class="h-9 flex flex-1 flex-row items-center justify-center rounded-lg"
      :style="modelValue === item.value
        ? 'background-color: var(--cm-bg-card); border: 1px solid var(--cm-border); box-shadow: var(--cm-elevation-1);'
        : ''"
      @click="onSelect(item.value)"
    >
      <text
        class="type-caption"
        :class="modelValue === item.value ? 'text-main' : 'text-secondary'"
      >
        {{ item.label }}
      </text>
    </view>
  </view>
</template>
