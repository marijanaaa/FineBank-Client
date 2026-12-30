import { useState } from 'react';
import { useCurrentUser } from '@/api/hooks/auth/useCurrentUser';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState, Section, Tabs } from '@/components/molecules';
import { AccountSettingsForm, SecuritySettingsForm } from '@/components/organisms';
import styles from './index.module.scss';

const tabs = ['Account', 'Security'] as const;
type SettingsTab = (typeof tabs)[number];

export const SettingsPage = () => {
  const [tab, setTab] = useState<SettingsTab>('Account');
  const { data: user, error, refetch } = useCurrentUser();

  return (
    <Section title="Settings" isPageTitle>
      <title>Settings | FineBank</title>
      <Card className={styles.card}>
        <Tabs label="Settings section" values={tabs} selected={tab} onSelect={setTab} />
        <div className={styles.content}>
          {!user ? (
            <div className={styles.loading}>
              {error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}
            </div>
          ) : tab === 'Account' ? (
            <AccountSettingsForm user={user} />
          ) : (
            <SecuritySettingsForm />
          )}
        </div>
      </Card>
    </Section>
  );
};
