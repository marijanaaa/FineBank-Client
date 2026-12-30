import { Section } from '@/components/molecules';
import { CategoryLimitsList, SavingsGoalCard } from '@/components/organisms';
import styles from './index.module.scss';

export const GoalsPage = () => {
  return (
    <div className={styles.page}>
      <title>Goals | FineBank</title>
      <Section title="Goals" isPageTitle>
        <SavingsGoalCard />
      </Section>
      <Section title="Expenses Goals by Category">
        <CategoryLimitsList />
      </Section>
    </div>
  );
};
