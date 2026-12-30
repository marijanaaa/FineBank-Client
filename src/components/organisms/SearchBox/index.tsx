import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { minimumSearchLength, useSearch } from '@/api/hooks/search/useSearchService';
import SearchIcon from '@/assets/icons/search.svg?react';
import { Spinner } from '@/components/atoms';
import { getAccountDetailsPath, routes } from '@/router/routes';
import { formatBillFrequency, formatDate, formatMoney } from '@/utils/format';
import styles from './index.module.scss';

const debounceMs = 300;

export const SearchBox = () => {
  const [value, setValue] = useState('');
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timeout = setTimeout(() => setQuery(value), debounceMs);
    return () => clearTimeout(timeout);
  }, [value]);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const term = query.trim();
  const isSearching = term.length >= minimumSearchLength;
  const { data } = useSearch(query);
  const hasResults = !!data && (data.transactions.length + data.accounts.length + data.bills.length) > 0;

  const goTo = (path: string) => {
    navigate(path);
    setIsOpen(false);
    setValue('');
    setQuery('');
  };

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.box}>
        <input
          type="search"
          className={styles.input}
          placeholder="Search here"
          aria-label="Search"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setIsOpen(false);
          }}
        />
        <SearchIcon className={styles.icon} aria-hidden="true" />
      </div>
      {isOpen && isSearching && (
        <div className={styles.panel} role="listbox" aria-label="Search results">
          {!data ? (
            <div className={styles.state}>
              <Spinner />
            </div>
          ) : !hasResults ? (
            <p className={styles.state}>No results for &quot;{term}&quot;.</p>
          ) : (
            <>
              {data.accounts.length > 0 && (
                <section>
                  <h3 className={styles.sectionTitle}>Accounts</h3>
                  {data.accounts.map((account) => (
                    <button
                      key={account.id}
                      type="button"
                      className={styles.item}
                      onClick={() => goTo(getAccountDetailsPath(account.id))}
                    >
                      <span className={styles.itemText}>
                        <span className={styles.itemTitle}>{account.name}</span>
                        <span className={styles.itemSubtitle}>{account.bankName}</span>
                      </span>
                      <span className={styles.itemValue}>
                        {formatMoney(account.balance, account.currency)}
                      </span>
                    </button>
                  ))}
                </section>
              )}
              {data.bills.length > 0 && (
                <section>
                  <h3 className={styles.sectionTitle}>Bills</h3>
                  {data.bills.map((bill) => (
                    <button
                      key={bill.id}
                      type="button"
                      className={styles.item}
                      onClick={() => goTo(routes.bills)}
                    >
                      <span className={styles.itemText}>
                        <span className={styles.itemTitle}>{bill.name}</span>
                        <span className={styles.itemSubtitle}>{formatBillFrequency(bill.frequency)}</span>
                      </span>
                      <span className={styles.itemValue}>{formatMoney(bill.amount)}</span>
                    </button>
                  ))}
                </section>
              )}
              {data.transactions.length > 0 && (
                <section>
                  <h3 className={styles.sectionTitle}>Transactions</h3>
                  {data.transactions.map((transaction) => (
                    <button
                      key={transaction.id}
                      type="button"
                      className={styles.item}
                      onClick={() => goTo(routes.transactions)}
                    >
                      <span className={styles.itemText}>
                        <span className={styles.itemTitle}>
                          {transaction.merchantName ?? transaction.description}
                        </span>
                        <span className={styles.itemSubtitle}>{formatDate(transaction.date)}</span>
                      </span>
                      <span className={styles.itemValue}>
                        {formatMoney(transaction.amount, transaction.currency)}
                      </span>
                    </button>
                  ))}
                </section>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};
