// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://aifluency.ge',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
    // resvg-js Node-ის ნატიური მოდულია: build-ში bundle-ში არ ვაერთიანებთ.
    ssr: { external: ['@resvg/resvg-js'] },
    optimizeDeps: { exclude: ['@resvg/resvg-js'] },
  },
});
