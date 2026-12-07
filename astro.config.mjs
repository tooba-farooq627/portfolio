import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tooba-farooq627.github.io',
  base: '/portfolio',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  server: { host: '127.0.0.1', port: 4321 },
});
