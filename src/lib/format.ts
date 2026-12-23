/**
 * Small, pure helpers for formatting and ordering homepage content.
 *
 * They live here, not inside components, so they can be unit tested
 * without rendering anything (see format.test.ts). None of them mutate
 * their input.
 */

/** Label shown for a role that has not ended yet. */
export const PRESENT_LABEL = 'Present';

/**
 * Formats a year range for the experience timeline.
 *
 * @param start - First year (a whole number, e.g. 2019).
 * @param end - Last year, or `null`/`undefined` for an ongoing role.
 * @returns `"2019 – 2022"`, `"2022 – Present"` for ongoing roles, or a single
 *   year (`"2021"`) when start and end are equal. The separator is an en dash
 *   with thin spacing, as is usual in editorial typography.
 * @throws {RangeError} If a year is not an integer, or `end` is before `start`.
 *   We throw instead of silently swapping, because a reversed range in the
 *   data is almost certainly a typo that should be fixed at the source.
 */
export function formatDateRange(start: number, end?: number | null): string {
	if (!Number.isInteger(start)) {
		throw new RangeError(`start must be an integer year, got ${start}`);
	}
	if (end == null) return `${start} – ${PRESENT_LABEL}`;
	if (!Number.isInteger(end)) {
		throw new RangeError(`end must be an integer year, got ${end}`);
	}
	if (end < start) {
		throw new RangeError(`end (${end}) is before start (${start})`);
	}
	return end === start ? String(start) : `${start} – ${end}`;
}

/** Minimal shape needed to order experience entries. */
export interface Dated {
	start: number;
	end?: number | null;
}

/**
 * Orders experience entries newest first, for the timeline.
 *
 * Rules: ongoing roles (`end` null/undefined) come first; then by `end`
 * descending; ties are broken by `start` descending. Entries that are fully
 * equal keep their original order (Array#sort is stable).
 *
 * @param entries - Entries in any order. Not mutated.
 * @returns A new, sorted array (empty in, empty out).
 */
export function sortExperience<T extends Dated>(entries: readonly T[]): T[] {
	const endKey = (e: Dated) => e.end ?? Number.POSITIVE_INFINITY;
	return [...entries].sort((a, b) => endKey(b) - endKey(a) || b.start - a.start);
}

/** Minimal shape of a `work` collection entry needed for ordering. */
export interface Orderable {
	data: { order: number; year: number };
}

/**
 * Orders case studies for the Selected Work grid and the "next project" link.
 *
 * Sorted by the hand-picked `order` field ascending (1 shows first). When two
 * projects share an `order`, the newer `year` comes first. Projects that are
 * fully equal keep their original order.
 *
 * @param projects - Collection entries in any order. Not mutated.
 * @returns A new, sorted array.
 */
export function sortProjects<T extends Orderable>(projects: readonly T[]): T[] {
	return [...projects].sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

/**
 * Zero-pads an index for editorial numbering (`0` → `"01"`).
 *
 * @param index - Zero-based position. Numbers from 99 up are not padded further.
 */
export function indexLabel(index: number): string {
	return String(index + 1).padStart(2, '0');
}
