import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'lucasbozzo',
    compatibilityDate: '2025-09-02',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './src/server.ts',
    env: {
      SPOTIFY_CLIENT_ID: bindings.secret(),
      SPOTIFY_CLIENT_SECRET: bindings.secret(),
      SPOTIFY_REFRESH_TOKEN: bindings.secret(),
    },
    domains: ['lucasbozzo.com'],
  },
})
