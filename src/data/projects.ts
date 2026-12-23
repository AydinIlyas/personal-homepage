/** Projects, in the order they are shown. The first one gets the large panel. */
import type { ImageMetadata } from 'astro';
import type { Text } from '../lib/i18n';

export interface Project {
	title: string;
	/** Shown as written, e.g. "2025" or "05/2023 – 07/2023". */
	period: string;
	context: Text;
	summary: Text;
	features?: Text[];
	/** What Ilyas did himself. */
	myRole?: Text[];
	tech: string[];
	/** Import the file from src/assets/ so Astro can optimise it. `alt` describes the picture. */
	image?: { src: ImageMetadata; alt: Text };
	/** Full https:// URL. */
	link?: string;
}

export const projects: Project[] = [
	{
		// Wording rule from the owner: a 2025 university project. Never describe
		// it as live or launched, and never mention users or its release status.
		title: 'Campuson',
		period: '2025',
		context: { en: 'University team project', de: 'Teamprojekt im Studium' },
		summary: {
			en: 'A social media platform inspired by apps like Instagram, with a Spring Boot backend and a React Native mobile app.',
			de: 'Eine Social-Media-Plattform nach dem Vorbild von Apps wie Instagram, mit Spring-Boot-Backend und mobiler App in React Native.',
		},
		features: [
			{ en: 'Messaging', de: 'Nachrichten' },
			{ en: 'Posts', de: 'Beiträge' },
			{ en: 'Stories', de: 'Storys' },
		],
		myRole: [
			{
				en: 'Led the project and worked hands-on on the backend and mobile app',
				de: 'Leitung des Projekts und aktive Entwicklung von Backend und mobiler App',
			},
			{
				en: 'Provisioned the DigitalOcean Droplet, built the Kubernetes setup and configured the VPN',
				de: 'Bereitstellung des DigitalOcean Droplets, Aufbau der Kubernetes-Umgebung und Einrichtung des VPN',
			},
		],
		tech: ['Spring Boot', 'React Native', 'Kafka', 'WebSocket', 'Kubernetes', 'DigitalOcean'],
	},
	{
		title: 'CVQS',
		period: '05/2023 – 07/2023',
		context: 'Sakarya University',
		summary: {
			en: 'A sample microservices project built with Spring Boot for tracking vehicle errors. Each service is responsible for a specific function and communicates with the others through RESTful APIs.',
			de: 'Ein Microservices-Beispielprojekt mit Spring Boot zur Erfassung von Fahrzeugfehlern. Jeder Service übernimmt eine bestimmte Funktion und kommuniziert über RESTful APIs mit den anderen.',
		},
		myRole: [
			{
				en: 'Solo project, designed and developed on my own',
				de: 'Einzelprojekt, eigenständig konzipiert und entwickelt',
			},
		],
		tech: ['Spring Boot', 'Hibernate', 'REST APIs', 'Java', 'Microservices', 'SQL Server'],
	},
];
