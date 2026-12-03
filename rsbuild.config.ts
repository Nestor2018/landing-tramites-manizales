import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginSass } from '@rsbuild/plugin-sass';

export default defineConfig({
  plugins: [pluginReact(), pluginSass()],
  html: {
    template: './index.html',
  },
  source: {
    entry: {
      index: './src/index.tsx',
    },
  },
  output: {
    minify: true,
    cleanDistPath: true,
    // GitHub Pages project site: assets are served under /<repo-name>/
    assetPrefix: '/landing-tramites-manizales/',
  },
});
