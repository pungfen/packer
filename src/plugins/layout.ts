import type { Plugin } from 'vite'

import fg from 'fast-glob'
import { parse, resolve } from 'node:path'

export const layout = async (): Promise<Plugin> => {
  const virtualModuleId = 'virtual:router-auto-layout'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  const dir = 'src/layouts'
  let root = ''

  const getFiles = async () => {
    return await fg(`**/*.vue`, {
      cwd: resolve(root, dir),
      ignore: ['node_modules', '.git', '**/__*__/*'],
      onlyFiles: true
    })
  }

  return {
    configResolved(config) {
      root = config.root
    },

    async load(id) {
      if (id === resolvedVirtualModuleId) {
        const files = await getFiles()

        return String.raw`
          const layouts = {
            ${files.map(file => `${parse(file).name}: () => import("${resolve(root, dir, file)}"),`)}
          };

          export const setupLayouts = (routes, root = true) => {
            function traverse (_routes) {
               return _routes.map(
                route => {
                  if (route.children && route.children.length > 0) {
                    route.children = traverse(route.children, false)
                  }

                  if (root) {
                    const skipLayout = !route.component && route.children && route.children.find(child => (child.path === "" || child.path === "/") && child.meta && child.meta.isLayout)
                    if (skipLayout) {
                      return route
                    }
                    if (route.meta && route.meta.isLayout !== false) {
                      return {
                        children: route.path === "/" ? [route] : [{ ...route, path: "" }],
                        component: layouts[route.meta && route.meta.layout ? route.meta.layout : "default"],
                        meta: { isLayout: true },
                        path: route.path
                      }
                    }
                  }

                  if (route.meta && route.meta.isLayout) {
                    return {
                      children: [{ ...route, path: "" }],
                      component: layouts[route.meta && route.meta.layout ? route.meta.layout : "default"],
                      meta: { isLayout: true },
                      path: route.path
                    }
                  }

                  return route
                }
               )  
            };
            return traverse(routes)
          };
        `
      }
    },

    name: 'vite-plugin-layout',

    resolveId(source) {
      if (source === virtualModuleId) {
        return resolvedVirtualModuleId
      }
    }
  }
}
