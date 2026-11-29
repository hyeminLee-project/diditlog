import { defineConfig } from 'astro/config';

// 사용자 도메인 https://hyeminly.blog 에 맞춘 설정입니다.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://hyeminly.blog',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
});
