import { defineConfig } from 'vitest/config'
import path from 'node:path'
export default defineConfig({
  resolve: { alias: { '@shared': path.resolve('shared/src'), '@': path.resolve('frontend/src') } },
  test: { include: ['tests/*.test.ts'] },
})
