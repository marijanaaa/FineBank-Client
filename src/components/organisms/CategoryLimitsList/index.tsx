import { useCategoryLimits } from '@/api/hooks/goals/useGoalsService';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState } from '@/components/molecules';
import { CategoryLimitCard } from '../CategoryLimitCard';
import styles from './index.module.scss';

export const CategoryLimitsList = () => {
  const { data, error, refetch } = useCategoryLimits();

  if (!data) {
    return (
      <Card>{error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}</Card>
    );
  }

  return (
    <div className={styles.grid} role="list">
      {data.limits.map((limit) => (
        <CategoryLimitCard key={limit.category} limit={limit} />
      ))}
    </div>
  );
};
