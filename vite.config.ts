import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'
import path from 'path';

export default defineConfig({
  plugins: [cloudflare()],
  build: {
    minify: true
  },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
      }
  }
})
