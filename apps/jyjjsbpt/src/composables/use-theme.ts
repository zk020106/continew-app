import type { ConfigProviderThemeVars, Theme } from '@wot-ui/x/components/wd-config-provider/types'
import { defineTheme } from '@wot-ui/x/styles/theme-config'
import { computed, ref } from 'vue'

export type ThemeMode = 'light' | 'dark' | 'auto'
export type ThemePresetId = 'gov-jade' | 'cobalt' | 'emerald' | 'cinnabar'
export type ResolvedTheme = Theme

export interface ThemePresetMeta {
  id: ThemePresetId
  name: string
  subtitle: string
  primaryLight: string
  primaryHover: string
  primaryActive: string
  primaryDark: string
  accentLight: string
  accentDark: string
  accentSoftLight: string
  accentSoftDark: string
  primarySoftLight: string
  primarySoftDark: string
  shadowLight: string
  shadowDark: string
  brandGradient: string
  accentGradient: string
  scale: {
    c1: string
    c2: string
    c3: string
    c4: string
    c5: string
    c6: string
    c7: string
    c8: string
    c9: string
    c10: string
  }
}

const MODE_STORAGE_KEY = 'jyjjsbpt_theme_mode'
const PRESET_STORAGE_KEY = 'jyjjsbpt_theme_preset'

export const THEME_PRESETS: ThemePresetMeta[] = [
  {
    id: 'gov-jade',
    name: '政务墨蓝',
    subtitle: '官方默认 · 沉稳权威',
    primaryLight: '#1b3a57',
    primaryHover: '#2a5378',
    primaryActive: '#13293e',
    primaryDark: '#4bb4a3',
    accentLight: '#2c8c7d',
    accentDark: '#5cd0bc',
    accentSoftLight: '#e8f4f1',
    accentSoftDark: 'rgba(75, 180, 163, 0.16)',
    primarySoftLight: 'rgba(27, 58, 87, 0.09)',
    primarySoftDark: 'rgba(75, 180, 163, 0.16)',
    shadowLight: 'rgba(27, 58, 87, 0.24)',
    shadowDark: 'rgba(11, 17, 23, 0.48)',
    brandGradient: 'linear-gradient(150deg, #1b3a57 0%, #27506f 58%, #2c8c7d 130%)',
    accentGradient: 'linear-gradient(145deg, #1f6f63 0%, #2c8c7d 55%, #3ca795 100%)',
    scale: {
      c1: '#eef4f8',
      c2: '#d5e3ed',
      c3: '#95b6cf',
      c4: '#5d8eb2',
      c5: '#2a5378',
      c6: '#1b3a57',
      c7: '#13293e',
      c8: '#0e1f30',
      c9: '#0a1623',
      c10: '#060d16',
    },
  },
  {
    id: 'cobalt',
    name: '科创钴蓝',
    subtitle: '极简现代 · 清晰通透',
    primaryLight: '#2563eb',
    primaryHover: '#1d4ed8',
    primaryActive: '#1e40af',
    primaryDark: '#60a5fa',
    accentLight: '#4f46e5',
    accentDark: '#818cf8',
    accentSoftLight: '#eef2ff',
    accentSoftDark: 'rgba(129, 140, 248, 0.16)',
    primarySoftLight: 'rgba(37, 99, 235, 0.09)',
    primarySoftDark: 'rgba(96, 165, 250, 0.16)',
    shadowLight: 'rgba(37, 99, 235, 0.24)',
    shadowDark: 'rgba(37, 99, 235, 0.36)',
    brandGradient: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 55%, #4f46e5 100%)',
    accentGradient: 'linear-gradient(145deg, #3730a3 0%, #4f46e5 60%, #6366f1 100%)',
    scale: {
      c1: '#eff6ff',
      c2: '#dbeafe',
      c3: '#93c5fd',
      c4: '#60a5fa',
      c5: '#3b82f6',
      c6: '#2563eb',
      c7: '#1d4ed8',
      c8: '#1e40af',
      c9: '#1e3a8a',
      c10: '#0f1f4a',
    },
  },
  {
    id: 'emerald',
    name: '青松翠绿',
    subtitle: '民生环保 · 温润自然',
    primaryLight: '#0f766e',
    primaryHover: '#115e59',
    primaryActive: '#134e4a',
    primaryDark: '#34d399',
    accentLight: '#10b981',
    accentDark: '#6ee7b7',
    accentSoftLight: '#ecfdf5',
    accentSoftDark: 'rgba(52, 211, 153, 0.16)',
    primarySoftLight: 'rgba(15, 118, 110, 0.09)',
    primarySoftDark: 'rgba(52, 211, 153, 0.16)',
    shadowLight: 'rgba(15, 118, 110, 0.24)',
    shadowDark: 'rgba(16, 185, 129, 0.32)',
    brandGradient: 'linear-gradient(145deg, #0f766e 0%, #0d9488 58%, #10b981 120%)',
    accentGradient: 'linear-gradient(145deg, #047857 0%, #10b981 60%, #34d399 100%)',
    scale: {
      c1: '#f0fdfa',
      c2: '#ccfbf1',
      c3: '#5eead4',
      c4: '#2dd4bf',
      c5: '#14b8a6',
      c6: '#0f766e',
      c7: '#115e59',
      c8: '#134e4a',
      c9: '#0b3835',
      c10: '#042f2e',
    },
  },
  {
    id: 'cinnabar',
    name: '暖阳琥珀',
    subtitle: '活力亲和 · 明快暖调',
    primaryLight: '#b45309',
    primaryHover: '#92400e',
    primaryActive: '#78350f',
    primaryDark: '#fbbf24',
    accentLight: '#d97706',
    accentDark: '#fcd34d',
    accentSoftLight: '#fffbeb',
    accentSoftDark: 'rgba(251, 191, 36, 0.16)',
    primarySoftLight: 'rgba(180, 83, 9, 0.09)',
    primarySoftDark: 'rgba(251, 191, 36, 0.16)',
    shadowLight: 'rgba(180, 83, 9, 0.24)',
    shadowDark: 'rgba(217, 119, 6, 0.32)',
    brandGradient: 'linear-gradient(145deg, #9a3412 0%, #b45309 55%, #d97706 120%)',
    accentGradient: 'linear-gradient(145deg, #b45309 0%, #d97706 60%, #f59e0b 100%)',
    scale: {
      c1: '#fffbeb',
      c2: '#fef3c7',
      c3: '#fcd34d',
      c4: '#fbbf24',
      c5: '#f59e0b',
      c6: '#b45309',
      c7: '#92400e',
      c8: '#78350f',
      c9: '#59250a',
      c10: '#3f1906',
    },
  },
]

