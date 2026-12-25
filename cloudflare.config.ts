import * as entrypoint from './src/main.ts' with { type: 'cf-worker' }
import { bindings, defineConfig } from 'cf/config'

export default defineConfig(({ mode }) => {

    return {
        worker: {
            name: 'portfolio-server',
            compatibilityDate: '2026-12-17',
            entrypoint,
            env: {
                // Declare bindings here with `import { bindings, defineConfig } from 'cf/config'`.
                // No options are needed for local development:
                // MY_KV: bindings.kv(),
                // MY_DB: bindings.d1(),
                // MY_BUCKET: bindings.r2(),
                // MY_VAR: bindings.text('my-variable'),
            },
        }
    }
})
