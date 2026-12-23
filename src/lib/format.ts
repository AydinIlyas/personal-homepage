/**
 * Small, pure helpers for formatting and ordering homepage content.
 *
 * They live here, not inside components, so they can be unit tested
 * without rendering anything (see format.test.ts). None of them mutate
 * their input.
 */
import { t, type Locale, type Localized } from './i18n';

/** Shown instead of an end date for something that has not ended yet. */
export const PRESENT_LABEL: Localized = { en: 'present', de: 'heute' };

/**
 * Turns "MM/YYYY" into a number that sorts chronologically.
 *
 * @throws {RangeError} If the value is not a real month in "MM/YYYY" form.
 */
export function monthIndex(value: string): number {
	const match = /^(0[1-9]|1[0-2])\/(\d{4})$/.exec(value);
	if (!match) throw new RangeError(`expected a date as "MM/YYYY", got "${value}"`);
	return Number(match[2]) * 12 + Number(match[1]) - 1;
}

/**
 * Formats a month range such as "08/2021 – 06/2025" or "08/2023 – present".
 *
 * @param start - First month as "MM/YYYY".
 * @param end - Last month as "MM/YYYY"; leave out while ongoing.
 * @param locale - Language of the "present" label.
 * @throws {RangeError} If a date is malformed or `end` is before `start`. We
 *   throw because a reversed range is almost certainly a typo in the data.
 */
export function formatMonthRange(start: string, end: string | undefined, locale: Locale): string {
	const from = monthIndex(start);
	if (end === undefined) return `${start} – ${t(PRESENT_LABEL, locale)}`;
	if (monthIndex(end) < from) throw new RangeError(`end (${end}) is before start (${start})`);
	return `${start} – ${end}`;
}

/** Minimal shape needed to order dated entries. */
export interface Dated {
	start: string;
	end?: string;
}

/**
 * Orders entries newest first: ongoing ones, then by `end`, then by `start`.
 * Fully equal entries keep their original order.
 */
export function sortNewestFirst<T extends Dated>(entries: readonly T[]): T[] {
	const endKey = (e: Dated) => (e.end === undefined ? Number.MAX_SAFE_INTEGER : monthIndex(e.end));
	return [...entries].sort((a, b) => endKey(b) - endKey(a) || monthIndex(b.start) - monthIndex(a.start));
}

/** Orders certificates: awards before courses, then newest year first. */
export function sortCertificates<T extends { type: 'award' | 'course'; year: number }>(entries: readonly T[]): T[] {
	const rank = (e: T) => (e.type === 'award' ? 0 : 1);
	return [...entries].sort((a, b) => rank(a) - rank(b) || b.year - a.year);
}
