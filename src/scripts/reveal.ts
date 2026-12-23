/**
 * Scroll motion for the page, built with GSAP ScrollTrigger.
 *
 * - `[data-settle]`: the element starts slightly lower and smaller and settles
 *   into place once, when it scrolls into view. It is not tied to the scroll
 *   position, so a panel never rests half-way when the visitor stops. It never
 *   fades, so its text is readable at every moment, also if this script fails.
 * - `[data-drift]`: the element moves at a slightly different speed than the
 *   page while the hero scrolls away. The value is the distance in pixels
 *   (negative moves up).
 * - `[data-header]`: gets the `is-stuck` class once the page has scrolled.
 *
 * With reduced motion, only the header class is applied.
 *
 * Called once per page from Layout.astro.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** How far below its final place a panel starts, in pixels. */
const SETTLE_DISTANCE = 80;

export function initMotion(): void {
	gsap.registerPlugin(ScrollTrigger);

	const header = document.querySelector('[data-header]');
	if (header) {
		// `end` lies far below the page on purpose: with 'max' the class would be removed at the very bottom.
		ScrollTrigger.create({ start: 24, end: 9999999, toggleClass: { targets: header, className: 'is-stuck' } });
	}

	// matchMedia undoes the animations by itself if the setting changes.
	gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
		gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((element) => {
			gsap.to(element, {
				y: Number(element.dataset.drift),
				ease: 'none',
				scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: 0.4 },
			});
		});

		gsap.utils.toArray<HTMLElement>('[data-settle]').forEach((element) => {
			gsap.from(element, {
				y: SETTLE_DISTANCE,
				// A link to a panel that has not settled yet would stop too high by exactly
				// this distance, so its scroll margin is larger until it has settled.
				scrollMarginTop: parseFloat(getComputedStyle(element).scrollMarginTop) + SETTLE_DISTANCE,
				scale: 0.955,
				transformOrigin: '50% 0%',
				duration: 1.1,
				ease: 'power3.out',
				scrollTrigger: { trigger: element, start: 'top 96%', once: true },
			});
		});
	});
}
