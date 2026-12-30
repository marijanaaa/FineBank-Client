import clsx from 'clsx';
import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import CloseIcon from '@/assets/icons/close.svg?react';
import styles from './index.module.scss';
import { MessagesContext, type MessageKind } from './useMessages';

const visibleTime = 8_000;

interface Message {
  id: number;
  text: string;
  kind: MessageKind;
}

interface MessagesProviderProps {
  children: ReactNode;
}

export const MessagesProvider = ({ children }: MessagesProviderProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const nextId = useRef(0);

  const hideMessage = useCallback(
    (id: number) =>
      setMessages((current) => current.filter((message) => message.id !== id)),
    [],
  );

  const showMessage = useCallback(
    (text: string, kind: MessageKind = 'success') => {
      const id = nextId.current++;
      setMessages((current) => [
        ...current.filter((message) => message.text !== text),
        { id, text, kind },
      ]);
      window.setTimeout(() => hideMessage(id), visibleTime);
    },
    [hideMessage],
  );

  const context = useMemo(() => ({ showMessage }), [showMessage]);

  return (
    <MessagesContext value={context}>
      {children}
      <div className={styles.messages} role="status">
        {messages.map(({ id, text, kind }) => (
          <div key={id} className={clsx(styles.message, styles[kind])}>
            <p>{text}</p>
            <button
              type="button"
              className={styles.close}
              aria-label="Close message"
              onClick={() => hideMessage(id)}
            >
              <CloseIcon width={20} height={20} />
            </button>
          </div>
        ))}
      </div>
    </MessagesContext>
  );
};