function buildThemeConfig(preset: ThemePresetMeta) {
  const { scale } = preset
  return defineTheme({
    base: {
      components: {
        cell: {
          padding: '14px 16px',
          titleFontSize: '15px',
          labelFontSize: '12px',
        },
        tabbar: {
          height: '58px',
        },
      },
    },
    light: {
      colors: {
        primary1: scale.c1,
        primary2: scale.c2,
        primary3: scale.c3,
        primary5: scale.c5,
        primary6: scale.c6,
        primary7: scale.c7,
        filledBottom: '#f4f6f8',
        filledOppo: '#ffffff',
        filledContent: '#eef2f5',
      },
    },
    dark: {
      colors: {
        primary1: scale.c10,
        primary2: scale.c9,
        primary3: scale.c8,
        primary5: scale.c6,
        primary6: preset.primaryDark,
        primary7: scale.c4,
        filledBottom: '#0b1117',
        filledOppo: '#121a23',
        filledContent: '#1c2834',
      },
    },
  })
}

function readStoredMode(): ThemeMode {
  const stored = uni.getStorageSync(MODE_STORAGE_KEY)
  return stored === 'light' || stored === 'dark' || stored === 'auto' ? stored : 'light'
}

function readStoredPreset(): ThemePresetId {
  const stored = uni.getStorageSync(PRESET_STORAGE_KEY)
  return THEME_PRESETS.some(item => item.id === stored) ? (stored as ThemePresetId) : 'gov-jade'
}

function readSystemTheme(): ResolvedTheme {
  const info = uni.getSystemInfoSync() as { theme?: string }
  if (info?.theme === 'dark')
    return 'dark'
  if (info?.theme === 'light')
    return 'light'
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function')
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  return 'light'
}

const mode = ref<ThemeMode>(readStoredMode())
const presetId = ref<ThemePresetId>(readStoredPreset())
const systemTheme = ref<ResolvedTheme>(readSystemTheme())
let listening = false

const isDark = computed(() => (mode.value === 'auto' ? systemTheme.value === 'dark' : mode.value === 'dark'))
const theme = computed<ResolvedTheme>(() => (isDark.value ? 'dark' : 'light'))
const currentPreset = computed<ThemePresetMeta>(() => THEME_PRESETS.find(item => item.id === presetId.value) ?? THEME_PRESETS[0])
const brandTheme = computed(() => buildThemeConfig(currentPreset.value))
const themeVars: ConfigProviderThemeVars = {}

/**
 * 动态内联 --cm-* 变量字符串（供 AppThemeSurface 绑定在根 <view> 上）。
 * 无需 document.documentElement，在 H5 / 微信小程序 / App 三端均可响应式即时生效。
 */
const cmCssVarStyle = computed(() => {
  const p = currentPreset.value
  const dark = isDark.value
  const vars = [
    `--cm-primary:${dark ? p.primaryDark : p.primaryLight}`,
    `--cm-primary-hover:${p.primaryHover}`,
    `--cm-primary-active:${p.primaryActive}`,
    `--cm-primary-soft:${dark ? p.primarySoftDark : p.primarySoftLight}`,
    `--cm-primary-soft-strong:${dark ? p.primarySoftDark : p.primarySoftLight}`,
    `--cm-primary-shadow:${dark ? p.shadowDark : p.shadowLight}`,
    `--cm-accent:${dark ? p.accentDark : p.accentLight}`,
    `--cm-accent-soft:${dark ? p.accentSoftDark : p.accentSoftLight}`,
    `--cm-brand-gradient:${p.brandGradient}`,
    `--cm-accent-gradient:${p.accentGradient}`,
  ]
  return `${vars.join(';')};`
})

function setMode(next: ThemeMode) {
  mode.value = next
  uni.setStorageSync(MODE_STORAGE_KEY, next)
}

function setPreset(next: ThemePresetId) {
  presetId.value = next
  uni.setStorageSync(PRESET_STORAGE_KEY, next)
}

function toggleTheme() {
  setMode(isDark.value ? 'light' : 'dark')
}

function listenSystemTheme() {
  if (listening)
    return
  listening = true
  if (typeof uni.onThemeChange === 'function') {
    uni.onThemeChange((res: { theme?: string }) => {
      systemTheme.value = res?.theme === 'dark' ? 'dark' : 'light'
    })
    return
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      systemTheme.value = e.matches ? 'dark' : 'light'
    })
  }
}

export function useTheme() {
  return {
    mode,
    presetId,
    theme,
    isDark,
    currentPreset,
    brandTheme,
    themeVars,
    cmCssVarStyle,
    setMode,
    setPreset,
    toggleTheme,
    listenSystemTheme,
  }
}
