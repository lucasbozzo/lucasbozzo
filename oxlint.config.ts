import { base } from '@lucasbozzo/oxlint-config/base'
import { jsdoc } from '@lucasbozzo/oxlint-config/jsdoc'
import { react } from '@lucasbozzo/oxlint-config/react'
import { tanstackIgnorePatterns } from '@lucasbozzo/oxlint-config/tanstack'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [base(), jsdoc(), react()],
  jsPlugins: ['@shadcn/lint'],
  settings: {
    'jsx-a11y': {
      components: {
        DrawerClose: 'button',
        DrawerTrigger: 'button',
        HoverCardTrigger: 'span',
        SelectTrigger: 'button',
      },
    },
    shadcn: {
      ui: '#/components/ui',
    },
  },
  rules: {
    'shadcn/no-arbitrary-values': ['error', { allow: ['layout', 'pt-[11dvh]'] }],
    'shadcn/no-inline-styles': 'error',
    'shadcn/no-raw-colors': 'error',
    'shadcn/no-restyle': ['error', { allow: ['layout'] }],
    'shadcn/no-unknown-classes': 'error',
    'shadcn/require-static-classes': 'error',
  },
  env: { browser: true, node: true },
  ignorePatterns: [...tanstackIgnorePatterns, 'src/paraglide/**'],
  overrides: [
    {
      files: ['src/{components,hooks,lib,types,utils}/**'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                regex: '(^|/)(features|routes)/',
                message: 'Shared code cannot import features or routes.',
              },
            ],
          },
        ],
      },
    },
    {
      files: ['src/features/**'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              {
                regex: '(^|/)routes/',
                message: 'Features cannot import routes.',
              },
              {
                regex: '^[#@]/features/|^\\.\\./\\.\\./',
                message:
                  "Features cannot import each other. Compose them in a route, and import a feature's own files by relative path.",
              },
            ],
          },
        ],
      },
    },
  ],
})
