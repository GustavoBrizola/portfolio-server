import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './src/main.ts' with { type: 'cf-worker' }
import { env } from 'hono/adapter'


export default defineConfig({
  worker: {
    name: 'portfolio-server',
    compatibilityDate: '2026-12-10',
    entrypoint,
    env: {
      // Declare bindings here with `import { bindings, defineConfig } from 'cf/config'`.
      // No options are needed for local development:
      PORTFOLIO_KEY_PAIR: bindings.kv({
          // id: ''
      }),
      PORTFOLIO_DATABASE: bindings.d1({
          name: 'portfolio-database',
          // id:
      }),
      // MY_BUCKET: bindings.r2(),
      // MY_VAR: bindings.text('my-variable'),
    }
  }
})
