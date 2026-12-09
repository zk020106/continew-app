<script setup lang="ts">
import type { TabbarChangePayload } from '@wot-ui/x/components/wd-tabbar/types'
import { onMounted } from 'vue'

defineOptions({ name: 'AppTabBar' })

const props = withDefaults(defineProps<{
  current: 'home' | 'verify' | 'attendance' | 'subsidy' | 'profile'
}>(), {})

onMounted(() => {
  // #ifdef WEB || H5 || APP || APP-PLUS
  uni.hideTabBar({ fail: () => {} })
  // #endif
})

interface TabItem {
  key: 'home' | 'verify' | 'attendance' | 'subsidy' | 'profile'
  text: string
  icon: string
  path: string
}

const tabs: TabItem[] = [
  { key: 'home', text: '首页', icon: 'home', path: '/pages/home/index' },
  { key: 'verify', text: '核验', icon: 'safe', path: '/pages/verify/index' },
  { key: 'attendance', text: '出勤', icon: 'calendar-line', path: '/pages/attendance/index' },
  { key: 'subsidy', text: '补助', icon: 'gift', path: '/pages/subsidy/index' },
  { key: 'profile', text: '我的', icon: 'user', path: '/pages/profile/index' },
]

function onTabChange({ value }: TabbarChangePayload) {
  if (value === props.current)
    return
  const target = tabs.find(item => item.key === value)
  if (target)
    uni.switchTab({ url: target.path })
}
</script>

<template>
  <view class="cm-tabbar-wrap">
    <wd-tabbar fixed safe-area-inset-bottom placeholder :model-value="current" @change="onTabChange">
      <wd-tabbar-item
        v-for="item in tabs"
        :key="item.key"
        :name="item.key"
        :title="item.text"
        :icon="item.icon"
      />
    </wd-tabbar>
  </view>
</template>
