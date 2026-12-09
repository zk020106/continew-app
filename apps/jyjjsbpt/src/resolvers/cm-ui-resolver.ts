import type { ComponentResolver } from '@uni-helper/vite-plugin-uni-components'
import { kebabCase } from '@uni-helper/vite-plugin-uni-components'

/**
 * Cm* 薄壳组件解析（@continew-app/ui），与 WotResolver 同机制。
 */
export function CmResolver(): ComponentResolver {
  return {
    type: 'component',
    resolve: (name: string) => {
      if (/^Cm[A-Z]/.test(name)) {
        const compName = kebabCase(name)
        return {
          name: 'default',
          from: `@continew-app/ui/src/components/${compName}/${name}.vue`,
        }
      }
    },
  }
}
