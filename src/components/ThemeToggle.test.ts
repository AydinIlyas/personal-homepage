import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ThemeToggle from './ThemeToggle.astro';

describe('ThemeToggle', () => {
	it('renders an accessible toggle button that starts unpressed', async () => {
		const container = await AstroContainer.create();
		const html = await container.renderToString(ThemeToggle);

		expect(html).toMatch(/<button[^>]*type="button"/);
		expect(html).toContain('data-theme-toggle');
		expect(html).toContain('aria-pressed="false"');
		expect(html).toContain('aria-label="Dark theme"');
	});

	it('hides the decorative icon from assistive tech', async () => {
		const container = await AstroContainer.create();
		const html = await container.renderToString(ThemeToggle);
		expect(html).toMatch(/<svg[^>]*aria-hidden="true"/);
	});
});
