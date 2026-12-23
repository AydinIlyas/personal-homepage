/** Skills, grouped. By the owner's wish there are no percentages or skill bars. */
import type { Text } from '../lib/i18n';

export interface SkillGroup {
	name: Text;
	skills: Text[];
}

export const skillGroups: SkillGroup[] = [
	{
		name: { en: 'Programming languages', de: 'Programmiersprachen' },
		skills: [
			{ en: 'Java (main focus)', de: 'Java (Schwerpunkt)' },
			'TypeScript',
			'JavaScript',
			{ en: 'Basic knowledge: C++, C#, Python, C', de: 'Grundkenntnisse: C++, C#, Python, C' },
		],
	},
	{
		name: 'Frameworks & Messaging',
		skills: ['Spring Boot', 'Hibernate', 'Spring Cloud', 'React', 'REST APIs', 'WebSockets', 'RabbitMQ', 'Hazelcast', 'Kafka', 'Redis'],
	},
	{
		name: { en: 'Databases', de: 'Datenbanken' },
		skills: [
			'PostgreSQL',
			'MSSQL',
			'MySQL',
			{ en: 'SQL programming', de: 'SQL-Programmierung' },
			{ en: 'Database design', de: 'Datenbankdesign' },
			{ en: 'SQL queries', de: 'SQL-Abfragen' },
		],
	},
	{
		name: 'DevOps & Cloud',
		skills: ['Git', 'Docker', 'Kubernetes (k3s)', 'AWS (S3)', 'Linux', 'CI/CD (GitLab, GitHub Actions)'],
	},
	{
		name: 'Observability',
		skills: [
			'Micrometer Tracing',
			'AOP auditing',
			{ en: 'Centralized logging (RabbitMQ)', de: 'Zentrales Logging (RabbitMQ)' },
			'Dashboards',
		],
	},
	{ name: 'Testing', skills: ['JUnit 5', 'Mockito'] },
];
