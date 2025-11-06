// ==================== USER TYPES ====================
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  joinedDate: string;
  twoFactorEnabled: boolean;
}

// User Info from API
export interface UserInfoTransaction {
  id: number;
  amount: number;
  payment_status: string;
  cf_payment_status: string;
  payment_update_date: string | boolean;
  create_date: string;
  trans_type: "credit" | "debit";
}

export interface UserInfoData {
  id: number;
  name: string;
  phone_number: string;
  referral_code: string;
  wallet_balance: number;
  transactions: UserInfoTransaction[];
}

export interface UserInfoResponse {
  status: boolean;
  message: string;
  data: UserInfoData;
}

// ==================== WALLET TYPES ====================
export interface WalletBalance {
  balance: number;
  currency: string;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
  status: 'completed' | 'pending' | 'failed';
  description: string;
  category?: string;
  reference?: string;
}

export interface AddFundsRequest {
  amount: number;
  paymentMethod: string;
  currency?: string;
}

// ==================== PAYMENT TYPES ====================
export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'bank' | 'crypto';
  name: string;
  last4?: string;
  expiryDate?: string;
  isDefault: boolean;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  clientSecret?: string;
}

// ==================== SUBSCRIPTION TYPES ====================
export interface Subscription {
  id: string;
  planName: string;
  status: 'active' | 'cancelled' | 'expired';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  autoRenew: boolean;
  price: number;
  currency: string;
}

export interface SubscriptionUsage {
  conversationMinutes: number;
  conversationLimit: number;
  messagesCount: number;
  messagesLimit: number;
  periodStart: string;
  periodEnd: string;
}

// ==================== AI CHAT TYPES ====================
export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  message: string;
  timestamp: string;
  type?: 'text' | 'voice';
}

export interface Conversation {
  id: string;
  messages: ChatMessage[];
  startedAt: string;
  endedAt?: string;
  status: 'active' | 'ended';
}

// ==================== NOTIFICATION TYPES ====================
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  timestamp: string;
  read: boolean;
}

// ==================== FILTER TYPES ====================
export interface TransactionFilter {
  startDate?: string;
  endDate?: string;
  type?: 'credit' | 'debit' | 'all';
  status?: 'completed' | 'pending' | 'failed' | 'all';
  searchQuery?: string;
}
