import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getUserInfoData, UserInfoData } from '../services/userService';
import { Transaction } from '../types';
import { toast } from '../utils/toast';

interface UserContextType {
  userPhone: string | null;
  setUserPhone: (phone: string | null) => void;
  userData: UserInfoData | null;
  transactions: Transaction[];
  isLoading: boolean;
  isUnauthorized: boolean;
  refreshUserData: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const USER_PHONE_STORAGE_KEY = 'userPhone';

// Helper function to map API transaction to Transaction type
const mapApiTransactionToTransaction = (
  apiTransaction: any
): Transaction => {
  const statusMap: Record<string, Transaction["status"]> = {
    completed: "completed",
    pending: "pending",
    failed: "failed",
  };

  let status: Transaction["status"] = "pending";
  if (apiTransaction.cf_payment_status === "ACTIVE") {
    status = "completed";
  } else if (apiTransaction.payment_status === "failed") {
    status = "failed";
  } else {
    status = statusMap[apiTransaction.payment_status] || "pending";
  }

  const description =
    apiTransaction.trans_type === "credit"
      ? "Added funds"
      : "Payment deduction";

  return {
    id: apiTransaction.id.toString(),
    date: apiTransaction.create_date,
    amount: apiTransaction.amount,
    type: apiTransaction.trans_type,
    status,
    description,
    reference: `TXN-${apiTransaction.id}`,
  };
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userPhone, setUserPhoneState] = useState<string | null>(() => {
    return localStorage.getItem(USER_PHONE_STORAGE_KEY);
  });
  const [userData, setUserData] = useState<UserInfoData | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUnauthorized, setIsUnauthorized] = useState(false);

  const setUserPhone = (phone: string | null) => {
    setUserPhoneState(phone);
    if (phone) {
      localStorage.setItem(USER_PHONE_STORAGE_KEY, phone);
      // Reset unauthorized state when setting a new phone
      setIsUnauthorized(false);
    } else {
      localStorage.removeItem(USER_PHONE_STORAGE_KEY);
      setIsUnauthorized(false);
    }
  };

  const fetchUserData = async () => {
    if (!userPhone) {
      setUserData(null);
      setTransactions([]);
      setIsUnauthorized(false);
      return;
    }

    try {
      setIsLoading(true);
      setIsUnauthorized(false);
      const data = await getUserInfoData(userPhone);
      setUserData(data);
      
      // Map transactions
      const mappedTransactions = data.transactions.map(mapApiTransactionToTransaction);
      setTransactions(mappedTransactions);
    } catch (error: any) {
      console.error('Failed to fetch user data:', error);
      
      // Check if it's a 401 Unauthorized error
      if (error.response?.status === 401 || error.message?.includes('401')) {
        setIsUnauthorized(true);
        setUserData(null);
        setTransactions([]);
        // Clear invalid phone from localStorage
        localStorage.removeItem(USER_PHONE_STORAGE_KEY);
        setUserPhoneState(null);
        // Don't show toast for 401, let the NotLoggedIn page handle it
        return;
      }
      
      // For other errors, show toast
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed to load user data. Please refresh the page.'
      );
      setUserData(null);
      setTransactions([]);
      setIsUnauthorized(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch user data when phone changes
  useEffect(() => {
    fetchUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userPhone]);

  return (
    <UserContext.Provider value={{ 
      userPhone, 
      setUserPhone, 
      userData,
      transactions,
      isLoading,
      isUnauthorized,
      refreshUserData: fetchUserData
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

