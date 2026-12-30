import { Button, Card } from '@/components/atoms';
import { StateMessage } from '@/components/molecules';
import { useBankLink } from '../BankLink/useBankLink';

export const NoBankState = () => {
  const { connectBank, isBusy } = useBankLink();

  return (
    <Card>
      <StateMessage
        title="No bank is connected yet."
        text="Connect a bank to see your accounts, balances and transactions here."
      >
        <Button isLoading={isBusy} onClick={connectBank}>
          Connect a bank
        </Button>
      </StateMessage>
    </Card>
  );
};
