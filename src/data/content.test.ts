import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it, vi } from 'vitest';
import SiteFooter from '../components/SiteFooter.astro';
import SiteHeader from '../components/SiteHeader.astro';
import { content, siteLocales } from './index';
import { hasAllTexts } from '../lib/i18n';

vi.mock('./contacts', () => ({
	contacts: [
		{ type: 'email', value: 'shown@example.com', public: true },
		{ type: 'github', value: 'https://github.com/hidden', public: false },
	],
}));

describe('site content', () => {
	it('is complete in English and German', () => {
		expect(hasAllTexts(content, 'en')).toBe(true);
		expect(hasAllTexts(content, 'de')).toBe(true);
	});

	it('contains no open [placeholder] from the brief', () => {
		const { contacts: _mocked, ...real } = content;
		expect(JSON.stringify(real)).not.toMatch(/\[[^\]"{[]*(\.\.\.|username|URL|more)[^\]"]*\]/);
	});
});

describe('language switch', () => {
	it('links every complete language, marks the current one and hides Turkish', async () => {
		const container = await AstroContainer.create();
		const html = await container.renderToString(SiteHeader, { props: { locale: 'de' } });
		expect(siteLocales).toEqual(['en', 'de']);
		expect(html).toMatch(/href="\/de\/"[^>]*aria-current="true"/);
		expect(html).toMatch(/href="\/"[^>]*lang="en"/);
		expect(html).not.toContain('Türkçe');
	});
});

describe('contact section', () => {
	it('shows public contacts only', async () => {
		const container = await AstroContainer.create();
		const html = await container.renderToString(SiteFooter, { props: { locale: 'en' } });
		expect(html).toContain('mailto:shown@example.com');
		expect(html).not.toContain('github.com/hidden');
	});
});
