/** Spoken languages, in the order they are shown. */
import type { Text } from '../lib/i18n';

export interface SpokenLanguage {
	name: Text;
	level: Text;
}

export const spokenLanguages: SpokenLanguage[] = [
	{ name: { en: 'German', de: 'Deutsch' }, level: { en: 'native', de: 'Muttersprache' } },
	{ name: { en: 'Turkish', de: 'Türkisch' }, level: { en: 'native', de: 'Muttersprache' } },
	{ name: { en: 'English', de: 'Englisch' }, level: 'B2' },
];
