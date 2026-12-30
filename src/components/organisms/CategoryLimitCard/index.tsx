import { useState } from 'react';
import type { CategoryLimit } from '@/api/types';
import PencilIcon from '@/assets/icons/pencil.svg?react';
import { Card, CategoryIcon } from '@/components/atoms';
import { formatMoney } from '@/utils/format';
import { EditCategoryLimitDialog } from '../EditCategoryLimitDialog';
import styles from './index.module.scss';

interface CategoryLimitCardProps {
  limit: CategoryLimit;
}

export const CategoryLimitCard = ({ limit }: CategoryLimitCardProps) => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <Card className={styles.card} role="listitem" aria-label={limit.category}>
      <span className={styles.icon} aria-hidden="true">
        <CategoryIcon category={limit.category} />
      </span>
      <div className={styles.text}>
        <h3 className={styles.name}>{limit.category}</h3>
        <p className={styles.amount}>
          {limit.amount === null ? 'No limit set' : formatMoney(limit.amount)}
        </p>
      </div>
      <button type="button" className={styles.adjust} onClick={() => setIsEditing(true)}>
        <PencilIcon aria-hidden="true" />
        Adjust
      </button>
      {isEditing && (
        <EditCategoryLimitDialog limit={limit} onClose={() => setIsEditing(false)} />
      )}
    </Card>
  );
};
