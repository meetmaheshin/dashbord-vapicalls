import { useNavigate } from 'react-router-dom';
import { XCircle, ArrowLeft } from 'lucide-react';
import styles from './PaymentFailure.module.css';

const PaymentFailure = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <XCircle className={styles.icon} size={64} />
        <h1 className={styles.title}>Payment Failed</h1>
        <p className={styles.message}>
          Unfortunately, your payment could not be processed. Please try again
          or use a different payment method.
        </p>
        <div className={styles.reasons}>
          <h3>Common reasons for failure:</h3>
          <ul>
            <li>Insufficient funds</li>
            <li>Incorrect card details</li>
            <li>Payment cancelled by user</li>
            <li>Bank declined the transaction</li>
          </ul>
        </div>
        <div className={styles.actions}>
          <button
            className={styles.primaryButton}
            onClick={() => navigate('/dashboard')}
          >
            Try Again
          </button>
          <button
            className={styles.secondaryButton}
            onClick={() => navigate('/profile')}
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;
