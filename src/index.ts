import type { Config } from './types'

export const defineConfig = (
  config: Config = {}
) => {
  const { vue: enableVue } = config

  if (enableVue) {
    console.log('xxx')
  }

  return () => {}
}
