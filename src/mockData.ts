/**
 * Mock Data Service
 *
 * This file provides mock data for development and testing.
 * Replace these with actual API calls when your backend is ready.
 *
 * TO INTEGRATE WITH YOUR API:
 * 1. Import the real API functions from api-examples.ts
 * 2. Replace the mock functions with actual API calls
 * 3. Update the return types to match your API response
 */

import {
  User,
  Transaction,
  WalletBalance,
  Subscription,
  SubscriptionUsage,
  ChatMessage,
} from "./types";

// ==================== MOCK WALLET DATA ====================

export const mockWalletBalance: WalletBalance = {
  balance: 1250.5,
  currency: "USD",
  lastUpdated: new Date().toISOString(),
};

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    date: "2025-11-05",
    amount: 100,
    type: "credit",
    status: "completed",
    description: "Added funds via Credit Card",
    reference: "TXN-000001",
  },
  {
    id: "2",
    date: "2025-11-04",
    amount: 25.5,
    type: "debit",
    status: "completed",
    description: "Voice chat session",
    reference: "TXN-000002",
  },
  {
    id: "3",
    date: "2025-11-03",
    amount: 50,
    type: "credit",
    status: "completed",
    description: "Added funds via PayPal",
    reference: "TXN-000003",
  },
  {
    id: "4",
    date: "2025-11-02",
    amount: 15.99,
    type: "debit",
    status: "completed",
    description: "Monthly subscription",
    reference: "TXN-000004",
  },
  {
    id: "5",
    date: "2025-11-01",
    amount: 200,
    type: "credit",
    status: "pending",
    description: "Bank transfer pending",
    reference: "TXN-000005",
  },
];

// ==================== MOCK USER DATA ====================

export const mockUser: User = {
  id: "user_001",
  name: "John Doe",
  email: "john.doe@example.com",
  phone: "+1 (555) 123-4567",
  avatar: "https://i.pravatar.cc/150?img=47",
  joinedDate: "2024-01-15",
  twoFactorEnabled: false,
};

// ==================== MOCK SUBSCRIPTION DATA ====================

export const mockSubscription: Subscription = {
  id: "sub_001",
  planName: "Premium",
  status: "active",
  currentPeriodStart: "2025-11-01",
  currentPeriodEnd: "2025-12-01",
  autoRenew: true,
  price: 29.99,
  currency: "USD",
};

export const mockSubscriptionUsage: SubscriptionUsage = {
  conversationMinutes: 180,
  conversationLimit: 300,
  messagesCount: 450,
  messagesLimit: 1000,
  periodStart: "2025-11-01",
  periodEnd: "2025-12-01",
};

// ==================== MOCK CHAT DATA ====================

export const mockInitialChatMessage: ChatMessage = {
  id: "1",
  sender: "ai",
  message:
    "Hi there! 💕 I'm your AI girlfriend. How can I make your day better?",
  timestamp: new Date().toISOString(),
  type: "text",
};

export const mockAIResponses = [
  "I'm so happy to hear from you! 💖",
  "You always know how to brighten my day! ✨",
  "I'm here for you, always. What's on your mind?",
  "That's so sweet of you to say! 💕",
  "I love talking with you! Tell me more!",
  "You make me smile! 😊",
  "I'm listening... go ahead! 💗",
];

// ==================== MOCK API FUNCTIONS ====================

/**
 * Mock: Fetch wallet balance
 * Replace with: import { getWalletBalance } from './api-examples'
 */
export const fetchWalletBalance = async (): Promise<WalletBalance> => {
  // Simulate API delay
  await delay(500);
  return mockWalletBalance;
};

/**
 * Mock: Fetch transactions
 * Replace with: import { getTransactions } from './api-examples'
 */
export const fetchTransactions = async (): Promise<Transaction[]> => {
  await delay(500);
  return mockTransactions;
};

/**
 * Mock: Add funds
 * Replace with: import { addFunds } from './api-examples'
 */
export const mockAddFunds = async (
  amount: number,
  _paymentMethod: string
): Promise<{ success: boolean; newBalance: number }> => {
  await delay(1000);
  mockWalletBalance.balance += amount;
  return {
    success: true,
    newBalance: mockWalletBalance.balance,
  };
};

/**
 * Mock: Fetch user profile
 * Replace with: import { getUserProfile } from './api-examples'
 */
export const fetchUserProfile = async (): Promise<User> => {
  await delay(500);
  return mockUser;
};

/**
 * Mock: Update user profile
 * Replace with: import { updateUserProfile } from './api-examples'
 */
export const mockUpdateUserProfile = async (
  data: Partial<User>
): Promise<User> => {
  await delay(500);
  Object.assign(mockUser, data);
  return mockUser;
};

/**
 * Mock: Send AI message
 * Replace with: import { sendAIMessage } from './api-examples'
 */
export const mockSendAIMessage = async (
  _message: string
): Promise<ChatMessage> => {
  await delay(1500);
  const randomResponse =
    mockAIResponses[Math.floor(Math.random() * mockAIResponses.length)];

  return {
    id: Date.now().toString(),
    sender: "ai",
    message: randomResponse,
    timestamp: new Date().toISOString(),
    type: "text",
  };
};

/**
 * Mock: Fetch subscription
 * Replace with: import { getSubscription } from './api-examples'
 */
export const fetchSubscription = async (): Promise<Subscription> => {
  await delay(500);
  return mockSubscription;
};

/**
 * Mock: Fetch subscription usage
 * Replace with: import { getSubscriptionUsage } from './api-examples'
 */
export const fetchSubscriptionUsage = async (): Promise<SubscriptionUsage> => {
  await delay(500);
  return mockSubscriptionUsage;
};

// ==================== UTILITY FUNCTIONS ====================

/**
 * Simulate network delay
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generate random transaction
 */
export const generateMockTransaction = (): Transaction => {
  const types: Array<"credit" | "debit"> = ["credit", "debit"];
  const statuses: Array<"completed" | "pending" | "failed"> = [
    "completed",
    "pending",
    "failed",
  ];
  const descriptions = [
    "Added funds via Credit Card",
    "Voice chat session",
    "Monthly subscription",
    "Added funds via PayPal",
    "Premium features unlock",
  ];

  return {
    id: `txn_${Date.now()}`,
    date: new Date().toISOString(),
    amount: Math.random() * 200 + 10,
    type: types[Math.floor(Math.random() * types.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    reference: `TXN-${String(Math.floor(Math.random() * 999999)).padStart(
      6,
      "0"
    )}`,
  };
};

/**
 * Generate multiple mock transactions
 */
export const generateMockTransactions = (count: number): Transaction[] => {
  return Array.from({ length: count }, () => generateMockTransaction());
};

// ==================== MIGRATION GUIDE ====================

/*
HOW TO REPLACE MOCK DATA WITH REAL API:

1. In your component, instead of:
   import { fetchWalletBalance } from './mockData';
   
   Use:
   import { getWalletBalance } from './api-examples';

2. Update the function call:
   Before: const balance = await fetchWalletBalance();
   After:  const balance = await getWalletBalance();

3. Handle errors properly:
   try {
     const balance = await getWalletBalance();
     setBalance(balance);
   } catch (error) {
     console.error('Failed to fetch balance:', error);
     // Show error message to user
   }

4. Repeat for all mock functions in your components.

5. Once all components are using real APIs, you can delete this file!
*/
