import { describe, expect, it } from 'vitest';
import { availableLocales, hasAllTexts, localePath, t } from './i18n';

describe('t', () => {
	it('returns the text in the requested language', () => {
		expect(t({ en: 'Skills', de: 'Kenntnisse' }, 'de')).toBe('Kenntnisse');
	});

	it('returns a plain string unchanged in every language', () => {
		expect(t('Spring Boot', 'en')).toBe('Spring Boot');
		expect(t('Spring Boot', 'tr')).toBe('Spring Boot');
	});

	it('throws instead of falling back when a translation is missing', () => {
		expect(() => t({ en: 'Skills', de: 'Kenntnisse' }, 'tr')).toThrow(/Missing "tr"/);
	});
});

describe('localePath', () => {
	it('serves English at the root and other languages in a folder', () => {
		expect(localePath('en')).toBe('/');
		expect(localePath('de')).toBe('/de/');
	});
});

describe('hasAllTexts', () => {
	it('finds a missing text deep inside lists and objects', () => {
		const content = { jobs: [{ role: { en: 'a', de: 'b', tr: 'c' }, highlights: [{ en: 'a', de: 'b' }] }] };
		expect(hasAllTexts(content, 'de')).toBe(true);
		expect(hasAllTexts(content, 'tr')).toBe(false);
	});

	it('treats an empty translation as missing', () => {
		expect(hasAllTexts({ en: 'a', de: ' ' }, 'de')).toBe(false);
	});

	it('accepts null, undefined and empty lists', () => {
		expect(hasAllTexts([null, undefined, []], 'tr')).toBe(true);
	});
});

describe('availableLocales', () => {
	it('leaves out Turkish while one text is missing', () => {
		expect(availableLocales([{ en: 'a', de: 'b', tr: 'c' }, { en: 'a', de: 'b' }])).toEqual(['en', 'de']);
	});

	it('offers Turkish once every text exists', () => {
		expect(availableLocales([{ en: 'a', de: 'b', tr: 'c' }])).toEqual(['en', 'de', 'tr']);
	});
});
