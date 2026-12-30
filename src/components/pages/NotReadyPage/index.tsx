import { Card } from '@/components/atoms';
import { Section, StateMessage } from '@/components/molecules';

interface NotReadyPageProps {
  title: string;
}

export const NotReadyPage = ({ title }: NotReadyPageProps) => (
  <Section title={title} isPageTitle>
    <title>{`${title} | FineBank`}</title>
    <Card>
      <StateMessage
        title="This page is not ready yet."
        text="It will be added in the next version of FineBank."
      />
    </Card>
  </Section>
);
