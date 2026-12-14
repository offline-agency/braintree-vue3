import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    vue(),
    dts({
      include: ['src/**/*.ts', 'src/**/*.vue'],
      entryRoot: 'src',
      tsconfigPath: './tsconfig.app.json',
      bundleTypes: true,
      insertTypesEntry: true,
    }),
    {
      name: 'copy-dcts',
      closeBundle() {
        copyFileSync(
          resolve(import.meta.dirname, 'dist/braintree-vue3.d.ts'),
          resolve(import.meta.dirname, 'dist/braintree-vue3.d.cts'),
        )
      },
    },
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      name: 'BraintreeVue3',
      formats: ['es', 'cjs'],
      fileName: (format) =>
        format === 'es' ? 'braintree-vue3.js' : 'braintree-vue3.cjs',
    },
    rollupOptions: {
      external: ['vue', 'braintree-web'],
      output: {
        globals: {
          vue: 'Vue',
          'braintree-web': 'braintree',
        },
      },
    },
    sourcemap: true,
    minify: false,
  },
})
