import { defineConfig } from 'vite';
import tailwind from '@tailwindcss/postcss';
export default defineConfig({ esbuild: { jsx: 'automatic' }, css: { postcss: { plugins: [tailwind()] } } });
