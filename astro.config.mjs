// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// Tailwind v4 runs as a Vite plugin; the design tokens live in src/styles/global.css.
	vite: {
		plugins: [tailwindcss()],
	},
});
