import path from 'node:path'
import process from 'node:process'
import { defineManifestConfig } from '@uni-helper/vite-plugin-uni-manifest'
import { loadEnv } from 'vite'

function getMode() {
  const args = process.argv.slice(2)
  const modeFlagIndex = args.indexOf('--mode')
  if (modeFlagIndex !== -1)
    return args[modeFlagIndex + 1] ?? 'development'
  return args[0] === 'build' ? 'production' : 'development'
}

const { VITE_UNI_APPID, VITE_WX_APPID, VITE_H5_BASE } = loadEnv(getMode(), path.resolve(process.cwd()))
const H5_BASE = VITE_H5_BASE || '/m/'

export default defineManifestConfig({
  'name': '就业奖励金',
  'appid': VITE_UNI_APPID ?? '',
  'description': '就业奖励金申报平台 · 员工个人端',
  'versionName': '1.0.0',
  'versionCode': 100,
  'transformPx': false,
  'uni-app-x': {
    'vapor': true,
    'styleIsolationVersion': '2',
    'vapor-default-script-lang': 'ts',
  },
  'app': {
    distribute: {
      modules: {},
      icons: {},
      splashscreens: {},
    },
  },
  'app-plus': {
    usingComponents: true,
    nvueStyleCompiler: 'uni-app',
    compilerVersion: 3,
    splashscreen: {
      alwaysShowBeforeRender: true,
      waiting: true,
      autoclose: true,
      delay: 0,
    },
    modules: {},
    distribute: {
      android: { permissions: [] },
      ios: {},
      sdkConfigs: {},
    },
  },
  'quickapp': {},
  'mp-weixin': {
    usingComponents: true,
    setting: {
      urlCheck: false,
      es6: true,
      postcss: true,
      minified: true,
    },
    appid: VITE_WX_APPID ?? '',
    darkmode: true,
    themeLocation: 'theme.json',
  },
  'web': {
    darkmode: true,
    themeLocation: 'theme.json',
    title: '就业奖励金 · 员工端',
    router: {
      mode: 'history',
      base: H5_BASE,
    },
  },
  'h5': {
    darkmode: true,
    themeLocation: 'theme.json',
    title: '就业奖励金 · 员工端',
    router: {
      mode: 'history',
      base: H5_BASE,
    },
  },
})
