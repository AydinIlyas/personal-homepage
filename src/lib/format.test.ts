import { describe, expect, it } from 'vitest';
import { formatMonthRange, monthIndex, sortCertificates, sortNewestFirst } from './format';

describe('monthIndex', () => {
	it('orders months across a year boundary', () => {
		expect(monthIndex('01/2024') - monthIndex('12/2023')).toBe(1);
	});

	it('throws on malformed or impossible months', () => {
		for (const value of ['13/2024', '00/2024', '8/2023', '2023', '']) {
			expect(() => monthIndex(value)).toThrow(RangeError);
		}
	});
});

describe('formatMonthRange', () => {
	it('joins start and end with an en dash', () => {
		expect(formatMonthRange('08/2021', '06/2025', 'en')).toBe('08/2021 – 06/2025');
	});

	it('shows an ongoing entry in the page language', () => {
		expect(formatMonthRange('08/2023', undefined, 'en')).toBe('08/2023 – present');
		expect(formatMonthRange('08/2023', undefined, 'de')).toBe('08/2023 – heute');
	});

	it('throws when the end is before the start', () => {
		expect(() => formatMonthRange('08/2023', '07/2023', 'en')).toThrow(RangeError);
	});
});

describe('sortNewestFirst', () => {
	it('puts ongoing entries first, then the most recently ended', () => {
		const sorted = sortNewestFirst([
			{ id: 'a', start: '01/2013', end: '01/2015' },
			{ id: 'b', start: '01/2022' },
			{ id: 'c', start: '01/2015', end: '02/2018' },
		]);
		expect(sorted.map((e) => e.id)).toEqual(['b', 'c', 'a']);
	});

	it('breaks ties on the end by the later start', () => {
		const sorted = sortNewestFirst([
			{ id: 'older', start: '01/2016', end: '01/2020' },
			{ id: 'newer', start: '01/2019', end: '01/2020' },
		]);
		expect(sorted.map((e) => e.id)).toEqual(['newer', 'older']);
	});

	it('returns an empty list for empty input and does not mutate', () => {
		expect(sortNewestFirst([])).toEqual([]);
		const input = [{ start: '01/2010', end: '01/2011' }, { start: '01/2020' }];
		const copy = [...input];
		sortNewestFirst(input);
		expect(input).toEqual(copy);
	});
});

describe('sortCertificates', () => {
	it('puts awards first, then the newest year, and keeps the order within a year', () => {
		const sorted = sortCertificates([
			{ id: 'c1', type: 'course', year: 2021 },
			{ id: 'c2', type: 'course', year: 2023 },
			{ id: 'a', type: 'award', year: 2020 },
			{ id: 'c3', type: 'course', year: 2023 },
		] as const);
		expect(sorted.map((e) => e.id)).toEqual(['a', 'c2', 'c3', 'c1']);
	});
});
