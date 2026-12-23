/** Who the site is about: the hero texts and the Profile section. */
import type { Text } from '../lib/i18n';

export interface Profile {
	firstName: string;
	lastName: string;
	title: Text;
	/** One line under the title; also used as the page description. */
	subline: Text;
	/** Text of the Profile section. */
	text: Text;
}

export const profile: Profile = {
	firstName: 'Ilyas',
	lastName: 'Aydin',
	title: 'Software Engineer',
	subline: {
		en: 'Full-stack developer (Java/Spring Boot & React)',
		de: 'Full-Stack-Entwickler (Java/Spring Boot & React)',
	},
	text: {
		en: 'Full-stack developer (Java/Spring Boot & React) with a strong focus on cloud-native applications, data integration and microservice architectures. Over three years of experience developing backend systems for FinTech projects. Passionate about clean code, automation and scalable cloud solutions. Particularly interested in advancing data-driven systems and modern connected-vehicle technologies.',
		de: 'Full-Stack-Entwickler (Java/Spring Boot & React) mit starkem Fokus auf Cloud-native Anwendungen, Datenintegration und Microservice-Architekturen. Über drei Jahre Erfahrung in der Entwicklung von Backend-Systemen für FinTech-Projekte. Leidenschaft für sauberen Code, Automatisierung und skalierbare Cloud-Lösungen. Besonders interessiert an der Weiterentwicklung datengetriebener Systeme und moderner Connected-Vehicle-Technologien.',
	},
};
