const js = require('@eslint/js');
const prettier = require('eslint-config-prettier');

module.exports = [
  js.configs.recommended,
  {
    ignores: ['node_modules/', 'dist/', 'scripts/', 'package-lock.json'],
  },
  prettier,
];
