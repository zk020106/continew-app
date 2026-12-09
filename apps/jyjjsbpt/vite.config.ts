import path from 'node:path'
import process from 'node:process'
import { fileURLToPath, URL } from 'node:url'
import Uni from '@uni-helper/plugin-uni'
import Components from '@uni-helper/vite-plugin-uni-components'
import UnoCSS from 'unocss/vite'
import { defineConfig, loadEnv } from 'vite'
import { CmResolver } from './src/resolvers/cm-ui-resolver'
import { WotResolver } from './src/resolvers/wot-ui-resolver'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, path.resolve(process.cwd()))
  const h5Base = env.VITE_H5_BASE || '/m/'

  return {
    base: h5Base,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@vue/devtools-api': fileURLToPath(new URL('./src/stubs/devtools.ts', import.meta.url)),
        '@vue/devtools-kit': fileURLToPath(new URL('./src/stubs/devtools.ts', import.meta.url)),
        '@vue/devtools-shared': fileURLToPath(new URL('./src/stubs/devtools.ts', import.meta.url)),
      },
    },
    optimizeDeps: {
      exclude: ['@wot-ui/x'],
    },
    plugins: [
      Components({
        include: [/\.uvue($|\?)/, /\.vue($|\?)/],
        resolvers: [WotResolver(), CmResolver()],
        dts: 'src/components.d.ts',
        dirs: ['src/components'],
      }),
      Uni(),
      UnoCSS(),
    ],
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ['legacy-js-api'],
        },
      },
    },
    server: {
      port: 5174,
      strictPort: true,
      proxy: {
        '/prod-api': {
          target: 'https://jyjjsbpt.ruanruyi.cn',
          changeOrigin: true,
          secure: true,
        },
      },
    },
  }
})
