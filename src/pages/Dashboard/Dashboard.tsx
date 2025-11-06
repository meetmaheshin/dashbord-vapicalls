import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  CreditCard,
  DollarSign,
  Calendar,
  ChevronRight,
} from 'lucide-react';
import styles from './Dashboard.module.css';
import { Transaction } from '../../types';
import { openCashfreePayment } from '../../config/cashfree';

const Dashboard = () => {
  const [amount, setAmount] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - Replace with actual API calls
  const walletBalance = 1250.50;
  const currency = 'USD';

  const recentTransactions: Transaction[] = [
    {
      id: '1',
      date: '2025-11-05',
      amount: 100,
      type: 'credit',
      status: 'completed',
      description: 'Added funds via Credit Card',
    },
    {
      id: '2',
      date: '2025-11-04',
      amount: 25.50,
      type: 'debit',
      status: 'completed',
      description: 'Voice chat session',
    },
    {
      id: '3',
      date: '2025-11-03',
      amount: 50,
      type: 'credit',
      status: 'completed',
      description: 'Added funds via PayPal',
    },
  ];

  const paymentMethods = [
    { id: 'card', label: 'Credit Card' },
    { id: 'paypal', label: 'PayPal' },
    { id: 'bank', label: 'Bank Transfer' },
    { id: 'crypto', label: 'Crypto' },
    { id: 'cashfree', label: 'Cashfree' },
  ];

  const handleAddFunds = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Handle Cashfree payment separately
    if (selectedPayment === 'cashfree') {
      // Open Cashfree payment form in new tab
      openCashfreePayment(amount);
      setIsLoading(false);
      return;
    }

    // TODO: Replace with actual API call
    // Example:
    // await api.post(ENDPOINTS.WALLET.ADD_FUNDS, {
    //   amount: parseFloat(amount),
    //   paymentMethod: selectedPayment,
    // });

    setTimeout(() => {
      alert(`Added $${amount} via ${selectedPayment}`);
      setAmount('');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className={styles.dashboard}>
      {/* Wallet Balance Card */}
      <div className={styles.grid}>
        <div className={`${styles.card} ${styles.walletCard}`}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Wallet Balance</h3>
            <Wallet className={styles.cardIcon} size={24} />
          </div>
          <div className={styles.balance}>
            ${walletBalance.toFixed(2)}
          </div>
          <div className={styles.balanceLabel}>{currency}</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <TrendingUp className={styles.statIcon} size={24} />
          <div className={styles.statValue}>$450</div>
          <div className={styles.statLabel}>This Month</div>
        </div>
        <div className={styles.statCard}>
          <TrendingDown className={styles.statIcon} size={24} />
          <div className={styles.statValue}>$125</div>
          <div className={styles.statLabel}>Spent</div>
        </div>
        <div className={styles.statCard}>
          <Calendar className={styles.statIcon} size={24} />
          <div className={styles.statValue}>15</div>
          <div className={styles.statLabel}>Transactions</div>
        </div>
      </div>

      {/* Add Funds Section */}
      <div className={styles.addFundsSection}>
        <h3 className={styles.sectionTitle}>
          <DollarSign size={24} />
          Add Funds
        </h3>
        
        <form onSubmit={handleAddFunds} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="amount">
              Amount
            </label>
            <input
              id="amount"
              type="number"
              step="0.01"
              min="1"
              className={styles.input}
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Payment Method</label>
            <div className={styles.paymentMethods}>
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`${styles.paymentMethod} ${
                    selectedPayment === method.id ? styles.selected : ''
                  }`}
                  onClick={() => setSelectedPayment(method.id)}
                >
                  {method.label}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
            <button
              type="submit"
              className={styles.button}
              disabled={isLoading || !amount}
            >
              <CreditCard size={20} />
              {isLoading ? 'Processing...' : selectedPayment === 'cashfree' ? 'Pay with Cashfree' : 'Add Funds'}
            </button>
          </div>
        </form>
      </div>

      {/* Recent Transactions */}
      <div className={styles.transactionsSection}>
        <h3 className={styles.sectionTitle}>Recent Transactions</h3>
        <div className={styles.transactionsList}>
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className={styles.transactionItem}>
              <div className={styles.transactionInfo}>
                <div
                  className={`${styles.transactionIcon} ${
                    styles[transaction.type]
                  }`}
                >
                  {transaction.type === 'credit' ? (
                    <ArrowUpRight size={20} />
                  ) : (
                    <TrendingDown size={20} />
                  )}
                </div>
                <div className={styles.transactionDetails}>
                  <h4>{transaction.description}</h4>
                  <p>{new Date(transaction.date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className={styles.transactionAmount}>
                <div
                  className={`${styles.amount} ${styles[transaction.type]}`}
                >
                  {transaction.type === 'credit' ? '+' : '-'}$
                  {transaction.amount.toFixed(2)}
                </div>
                <span
                  className={`${styles.status} ${styles[transaction.status]}`}
                >
                  {transaction.status}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.viewAll}>
          <Link to="/transactions" className={styles.viewAllLink}>
            View All Transactions
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
