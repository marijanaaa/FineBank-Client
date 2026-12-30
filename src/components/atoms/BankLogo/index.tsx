import styles from './index.module.scss';

interface BankLogoProps {
  bankName: string;
  logo?: string | null;
  isOnColor?: boolean;
}

export const BankLogo = ({ bankName, logo, isOnColor = false }: BankLogoProps) =>
  logo ? (
    <img
      className={styles.image}
      src={`data:image/png;base64,${logo}`}
      alt={isOnColor ? bankName : ''}
    />
  ) : (
    isOnColor && (
      <span className={styles.name} title={bankName}>
        {bankName}
      </span>
    )
  );
