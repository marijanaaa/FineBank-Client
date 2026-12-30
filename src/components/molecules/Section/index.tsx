import clsx from 'clsx';
import { useId, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ChevronRightIcon from '@/assets/icons/chevron-right.svg?react';
import styles from './index.module.scss';

interface SectionProps {
  title: string;
  viewAllPath?: string;
  note?: string;
  isCompact?: boolean;
  isPageTitle?: boolean;
  children: ReactNode;
}

export const Section = ({
  title,
  viewAllPath,
  note,
  isCompact = false,
  isPageTitle = false,
  children,
}: SectionProps) => {
  const titleId = useId();
  const Heading = isPageTitle ? 'h1' : 'h2';

  return (
    <section
      className={clsx(styles.section, isCompact && styles.compact)}
      aria-labelledby={titleId}
    >
      <div className={styles.header}>
        <Heading id={titleId} className={styles.title}>
          {title}
        </Heading>
        {note && <p className={styles.note}>{note}</p>}
        {viewAllPath && (
          <Link
            to={viewAllPath}
            className={styles.viewAll}
            aria-label={`View all: ${title}`}
          >
            View All
            <ChevronRightIcon />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
};
