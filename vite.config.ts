import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { minify } from 'html-minifier-terser';
import { visualizer } from 'rollup-plugin-visualizer';

function htmlMinifier(): Plugin {
  return {
    name: 'html-minifier',
    transformIndexHtml: {
      order: 'post',
      handler: async (html) =>
        minify(html, {
          collapseBooleanAttributes: true,
          collapseInlineTagWhitespace: true,
          collapseWhitespace: true,
          conservativeCollapse: true,
          minifyCSS: true,
          minifyJS: true,
          removeComments: true,
          removeRedundantAttributes: true,
          removeScriptTypeAttributes: true,
          removeStyleLinkTypeAttributes: true,
          useShortDoctype: true,
        }),
    },
  };
}

const analyze = process.env.ANALYZE === '1';

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [
    react(),
    tailwindcss(),
    htmlMinifier(),
    ...(analyze
      ? [
          visualizer({
            template: 'raw-data',
            filename: 'bundle-stats.json',
            gzipSize: true,
            brotliSize: true,
          }),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    minify: 'oxc',
    terserOptions: {
      compress: { passes: 2 },
      format: { comments: false },
    },
    cssMinify: 'lightningcss',
    cssCodeSplit: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    globals: true,
  },
});
