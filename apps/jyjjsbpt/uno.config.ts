import { presetUni } from '@uni-helper/unocss-preset-uni'
import { presetRemToPx } from '@unocss/preset-rem-to-px'
import { presetWot } from '@wot-ui/unocss-preset'
import { defineConfig } from 'unocss'

export default defineConfig({
  content: {
    pipeline: {
      include: [
        /\.(uvue|vue|svelte|[jt]sx|vine.ts|mdx?|astro|elm|php|phtml|marko|html)($|\?)/,
        /packages\/ui\/src\/components\/.*\.(vue|ts)$/,
      ],
    },
  },
  theme: {
    fontFamily: {
      sans: 'Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif',
    },
    fontSize: {
      'caption': ['12px', '16px'],
      'body': ['14px', '22px'],
      'label': ['14px', '20px'],
      'title': ['16px', '24px'],
      'page-title': ['20px', '28px'],
      'display': ['28px', '34px'],
      'display-lg': ['36px', '42px'],
    },
    colors: {
      cm: {
        'primary': 'var(--cm-primary)',
        'primary-hover': 'var(--cm-primary-hover)',
        'primary-active': 'var(--cm-primary-active)',
        'primary-soft': 'var(--cm-primary-soft)',
        'primary-soft-strong': 'var(--cm-primary-soft-strong)',
        'on-primary': 'var(--cm-on-primary)',
        'accent': 'var(--cm-accent)',
        'accent-soft': 'var(--cm-accent-soft)',
        'success-soft': 'var(--cm-success-soft)',
        'warning-soft': 'var(--cm-warning-soft)',
        'danger-soft': 'var(--cm-danger-soft)',
        'bg-page': 'var(--cm-bg-page)',
        'bg-card': 'var(--cm-bg-card)',
        'bg-elevated': 'var(--cm-bg-elevated)',
        'bg-sunken': 'var(--cm-bg-sunken)',
        'border': 'var(--cm-border)',
        'border-strong': 'var(--cm-border-strong)',
        'divider': 'var(--cm-divider)',
      },
    },
    boxShadow: {
      card: 'var(--cm-elevation-1)',
      pop: 'var(--cm-elevation-2)',
      float: 'var(--cm-elevation-3)',
      brand: 'var(--cm-elevation-brand)',
    },
    borderRadius: {
      card: 'var(--cm-radius-lg)',
      pill: 'var(--cm-radius-pill)',
    },
  },
  rules: [
    ['num', { 'font-variant-numeric': 'tabular-nums' }],
  ],
  shortcuts: [
    ['text-main', 'text-wot-text-main'],
    ['text-secondary', 'text-wot-text-secondary'],
    ['text-auxiliary', 'text-wot-text-auxiliary'],
    ['text-placeholder', 'text-wot-text-placeholder'],
    ['text-disabled', 'text-wot-text-disabled'],
    ['text-primary', 'text-cm-primary'],
    ['text-danger', 'text-wot-danger-main'],
    ['text-success', 'text-wot-success-main'],
    ['text-warning', 'text-wot-warning-main'],
    ['bg-primary', 'bg-cm-primary'],
    ['bg-danger', 'bg-wot-danger-main'],
    ['bg-success', 'bg-wot-success-main'],
    ['bg-warning', 'bg-wot-warning-main'],
    ['bg-filled-content', 'bg-wot-filled-content'],

    ['bg-page', 'bg-cm-bg-page'],
    ['bg-card', 'bg-cm-bg-card'],
    ['bg-elevated', 'bg-cm-bg-elevated'],
    ['bg-sunken', 'bg-cm-bg-sunken'],
    ['bg-brand', 'bg-cm-primary'],
    ['bg-brand-soft', 'bg-cm-primary-soft'],
    ['bg-brand-soft-strong', 'bg-cm-primary-soft-strong'],
    ['bg-accent', 'bg-cm-accent'],
    ['bg-accent-soft', 'bg-cm-accent-soft'],
    ['bg-success-soft', 'bg-cm-success-soft'],
    ['bg-warning-soft', 'bg-cm-warning-soft'],
    ['bg-danger-soft', 'bg-cm-danger-soft'],
    ['bg-on-brand', 'bg-cm-on-primary'],
    ['bg-divider', 'bg-cm-divider'],
    ['text-brand', 'text-cm-primary'],
    ['text-accent', 'text-cm-accent'],
    ['text-on-brand', 'text-cm-on-primary'],
    ['border-line', 'border-cm-border'],
    ['border-line-strong', 'border-cm-border-strong'],
    ['border-on-brand', 'border-cm-on-primary'],

    ['type-caption', 'text-caption font-medium font-sans'],
    ['type-body', 'text-body font-normal font-sans'],
    ['type-label', 'text-label font-medium font-sans'],
    ['type-title', 'text-title font-semibold font-sans'],
    ['type-page-title', 'text-page-title font-semibold font-sans'],
    ['type-display', 'text-display font-bold font-sans tracking-tight num'],
    ['type-display-lg', 'text-display-lg font-bold font-sans tracking-tight num'],
  ],
  presets: [
    presetUni({
      remRpx: false,
    }),
    presetRemToPx(),
    presetWot({
      prefix: 'wot',
      preflight: true,
      baseTokens: false,
    }),
  ],
})
