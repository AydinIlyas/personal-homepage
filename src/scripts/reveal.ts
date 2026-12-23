/**
 * Scroll-reveal behaviour.
 *
 * Any element with a `data-reveal` attribute starts hidden (see the
 * `.js [data-reveal]` rule in global.css) and gets the `is-visible` class
 * the first time it scrolls into view. Each element is revealed once and
 * then unobserved, so scrolling back up does not replay the animation.
 *
 * Stagger: put `style="--reveal-delay: 120ms"` on an element to delay it.
 *
 * Called once per page from Layout.astro. If IntersectionObserver is
 * missing (very old browsers), everything is shown at once, so content
 * is never stuck hidden.
 *
 * @param root - Where to look for `[data-reveal]` elements. Defaults to the whole document.
 */
export function initReveal(root: ParentNode = document): void {
	const targets = root.querySelectorAll<HTMLElement>('[data-reveal]');
	if (!('IntersectionObserver' in window)) {
		targets.forEach((el) => el.classList.add('is-visible'));
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		},
		// Fire a little before the element is fully on screen, but not at the very bottom edge.
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
	);

	targets.forEach((el) => observer.observe(el));
}
