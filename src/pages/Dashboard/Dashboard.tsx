import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  CreditCard,
  DollarSign,
  Calendar,
  ChevronRight,
  Loader2,
} from "lucide-react";
import styles from "./Dashboard.module.css";
import { toast } from "../../utils/toast";
import {
  createPaymentAndRedirect,
  PaymentGateway,
} from "../../services/paymentService";
import { useUser } from "../../contexts/UserContext";

const Dashboard = () => {
  const [amount, setAmount] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("stripe");
  const [isLoading, setIsLoading] = useState(false);
  const { userData, transactions, isLoading: isLoadingUserData } = useUser();

  const currency = "USD";
  const walletBalance = userData?.wallet_balance || 0;
  const allTransactions = transactions;
  const recentTransactions = transactions.slice(0, 5);

  const paymentMethods = [
    { id: "stripe", label: "USD Payment", gateway: "stripe" },
    { id: "cashfree", label: "Cashfree", gateway: "cashfree" },
  ];

  const handleAddFunds = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const selectedMethod = paymentMethods.find(
        (method) => method.id === selectedPayment
      );
      const paymentGateway = (selectedMethod?.gateway ||
        "stripe") as PaymentGateway;

      // Use payment service to create payment and redirect
      await createPaymentAndRedirect({
        amount: parseFloat(amount),
        paymentGateway,
      });
    } catch (error) {
      console.error("Failed to create payment:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to initiate payment. Please try again."
      );
      setIsLoading(false);
    }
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
          {isLoadingUserData ? (
            <div className={styles.balance}>
              <Loader2 size={24} className={styles.spinner} />
            </div>
          ) : (
            <>
              <div className={styles.balance}>${walletBalance.toFixed(2)}</div>
              <div className={styles.balanceLabel}>{currency}</div>
            </>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <TrendingUp className={styles.statIcon} size={24} />
          <div className={styles.statValue}>
            {isLoadingUserData ? (
              <Loader2 size={20} className={styles.spinner} />
            ) : (
              `$${allTransactions
                .filter((t) => t.type === "credit" && t.status === "completed")
                .reduce((sum, t) => sum + t.amount, 0)
                .toFixed(2)}`
            )}
          </div>
          <div className={styles.statLabel}>Total Credits</div>
        </div>
        <div className={styles.statCard}>
          <TrendingDown className={styles.statIcon} size={24} />
          <div className={styles.statValue}>
            {isLoadingUserData ? (
              <Loader2 size={20} className={styles.spinner} />
            ) : (
              `$${allTransactions
                .filter((t) => t.type === "debit" && t.status === "completed")
                .reduce((sum, t) => sum + t.amount, 0)
                .toFixed(2)}`
            )}
          </div>
          <div className={styles.statLabel}>Total Debits</div>
        </div>
        <div className={styles.statCard}>
          <Calendar className={styles.statIcon} size={24} />
          <div className={styles.statValue}>
            {isLoadingUserData ? (
              <Loader2 size={20} className={styles.spinner} />
            ) : (
              allTransactions.length
            )}
          </div>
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
                    selectedPayment === method.id ? styles.selected : ""
                  }`}
                  onClick={() => setSelectedPayment(method.id)}>
                  {method.label}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.formGroup} style={{ gridColumn: "1 / -1" }}>
            <button
              type="submit"
              className={styles.button}
              disabled={isLoading || !amount}>
              <CreditCard size={20} />
              {isLoading ? "Processing..." : "Proceed to Payment"}
            </button>
          </div>
        </form>
      </div>

      {/* Recent Transactions */}
      <div className={styles.transactionsSection}>
        <h3 className={styles.sectionTitle}>Recent Transactions</h3>
        {isLoadingUserData ? (
          <div className={styles.transactionsList}>
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <Loader2 size={24} className={styles.spinner} />
              <p style={{ marginTop: "1rem", color: "var(--text-secondary)" }}>
                Loading transactions...
              </p>
            </div>
          </div>
        ) : recentTransactions.length > 0 ? (
          <div className={styles.transactionsList}>
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className={styles.transactionItem}>
                <div className={styles.transactionInfo}>
                  <div
                    className={`${styles.transactionIcon} ${
                      styles[transaction.type]
                    }`}>
                    {transaction.type === "credit" ? (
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
                    className={`${styles.amount} ${styles[transaction.type]}`}>
                    {transaction.type === "credit" ? "+" : "-"}$
                    {transaction.amount.toFixed(2)}
                  </div>
                  <span
                    className={`${styles.status} ${
                      styles[transaction.status]
                    }`}>
                    {transaction.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.transactionsList}>
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <p style={{ color: "var(--text-secondary)" }}>
                No transactions found
              </p>
            </div>
          </div>
        )}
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
