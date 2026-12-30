import { Section } from '@/components/molecules';
import { BillsList } from '@/components/organisms';
import styles from './index.module.scss';

export const BillsPage = () => {
  return (
    <div className={styles.page}>
      <title>Bills | FineBank</title>
      <Section title="Bills" isPageTitle>
        <BillsList />
      </Section>
    </div>
  );
};
