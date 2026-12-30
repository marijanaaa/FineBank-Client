import { Button } from '@/components/atoms';
import { StateMessage } from '../StateMessage';

interface ErrorStateProps {
  error: Error;
  onRetry: () => unknown;
}

export const ErrorState = ({ error, onRetry }: ErrorStateProps) => (
  <div role="alert">
    <StateMessage title="This part could not be loaded." text={error.message}>
      <Button onClick={() => onRetry()}>Try again</Button>
    </StateMessage>
  </div>
);
