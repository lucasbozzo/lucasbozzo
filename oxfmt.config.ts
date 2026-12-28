import { base } from '@lucasbozzo/oxfmt-config/base'
import { tanstackIgnorePatterns } from '@lucasbozzo/oxfmt-config/tanstack'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...base(),
  sortTailwindcss: {
    stylesheet: './src/styles.css',
    functions: ['clsx', 'cn', 'cva', 'twMerge'],
  },
  ignorePatterns: [
    ...tanstackIgnorePatterns,
    '.claude/skills/**',
    'pnpm-lock.yaml',
    'skills-lock.json',
    'src/paraglide/**',
    'project.inlang/cache/**',
  ],
})
