/** Work experience. Entries may be in any order; the page sorts them newest first. */
import type { Text } from '../lib/i18n';

export interface Job {
	role: Text;
	company: string;
	country: Text;
	/** "MM/YYYY" */
	start: string;
	/** "MM/YYYY"; leave out for the current job. */
	end?: string;
	note?: Text;
	highlights: Text[];
}

/** The client banks may be named in text only: no logos, no implied endorsement. */
export const jobs: Job[] = [
	{
		role: { en: 'Full-Stack Developer (Java/React)', de: 'Full-Stack-Entwickler (Java/React)' },
		company: '32 Bit Bilgisayar Hizmetleri San. ve Tic. Ltd. Şti.',
		country: { en: 'Türkiye', de: 'Türkei' },
		start: '08/2023',
		note: {
			en: 'Part-time during my studies, full-time during semester breaks, permanent full-time since 07/2025',
			de: 'Teilzeit während der Studienzeit, Vollzeit in den Semesterferien, seit 07/2025 in Vollzeit angestellt',
		},
		highlights: [
			{
				en: 'Developed and optimized foreign exchange trading applications for Garanti Bank, Odea Bank and Hayat Bank with Spring Boot (backend) and React TypeScript (frontend)',
				de: 'Entwicklung und Optimierung von Devisenhandelsanwendungen für Garanti Bank, Odea Bank und Hayat Bank mit Spring Boot (Backend) und React TypeScript (Frontend)',
			},
			{
				en: 'Built an auditing and monitoring system with AOP, RabbitMQ and dashboards for centralized error analysis and runtime monitoring',
				de: 'Aufbau eines Auditing- und Monitoring-Systems mit AOP, RabbitMQ und Dashboards zur zentralen Fehleranalyse und Laufzeitüberwachung',
			},
			{
				en: 'Introduced Micrometer Tracing (trace/span IDs) and extended the Spring Cloud Config Server with runtime updates (@RefreshScope)',
				de: 'Einführung von Micrometer Tracing (Trace-/Span-IDs) und Erweiterung des Spring Cloud Config Servers um Runtime-Updates (@RefreshScope)',
			},
			{
				en: 'Implemented secure session management with WebSocket authentication (Bearer) and a Hazelcast connection manager',
				de: 'Umsetzung eines sicheren Session-Managements durch WebSocket-Authentifizierung (Bearer) und Hazelcast-Connection-Manager',
			},
			{
				en: 'Enhanced admin features (monitoring, bug fixes, usability improvements)',
				de: 'Weiterentwicklung von Admin-Funktionalitäten (Monitoring, Bugfixes, Usability-Verbesserungen)',
			},
			{
				en: 'Work in an agile Scrum team, actively contributing to sprint planning, reviews and retrospectives',
				de: 'Mitarbeit im agilen Scrum-Team mit aktiver Beteiligung an Sprint Planning, Reviews und Retrospektiven',
			},
		],
	},
];
