import { formatAxisAmount, getAxisTicks } from './chartAxis';

describe('chart axis', () => {
  it.each([
    [
      [720.25, null, 10],
      [0, 200, 400, 600, 800],
    ],
    [[2078.5], [0, 1000, 2000, 3000, 4000]],
    [[1000], [0, 250, 500, 750, 1000]],
    [[], [0, 25, 50, 75, 100]],
    [
      [0, null],
      [0, 25, 50, 75, 100],
    ],
  ])('chooses round values that fit %j', (values, ticks) => {
    expect(getAxisTicks(values)).toEqual(ticks);
  });

  it('shortens large amounts', () => {
    expect([0, 250, 2500, 50_000, 1_500_000].map(formatAxisAmount)).toEqual([
      '$0',
      '$250',
      '$2.5k',
      '$50k',
      '$1.5m',
    ]);
  });
});
