import { Card, Logo } from '@/components/atoms';
import styles from './index.module.scss';

const terms = [
  {
    title: 'What FineBank is',
    text: 'FineBank is a learning project. It shows bank accounts and transactions in one place. It is not a bank and gives no financial advice.',
  },
  {
    title: 'Bank data',
    text: 'FineBank uses only the Plaid Sandbox and its test users. Do not enter the login details of a real bank.',
  },
  {
    title: 'What is stored',
    text: 'FineBank stores your name, email address and the test bank data that you connect. Removing an account deletes its stored data.',
  },
  {
    title: 'Your account',
    text: 'Choose a password that you do not use anywhere else, and keep it to yourself.',
  },
];

export const TermsPage = () => (
  <main className={styles.page}>
    <title>Terms of service | FineBank</title>
    <Logo size="large" />
    <Card className={styles.card}>
      <h1>Terms of service</h1>
      {terms.map(({ title, text }) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
    </Card>
  </main>
);
