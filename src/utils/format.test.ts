import {
  formatAccountNumber,
  formatDate,
  formatMoney,
  formatShortDate,
  getFirstName,
  getInitials,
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
