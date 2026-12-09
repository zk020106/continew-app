<script setup lang="ts">
import { onHide, onShow, onUnload } from '@dcloudio/uni-app'
import { useGlobalConfig } from '@wot-ui/x/composables/use-global-config'
import { providePagePortal } from '@wot-ui/x/composables/use-page-portal'
import { computed, watchEffect } from 'vue'
import { useTheme } from '@/composables/use-theme'

defineOptions({ name: 'AppThemeSurface' })

const { config, tokens } = useGlobalConfig()
const { cmCssVarStyle, currentPreset } = useTheme()
const { setActive, dispose } = providePagePortal()

const isDark = computed(() => config.value.theme === 'dark')
const pageStyle = computed(
  () => `${cmCssVarStyle.value}background-color:${tokens.value['filled-bottom']};color:${tokens.value['text-main']};`,
)

onShow(() => setActive(true))
onHide(() => setActive(false))
onUnload(dispose)

watchEffect(() => {
  const dark = isDark.value
  const bg = tokens.value['filled-bottom']
  const navBg = dark ? tokens.value['filled-bottom'] : currentPreset.value.primaryLight
  if (typeof uni.setNavigationBarColor === 'function') {
    uni.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: navBg,
      fail: () => {},
    })
  }
  if (typeof uni.setBackgroundColor === 'function') {
    uni.setBackgroundColor({ backgroundColor: bg })
  }
})
</script>

<template>
  <view
    class="min-h-screen bg-page"
    :class="isDark ? 'wot-theme-dark' : ''"
    :style="pageStyle"
  >
    <slot />
    <wd-portal-host />
  </view>
</template>
