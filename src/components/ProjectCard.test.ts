import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import type { Project } from '../data/projects';
import ProjectCard from './ProjectCard.astro';

const minimal: Project = {
	title: 'Demo',
	period: '2025',
	context: { en: 'Team project', de: 'Teamprojekt' },
	summary: { en: 'An English summary.', de: 'Eine deutsche Zusammenfassung.' },
	tech: ['Java', 'Kafka'],
};

describe('ProjectCard', () => {
	let container: AstroContainer;
	beforeAll(async () => {
		container = await AstroContainer.create();
	});
	const render = (project: Project, locale: 'en' | 'de' = 'en') =>
		container.renderToString(ProjectCard, { props: { project, locale } });

	it('shows title, context, period, summary and technologies', async () => {
		const html = await render(minimal);
		for (const text of ['Demo', 'Team project', '2025', 'An English summary.', 'Java', 'Kafka']) {
			expect(html).toContain(text);
		}
	});

	it('shows the texts of the page language', async () => {
		const html = await render(minimal, 'de');
		expect(html).toContain('Eine deutsche Zusammenfassung.');
		expect(html).not.toContain('An English summary.');
	});

	it('leaves out features, role, image and link when they are empty', async () => {
		const html = await render({ ...minimal, features: [], myRole: [] });
		expect(html).not.toContain('<h4');
		expect(html).not.toContain('<img');
		expect(html).not.toContain('<a ');
	});

	it('shows features, role and link when they are set', async () => {
		const html = await render({ ...minimal, features: ['Posts'], myRole: ['Backend'], link: 'https://example.com/' });
		expect(html).toContain('Features');
		expect(html).toContain('My role');
		expect(html).toContain('href="https://example.com/"');
	});
});
