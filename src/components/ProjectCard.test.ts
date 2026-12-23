import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import ProjectCard from './ProjectCard.astro';

const baseProps = {
	slug: 'kontur-museum',
	index: 0,
	title: 'Kontur Museum',
	client: 'Kontur Museum of Applied Arts',
	year: 2025,
	summary: 'A modular identity.',
	tags: ['Identity', 'Wayfinding'],
	hue: 228,
};

describe('ProjectCard', () => {
	let container: AstroContainer;
	beforeAll(async () => {
		container = await AstroContainer.create();
	});

	it('links to the case-study page for its slug', async () => {
		const html = await container.renderToString(ProjectCard, { props: baseProps });
		expect(html).toContain('href="/work/kontur-museum/"');
	});

	it('shows the title, client, two-digit number and year', async () => {
		const html = await container.renderToString(ProjectCard, { props: { ...baseProps, index: 2 } });
		expect(html).toContain('Kontur Museum');
		expect(html).toContain('Kontur Museum of Applied Arts');
		expect(html).toMatch(/03\s*\/\s*2025/);
	});

	it('passes the hue to the generated cover as a CSS variable', async () => {
		const html = await container.renderToString(ProjectCard, { props: baseProps });
		expect(html).toContain('--h: 228');
	});

	it('renders one item per tag, and no tag list when there are none', async () => {
		const withTags = await container.renderToString(ProjectCard, { props: baseProps });
		expect(withTags.match(/<li\b/g)).toHaveLength(2);

		const noTags = await container.renderToString(ProjectCard, { props: { ...baseProps, tags: [] } });
		expect(noTags).not.toContain('aria-label="Tags"');
	});

	it('uses the wide cover ratio only when wide is set', async () => {
		const wide = await container.renderToString(ProjectCard, { props: { ...baseProps, wide: true } });
		const narrow = await container.renderToString(ProjectCard, { props: baseProps });
		expect(wide).toContain('aspect-[16/11]');
		expect(narrow).toContain('aspect-[4/5]');
	});
});
