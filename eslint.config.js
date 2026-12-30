import js from '@eslint/js';
import globals from 'globals';
import playwright from 'eslint-plugin-playwright';

export default [
  { ignores: ['node_modules', 'playwright-report', 'test-results'] },
  js.configs.recommended,
  { languageOptions: { globals: globals.node } },
  { ...playwright.configs['flat/recommended'], files: ['tests/**/*.js'] },
];
