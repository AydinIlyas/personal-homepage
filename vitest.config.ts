/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

/**
 * Vitest config.
 *
 * `getViteConfig` wraps Astro's own Vite setup, so tests can import `.astro`
 * components (rendered through the Container API) and use the same aliases and
 * plugins as the real build.
 */
export default getViteConfig({
	test: {
		include: ['src/**/*.test.ts'],
	},
});
