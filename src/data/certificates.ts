/** Awards and courses. The page shows awards first, then the newest year first. */
import type { Text } from '../lib/i18n';

export interface Certificate {
	title: Text;
	issuer: string;
	year: number;
	type: 'award' | 'course';
}

export const certificates: Certificate[] = [
	{
		title: {
			en: '1st place at Sakarya University, CodeMasters Competition 2023',
			de: '1. Platz an der Sakarya University beim CodeMasters Wettbewerb 2023',
		},
		issuer: 'OBSS',
		year: 2023,
		type: 'award',
	},
	{ title: 'Machine Learning Specialization (Andrew Ng)', issuer: 'Coursera', year: 2023, type: 'course' },
	{ title: 'Data Structures and Algorithms: Deep Dive Using Java', issuer: 'Udemy', year: 2022, type: 'course' },
	{ title: 'Complete C# Masterclass', issuer: 'Udemy', year: 2021, type: 'course' },
];
