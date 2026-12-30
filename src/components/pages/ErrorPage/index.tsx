import { Link } from 'react-router-dom';
import { AuthLayout } from '@/components/templates';
import styles from '@/components/templates/AuthLayout/form.module.scss';
import { routes } from '@/router/routes';

interface ErrorPageProps {
  title: string;
  text: string;
}

export const ErrorPage = ({ title, text }: ErrorPageProps) => (
  <AuthLayout title={title} text={text}>
    <title>{`${title} | FineBank`}</title>
    <p className={styles.back}>
      <Link to={routes.overview} reloadDocument>
        Open Overview
      </Link>
    </p>
  </AuthLayout>
);
