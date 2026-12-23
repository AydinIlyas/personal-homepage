/**
 * Language support for the site.
 *
 * Every visible text is either a plain string (the same in all languages, e.g.
 * "Spring Boot") or a `Localized` object with one entry per language. English
 * and German are required by the type, so a missing translation fails
 * type-checking. Turkish is optional: the site offers it only once every
 * `Localized` text has a `tr` entry (see `availableLocales`).
 */

/** Languages the site can be published in, in the order the switch shows them. */
export const LOCALES = ['en', 'de', 'tr'] as const;
export type Locale = (typeof LOCALES)[number];

/** Served at "/"; all other languages are served at "/<locale>/". */
export const DEFAULT_LOCALE: Locale = 'en';

/** Languages that must always be complete. */
const REQUIRED_LOCALES: readonly Locale[] = ['en', 'de'];

/** Each language's name in that language, for the language switch. */
export const LOCALE_NAMES: Record<Locale, string> = { en: 'English', de: 'Deutsch', tr: 'Türkçe' };

export interface Localized {
	en: string;
	de: string;
	tr?: string;
}

/** A plain string is shared by all languages. */
export type Text = string | Localized;

/**
 * Returns a text in the given language.
 *
 * @throws {Error} If the text has no entry for that language. We throw instead
 *   of falling back to English, so a half-translated page cannot be published.
 */
export function t(text: Text, locale: Locale): string {
	if (typeof text === 'string') return text;
	const value = text[locale];
	if (value === undefined) throw new Error(`Missing "${locale}" text for "${text.en}"`);
	return value;
}

/** URL path of the homepage in a language, e.g. "/" or "/de/". */
export function localePath(locale: Locale): string {
	return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
}

/**
 * Checks whether every `Localized` text inside a value has a non-empty entry
 * for a language. Walks arrays and plain objects. An object counts as a text
 * when it has both an `en` and a `de` key.
 */
export function hasAllTexts(value: unknown, locale: Locale): boolean {
	if (Array.isArray(value)) return value.every((item) => hasAllTexts(item, locale));
	if (value === null || typeof value !== 'object') return true;
	if ('en' in value && 'de' in value) {
		const text = (value as Partial<Record<Locale, unknown>>)[locale];
		return typeof text === 'string' && text.trim() !== '';
	}
	return Object.values(value).every((item) => hasAllTexts(item, locale));
}

/**
 * Languages to publish for the given content: the required ones, plus any
 * optional one whose texts are all present.
 */
export function availableLocales(content: unknown): Locale[] {
	return LOCALES.filter((locale) => REQUIRED_LOCALES.includes(locale) || hasAllTexts(content, locale));
}
