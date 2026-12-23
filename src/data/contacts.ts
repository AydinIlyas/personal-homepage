/** Ways to get in touch, shown in the Contact section. */
export interface Contact {
	type: 'email' | 'github' | 'linkedin';
	/** An email address, or a full https:// URL. */
	value: string;
	/** Only entries with `public: true` ever reach the page. */
	public: boolean;
}

export const contacts: Contact[] = [
	{ type: 'email', value: 'ilyas.aydin.ce@gmail.com', public: true },
	{ type: 'github', value: 'https://github.com/AydinIlyas', public: true },
	{ type: 'linkedin', value: 'https://www.linkedin.com/in/ilyas-aydin-8051b623b', public: true },
];
