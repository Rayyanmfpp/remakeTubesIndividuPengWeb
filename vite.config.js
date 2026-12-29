import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import purgecssPkg from '@fullhuman/postcss-purgecss';

const purgeCSSPlugin = purgecssPkg.purgeCSSPlugin || purgecssPkg;

export default defineConfig(({ command }) => ({
  plugins: [react()],
  css: {
    postcss: {
      plugins:
        command === 'build'
          ? [
              purgeCSSPlugin({
                content: ['./index.html', './src/**/*.{js,jsx}'],
                safelist: [
                  'show',
                  'collapse',
                  'navbar-collapse',
                  'text-bg-success',
                  'text-bg-warning',
                  'alert-danger',
                  'alert-secondary',
                  'alert-info',
                  'alert-warning',
                ],
              }),
            ]
          : [],
    },
  },
}));
