import base from '@wikibonsai/soil-kit/eslint/svelte';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
  ...base,
  {
    files: ['**/*.svelte'],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
    // svelte-check covers undefined names in <script lang="ts"> blocks
    rules: { 'no-undef': 'off' },
  },
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      }],
    },
  },
  { ignores: ['.svelte-kit/', 'build/', 'dist/', 'coverage/', 'node_modules/', 'static/', 'android/', 'ios/'] },
];
