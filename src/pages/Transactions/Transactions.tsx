import { useState, useMemo } from 'react';
import {
  Search,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
} from 'lucide-react';
import styles from './Transactions.module.css';
import { Transaction, TransactionFilter } from '../../types';

const Transactions = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<TransactionFilter>({
    type: 'all',
    status: 'all',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data - Replace with actual API call
  const allTransactions: Transaction[] = Array.from({ length: 25 }, (_, i) => ({
    id: `${i + 1}`,
    date: new Date(2025, 10, Math.max(1, 30 - i)).toISOString(),
    amount: Math.random() * 200 + 10,
    type: i % 3 === 0 ? 'credit' : 'debit',
    status: ['completed', 'pending', 'failed'][i % 3] as Transaction['status'],
    description:
      i % 3 === 0
        ? 'Added funds via Credit Card'
        : i % 3 === 1
        ? 'Voice chat session'
        : 'Monthly subscription',
    reference: `TXN-${String(i + 1).padStart(6, '0')}`,
  }));

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    return allTransactions.filter((transaction) => {
      const matchesSearch =
        searchQuery === '' ||
        transaction.description
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        transaction.reference?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType =
        filter.type === 'all' || transaction.type === filter.type;

      const matchesStatus =
        filter.status === 'all' || transaction.status === filter.status;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [allTransactions, searchQuery, filter]);

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTransactions.slice(start, start + itemsPerPage);
  }, [filteredTransactions, currentPage]);

  const handleDownload = () => {
    // TODO: Replace with actual API call
    // Example: const blob = await api.get(ENDPOINTS.WALLET.DOWNLOAD_TRANSACTIONS);
    
    const csvContent = [
      ['Date', 'Reference', 'Description', 'Type', 'Amount', 'Status'].join(','),
      ...filteredTransactions.map((t) =>
        [
          new Date(t.date).toLocaleDateString(),
          t.reference,
          `"${t.description}"`,
          t.type,
          t.amount.toFixed(2),
          t.status,
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSearchQuery('');
    setFilter({ type: 'all', status: 'all' });
    setCurrentPage(1);
  };

  return (
    <div className={styles.transactions}>
      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.filterGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="search">
              <Search size={16} /> Search
            </label>
            <input
              id="search"
              type="text"
              className={styles.input}
              placeholder="Search by description or reference..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="type">
              Type
            </label>
            <select
              id="type"
              className={styles.select}
              value={filter.type}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  type: e.target.value as TransactionFilter['type'],
                })
              }
            >
              <option value="all">All Types</option>
              <option value="credit">Credit</option>
              <option value="debit">Debit</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="status">
              Status
            </label>
            <select
              id="status"
              className={styles.select}
              value={filter.status}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  status: e.target.value as TransactionFilter['status'],
                })
              }
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        <div className={styles.filterActions}>
          <button
            className={`${styles.button} ${styles.buttonSecondary}`}
            onClick={handleReset}
          >
            <Filter size={16} />
            Reset Filters
          </button>
          <button className={styles.button} onClick={handleDownload}>
            <Download size={16} />
            Download CSV
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className={styles.transactionsTable}>
        <div className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>All Transactions</h3>
          <div className={styles.tableActions}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {filteredTransactions.length} transaction(s)
            </span>
          </div>
        </div>

        {paginatedTransactions.length > 0 ? (
          <>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Reference</th>
                  <th>Description</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td data-label="Date">
                      {new Date(transaction.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td data-label="Reference">{transaction.reference}</td>
                    <td data-label="Description">{transaction.description}</td>
                    <td data-label="Type">
                      <span
                        className={`${styles.typeBadge} ${
                          styles[transaction.type]
                        }`}
                      >
                        {transaction.type === 'credit' ? (
                          <ArrowUpRight size={14} />
                        ) : (
                          <ArrowDownRight size={14} />
                        )}
                        {transaction.type}
                      </span>
                    </td>
                    <td data-label="Amount">
                      <span
                        className={`${styles.amount} ${
                          styles[transaction.type]
                        }`}
                      >
                        {transaction.type === 'credit' ? '+' : '-'}$
                        {transaction.amount.toFixed(2)}
                      </span>
                    </td>
                    <td data-label="Status">
                      <span
                        className={`${styles.statusBadge} ${
                          styles[transaction.status]
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className={styles.pagination}>
                <button
                  className={styles.pageButton}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={`${styles.pageButton} ${
                        currentPage === page ? styles.active : ''
                      }`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  className={styles.pageButton}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className={styles.empty}>
            <FileText className={styles.emptyIcon} size={48} />
            <h4 className={styles.emptyTitle}>No transactions found</h4>
            <p className={styles.emptyText}>
              Try adjusting your filters or search criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;
