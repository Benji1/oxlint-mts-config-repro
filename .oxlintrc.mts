import { defineConfig } from 'oxlint';

export default defineConfig({
  plugins: ['typescript'],
  options: {
    // This tells oxlint to enable type-aware linting — equivalent to --type-aware on the CLI.
    // The CLI respects this (npm run lint works). The VSCode extension does NOT: it cannot
    // execute the .mts module to extract the options block, so typeAware is silently dropped.
    typeAware: true,
  },
  rules: {
    'typescript/no-deprecated': 'error',
  },
});
