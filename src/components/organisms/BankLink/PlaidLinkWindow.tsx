import { useEffect } from 'react';
import { usePlaidLink } from 'react-plaid-link';

interface PlaidLinkWindowProps {
  token: string;
  onSuccess: (publicToken: string | null) => void;
  onClose: () => void;
  onLoadError: () => void;
}

export const PlaidLinkWindow = ({
  token,
  onSuccess,
  onClose,
  onLoadError,
}: PlaidLinkWindowProps) => {
  const { open, ready, error } = usePlaidLink({
    token,
    onSuccess: (publicToken) => onSuccess(publicToken),
    onExit: onClose,
  });

  useEffect(() => {
    if (ready) {
      open();
    }
  }, [open, ready]);

  useEffect(() => {
    if (error) {
      onLoadError();
    }
  }, [error, onLoadError]);

  return null;
};
