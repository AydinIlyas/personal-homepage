/**
 * Everything personal about the site owner, in one place.
 *
 * ALL VALUES ARE DUMMY DATA. To make the site yours, edit this file (and the
 * case studies in src/content/work/); components only read from here, so
 * no markup needs to change.
 */

/** A link to a profile elsewhere, shown in the footer. */
export interface SocialLink {
	label: string;
	href: string;
}

/**
 * One role on the experience timeline.
 * `end: null` means the role is ongoing (shown as "Present").
 */
export interface ExperienceEntry {
	start: number;
	end: number | null;
	role: string;
	org: string;
	location: string;
	summary: string;
}

/** A large figure shown beside the About text, e.g. "12+ years". */
export interface Stat {
	value: string;
	label: string;
}

export interface Profile {
	name: string;
	/** Short first name, used in the wordmark. */
	firstName: string;
	role: string;
	location: string;
	/** Short line under the hero headline. */
	tagline: string;
	/** Paragraphs of the About section. The first gets a drop cap. */
	bio: string[];
	/** When set, a pulsing dot shows this status in the hero. Use null to hide it. */
	availability: string | null;
	email: string;
	socials: SocialLink[];
	stats: Stat[];
	/** Words that scroll in the marquee strip. */
	disciplines: string[];
	experience: ExperienceEntry[];
	/** Skills/tools, grouped by heading. */
	toolkit: { heading: string; items: string[] }[];
}

export const profile: Profile = {
	name: 'Ilyas Aydin',
	firstName: 'Mara',
	role: 'Independent designer & art director',
	location: 'Berlin, DE',
	tagline:
		'I design identities, interfaces and printed matter for people who care about the details nobody asks for.',
	bio: [
		'For over a decade I have worked where type, systems and storytelling meet: first in agencies, then in-house at a product company, and now on my own studio practice.',
		'My work starts with editing more than drawing: finding the one idea that a brand, product or book can hold onto, then building a visual language strict enough to scale and loose enough to surprise.',
		'Outside client work I teach editorial design, collect Swiss posters and print a small risograph zine twice a year.',
	],
	availability: 'Booking projects for spring 2027',
	email: 'hello@example.com',
	socials: [
		{ label: 'Instagram', href: 'https://instagram.com/' },
		{ label: 'Are.na', href: 'https://are.na/' },
		{ label: 'LinkedIn', href: 'https://linkedin.com/' },
		{ label: 'Read.cv', href: 'https://read.cv/' },
	],
	stats: [
		{ value: '12+', label: 'Years practising' },
		{ value: '60', label: 'Brands shaped' },
		{ value: '4', label: 'Design awards' },
	],
	disciplines: [
		'Brand identity',
		'Art direction',
		'Editorial design',
		'Type systems',
		'Product interfaces',
		'Motion',
		'Print & riso',
	],
	experience: [
		{
			start: 2022,
			end: null,
			role: 'Founder & creative director',
			org: 'Studio Lindqvist',
			location: 'Berlin',
			summary: 'Independent practice for cultural institutions, startups and publishers.',
		},
		{
			start: 2018,
			end: 2022,
			role: 'Lead brand designer',
			org: 'Northwind (product company)',
			location: 'Stockholm',
			summary: 'Built and led a brand team of five; owned the design system and the 2020 rebrand.',
		},
		{
			start: 2015,
			end: 2018,
			role: 'Senior designer',
			org: 'Form & Field Agency',
			location: 'Copenhagen',
			summary: 'Identities and campaigns for clients in retail, hospitality and culture.',
		},
		{
			start: 2013,
			end: 2015,
			role: 'Junior designer',
			org: 'Atelier Grau',
			location: 'Zurich',
			summary: 'Books, exhibition graphics and a lot of kerning.',
		},
	],
	toolkit: [
		{ heading: 'Disciplines', items: ['Identity systems', 'Art direction', 'Editorial & book', 'UI & design systems'] },
		{ heading: 'Tools', items: ['Figma', 'Adobe InDesign', 'Glyphs', 'After Effects', 'Risograph'] },
		{ heading: 'Teaching', items: ['UdK Berlin, guest lecturer', 'Workshops on type & grids'] },
	],
};
