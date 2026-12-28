import ts from 'typescript-eslint'
import next from 'eslint-config-next/core-web-vitals'
export default [
  { ignores: ['**/.next/**', '**/dist/**', '**/out/**', 'desktop/web/**', 'build/**'] },
  ...ts.configs.recommended,
  ...next.map((config) => ({ ...config, files: ['frontend/src/**/*.{ts,tsx}'] })),
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
  { settings: { next: { rootDir: 'frontend/' } } },
]
