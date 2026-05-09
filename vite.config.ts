import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import jsx from '@vitejs/plugin-vue-jsx'
import path from 'path'

const MotionResolver = () => {
  const components = new Set([
    'Motion',
    'AnimatePresence',
    'LayoutGroup',
    'MotionConfig',
    'ReorderGroup',
    'ReorderItem',
    'M'
  ])

  return {
    type: 'component' as const,
    resolve: (name: string) => {
      if (components.has(name)) {
        return {
          name,
          from: 'motion-v'
        }
      }
    }
  }
}

// https://vitejs.dev/config/
export default ({ mode }) =>
  defineConfig({
    plugins: [
      vue(),
      jsx(),
      AutoImport({
        imports: ['vue', 'vue-router', { pinia: ['defineStore', 'storeToRefs'] }],
        dirs: ['./components/**'],
        dts: true,
        resolvers: [ElementPlusResolver()],
        eslintrc: {
          enabled: true // <-- this
        }
      }),
      Components({
        dts: true,
        resolvers: [ElementPlusResolver(), MotionResolver()]
      })
    ],
    server: {
      proxy: {
        [loadEnv(mode, process.cwd()).VITE_API_PREFIX]: {
          target: loadEnv(mode, process.cwd()).VITE_API_SERVER,
          changeOrigin: true,
          rewrite: path => path.replace(new RegExp(`^${loadEnv(mode, process.cwd()).VITE_API_PREFIX}`), '')
        }
      }
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@api': '@/api'
      }
    }
  })
