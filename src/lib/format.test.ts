import { describe, expect, it } from 'vitest';
import { formatDateRange, indexLabel, sortExperience, sortProjects } from './format';

describe('formatDateRange', () => {
	it('joins start and end years with an en dash', () => {
		expect(formatDateRange(2018, 2022)).toBe('2018 – 2022');
	});

	it('shows "Present" for an ongoing role (null or omitted end)', () => {
		expect(formatDateRange(2022, null)).toBe('2022 – Present');
		expect(formatDateRange(2022)).toBe('2022 – Present');
	});

	it('collapses a range that starts and ends in the same year', () => {
		expect(formatDateRange(2021, 2021)).toBe('2021');
	});

	it('throws when the end year is before the start year', () => {
		expect(() => formatDateRange(2022, 2018)).toThrow(RangeError);
	});

	it('throws on non-integer years', () => {
		expect(() => formatDateRange(2020.5, 2022)).toThrow(RangeError);
		expect(() => formatDateRange(2020, Number.NaN)).toThrow(RangeError);
	});
});

describe('sortExperience', () => {
	it('puts ongoing roles first, then the most recently ended', () => {
		const sorted = sortExperience([
			{ start: 2013, end: 2015, id: 'a' },
			{ start: 2022, end: null, id: 'b' },
			{ start: 2015, end: 2018, id: 'c' },
		]);
		expect(sorted.map((e) => e.id)).toEqual(['b', 'c', 'a']);
	});

	it('breaks ties on end year by the later start year', () => {
		const sorted = sortExperience([
			{ start: 2016, end: 2020, id: 'older' },
			{ start: 2019, end: 2020, id: 'newer' },
		]);
		expect(sorted.map((e) => e.id)).toEqual(['newer', 'older']);
	});

	it('keeps the original order for fully equal entries', () => {
		const sorted = sortExperience([
			{ start: 2020, end: 2021, id: 'first' },
			{ start: 2020, end: 2021, id: 'second' },
		]);
		expect(sorted.map((e) => e.id)).toEqual(['first', 'second']);
	});

	it('returns an empty array for empty input', () => {
		expect(sortExperience([])).toEqual([]);
	});

	it('does not mutate the input array', () => {
		const input = [
			{ start: 2010, end: 2011 },
			{ start: 2020, end: null },
		];
		const copy = [...input];
		sortExperience(input);
		expect(input).toEqual(copy);
	});
});

describe('sortProjects', () => {
	const p = (id: string, order: number, year: number) => ({ id, data: { order, year } });

	it('orders by the order field ascending', () => {
		const sorted = sortProjects([p('c', 3, 2020), p('a', 1, 2020), p('b', 2, 2020)]);
		expect(sorted.map((x) => x.id)).toEqual(['a', 'b', 'c']);
	});

	it('puts the newer year first when order is tied', () => {
		const sorted = sortProjects([p('old', 1, 2019), p('new', 1, 2024)]);
		expect(sorted.map((x) => x.id)).toEqual(['new', 'old']);
	});

	it('returns an empty array for empty input and does not mutate', () => {
		const input = [p('b', 2, 2020), p('a', 1, 2020)];
		sortProjects(input);
		expect(input.map((x) => x.id)).toEqual(['b', 'a']);
		expect(sortProjects([])).toEqual([]);
	});
});

describe('indexLabel', () => {
	it('turns a zero-based index into a two-digit label', () => {
		expect(indexLabel(0)).toBe('01');
		expect(indexLabel(9)).toBe('10');
	});

	it('does not truncate labels past 99', () => {
		expect(indexLabel(99)).toBe('100');
	});
});
