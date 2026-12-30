import { useEffect, useId, useRef, type ReactNode } from 'react';
import CloseIcon from '@/assets/icons/close.svg?react';
import styles from './index.module.scss';

interface DialogProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export const Dialog = ({ title, onClose, children }: DialogProps) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      {children}
      <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
        <CloseIcon />
      </button>
    </dialog>
  );
};
