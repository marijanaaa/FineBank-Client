import {
  formatAccountNumber,
  formatDate,
  formatMoney,
  formatMonth,
  formatShortDate,
  formatWeekday,
  getFirstName,
  getInitials,
  getLocalDate,
} from './format';

describe('format', () => {
  it('formats money', () => {
    expect(formatMoney(25056)).toBe('$25,056.00');
    expect(formatMoney(-1200.5, 'USD')).toBe('-$1,200.50');
    expect(formatMoney(10, 'EUR')).toBe('€10.00');
  });

  it('does not show a missing balance as zero', () => {
    expect(formatMoney(null)).toBe('Not available');
  });

  it('keeps the calendar day of a transaction in every time zone', () => {
    expect(formatDate('2023-01-01')).toBe('1 Jan, 2023');
    expect(formatShortDate('2023-12-31')).toBe('31 Dec 2023');
  });

  it('formats chart labels', () => {
    expect(formatWeekday('2023-05-21')).toBe('21 Sun');
    expect(formatMonth('2023-07-01')).toBe('Jul');
  });

  it('uses the calendar day of the user', () => {
    expect(getLocalDate(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  it('masks the account number', () => {
    expect(formatAccountNumber('2598')).toBe('**** **** **** 2598');
    expect(formatAccountNumber(null)).toBe('**** **** **** ****');
  });

  it('takes the first name and initials from the full name', () => {
    expect(getFirstName('  Ana Marija Test ')).toBe('Ana');
    expect(getInitials('Ana Marija Test')).toBe('AT');
    expect(getInitials('Ana')).toBe('A');
  });
});
