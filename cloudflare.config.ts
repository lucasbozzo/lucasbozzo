import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'lucasbozzo',
    compatibilityDate: '2025-09-02',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './src/server.ts',
    domains: ['lucasbozzo.com'],
  },
})
