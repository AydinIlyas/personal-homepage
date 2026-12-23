/** Degrees. Entries may be in any order; the page sorts them newest first. */
import type { Text } from '../lib/i18n';

export interface Education {
	degree: Text;
	school: string;
	country: Text;
	/** "MM/YYYY" */
	start: string;
	/** "MM/YYYY"; leave out while ongoing. */
	end?: string;
	grade?: Text;
}

export const education: Education[] = [
	{
		degree: 'Bachelor of Science – Computer Engineering',
		school: 'Sakarya University',
		country: { en: 'Türkiye', de: 'Türkei' },
		start: '08/2021',
		end: '06/2025',
		grade: { en: 'Final grade: 1.5 (very good, German scale)', de: 'Abschlussnote: 1,5 (sehr gut)' },
	},
];
