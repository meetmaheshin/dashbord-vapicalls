import { AlertCircle } from 'lucide-react';
import styles from './NotLoggedIn.module.css';

const NotLoggedIn = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <AlertCircle className={styles.icon} size={64} />
        <h1 className={styles.title}>You are not logged in</h1>
        <p className={styles.message}>
          Please login from WhatsApp chat
        </p>
      </div>
    </div>
  );
};

export default NotLoggedIn;

