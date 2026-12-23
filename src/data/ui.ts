/**
 * Interface texts that are not facts about Ilyas: section headings, buttons and
 * accessibility labels.
 */
import type { Localized } from '../lib/i18n';

/** Section ids (used as #anchors) and headings, in page order. */
export const sections = {
	profile: { en: 'Profile', de: 'Profil' },
	experience: { en: 'Experience', de: 'Berufserfahrung' },
	projects: { en: 'Projects', de: 'Projekte' },
	skills: { en: 'Skills', de: 'Technische Kenntnisse' },
	education: { en: 'Education', de: 'Studium' },
	certificates: { en: 'Certificates & Courses', de: 'Zertifikate & Kurse' },
	languages: { en: 'Languages', de: 'Sprachen' },
	contact: { en: 'Contact', de: 'Kontakt' },
} satisfies Record<string, Localized>;

export type SectionId = keyof typeof sections;

export const ui = {
	viewProjects: { en: 'View my projects', de: 'Meine Projekte ansehen' },
	contactMe: { en: 'Contact me', de: 'Kontakt aufnehmen' },
	skipToContent: { en: 'Skip to content', de: 'Zum Inhalt springen' },
	menu: { en: 'Menu', de: 'Menü' },
	sectionsNav: { en: 'Sections', de: 'Abschnitte' },
	languageNav: { en: 'Language', de: 'Sprache' },
	darkTheme: { en: 'Dark theme', de: 'Dunkles Design' },
	portraitAlt: { en: 'Portrait of Ilyas Aydin', de: 'Porträt von Ilyas Aydin' },
	features: { en: 'Features', de: 'Funktionen' },
	myRole: { en: 'My role', de: 'Meine Rolle' },
	technologies: { en: 'Technologies', de: 'Technologien' },
	viewProject: { en: 'View project', de: 'Projekt ansehen' },
	opensInNewTab: { en: '(opens in a new tab)', de: '(öffnet in neuem Tab)' },
	backToTop: { en: 'Back to top', de: 'Nach oben' },
} satisfies Record<string, Localized>;
