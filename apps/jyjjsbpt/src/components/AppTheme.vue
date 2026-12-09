<script setup lang="ts">
import { onMounted } from 'vue'
import { useTheme } from '@/composables/use-theme'

defineOptions({ name: 'AppTheme' })

const { theme, brandTheme, themeVars, listenSystemTheme } = useTheme()

onMounted(listenSystemTheme)
</script>

<template>
  <wd-config-provider
    :theme="theme"
    :theme-config="brandTheme"
    :theme-vars="themeVars"
    custom-style="display:flex;flex-direction:column;min-height:100%;"
  >
    <AppThemeSurface>
      <slot />
    </AppThemeSurface>
  </wd-config-provider>
</template>
