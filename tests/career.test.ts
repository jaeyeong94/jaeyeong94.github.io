import { describe, expect, it } from 'vitest';
import { careerMonths, resume } from '../src/content/resume';

describe('careerMonths', () => {
  it('counts the end month', () => {
    expect(careerMonths([{ start: '2020-01', end: '2020-01' }])).toBe(1);
    expect(careerMonths([{ start: '2019-11', end: '2020-02' }])).toBe(4);
  });

  it('counts overlapping months once', () => {
    expect(
      careerMonths([
        { start: '2020-01', end: '2020-06' },
        { start: '2020-04', end: '2020-09' },
      ]),
    ).toBe(9);
    expect(
      careerMonths([
        { start: '2020-01', end: '2020-12' },
        { start: '2020-03', end: '2020-05' },
      ]),
    ).toBe(12);
  });

  it('leaves gaps between roles out', () => {
    expect(
      careerMonths([
        { start: '2020-01', end: '2020-03' },
        { start: '2020-06', end: '2020-07' },
      ]),
    ).toBe(5);
  });

  it('runs a present role through the given month', () => {
    expect(careerMonths([{ start: '2026-10', end: 'present' }], '2026-11')).toBe(2);
    expect(
      careerMonths(
        [
          { start: '2026-02', end: 'present' },
          { start: '2026-05', end: 'present' },
        ],
        '2026-11',
      ),
    ).toBe(10);
  });

  it('gives 11 years 8 months for the resume as of 2026-11', () => {
    expect(careerMonths(resume.experiences, '2026-11')).toBe(140);
  });
});
