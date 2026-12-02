// Настройки сайта. Astro собирает обычные HTML-страницы в папку dist/.
import { defineConfig } from 'astro/config';

export default defineConfig({
  build: { format: 'directory' },
});
