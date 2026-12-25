import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'
import path from 'path';

export default defineConfig({
    plugins: [cloudflare()],

    // Development Environment port
    server: {
        port: 8787,
        strictPort: true,
        proxy: {},
    },
    build: {
        minify: true
    },
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, './src'),
        }
    }
})
