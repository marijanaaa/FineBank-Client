const intervalCount = 4;
const niceSteps = [1, 2, 2.5, 5, 10];
const emptyChartMaximum = 100;

export const getAxisTicks = (values: readonly (number | null)[]) => {
  const maximum = Math.max(0, ...values.map((value) => value ?? 0)) || emptyChartMaximum;
  const roughStep = maximum / intervalCount;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const step =
    magnitude * (niceSteps.find((nice) => nice * magnitude >= roughStep) ?? 10);

  return Array.from({ length: intervalCount + 1 }, (_, index) => index * step);
};

export const formatAxisAmount = (amount: number) => {
  const format = (value: number) =>
    value.toLocaleString('en-US', { maximumFractionDigits: 2 });

  if (amount >= 1_000_000) {
    return `$${format(amount / 1_000_000)}m`;
  }
  return amount >= 1000 ? `$${format(amount / 1000)}k` : `$${format(amount)}`;
};
