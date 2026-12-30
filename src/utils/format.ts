import type { AccountType, BillFrequency } from '@/api/types';

const locale = 'en-US';
const defaultCurrency = 'USD';

const accountTypeNames: Record<AccountType, string> = {
  Checking: 'Checking',
  Savings: 'Savings',
  CreditCard: 'Credit Card',
  Investment: 'Investment',
  Loan: 'Loan',
};

export const formatMoney = (amount: number | null, currency?: string | null) => {
  if (amount === null) {
    return 'Not available';
  }
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency || defaultCurrency,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
};

export const formatCompactMoney = (amount: number) =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: defaultCurrency,
    notation: 'compact',
    maximumFractionDigits: 0,
  }).format(amount);

export const getDateParts = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  const monthName = new Date(year, month - 1, day).toLocaleDateString(locale, {
    month: 'short',
  });
  return { year, monthName, day };
};

export const formatDate = (date: string) => {
  const { year, monthName, day } = getDateParts(date);
  return `${day} ${monthName}, ${year}`;
};

export const formatShortDate = (date: string) => formatDate(date).replace(',', '');

export const formatMonth = (date: string) => getDateParts(date).monthName;

export const formatMonthYear = (date: string) => {
  const { year, monthName } = getDateParts(date);
  return `${monthName} ${year}`;
};

export const formatDayMonth = (date: string) => {
  const { monthName, day } = getDateParts(date);
  return `${monthName} ${String(day).padStart(2, '0')}`;
};

export const formatWeekday = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  const weekday = new Date(year, month - 1, day).toLocaleDateString(locale, {
    weekday: 'short',
  });
  return `${day} ${weekday}`;
};

export const getLocalDate = (now: Date) =>
  [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('-');

export const formatToday = (today: Date) =>
  today.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });

export const formatDateTime = (dateTime: string) =>
  new Date(dateTime).toLocaleString(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

export const formatAccountNumber = (lastDigits: string | null) =>
  `**** **** **** ${lastDigits ?? '****'}`;

export const formatShortAccountNumber = (lastDigits: string | null) =>
  formatAccountNumber(lastDigits).slice(-9);

export const formatAccountType = (type: AccountType) => accountTypeNames[type];

const billFrequencyNames: Record<BillFrequency, string> = {
  Weekly: 'Weekly',
  Biweekly: 'Every 2 weeks',
  SemiMonthly: 'Twice a month',
  Monthly: 'Monthly',
  Annually: 'Yearly',
  Unknown: 'Recurring',
};

export const formatBillFrequency = (frequency: BillFrequency) => billFrequencyNames[frequency];

export const getFirstName = (fullName: string) => fullName.trim().split(/\s+/)[0];

export const getInitials = (fullName: string) => {
  const names = fullName.trim().split(/\s+/);
  const initials = names.length > 1 ? [names[0], names[names.length - 1]] : names;
  return initials.map((name) => name.charAt(0).toUpperCase()).join('');
};
