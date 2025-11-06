/**
 * API Integration Examples
 * 
 * This file contains practical examples of how to integrate your backend APIs
 * with the dashboard. Copy these patterns to your components.
 */

import api, { ENDPOINTS, API_CONFIG } from './config/api';

// ==================== WALLET OPERATIONS ====================

/**
 * Fetch wallet balance
 */
export const getWalletBalance = async () => {
  try {
    const response = await api.get<{ balance: number; currency: string }>(
      ENDPOINTS.WALLET.GET_BALANCE
    );
    return response;
  } catch (error) {
    console.error('Failed to fetch wallet balance:', error);
    throw error;
  }
};

/**
 * Add funds to wallet
 */
export const addFunds = async (amount: number, paymentMethod: string) => {
  try {
    const response = await api.post(ENDPOINTS.WALLET.ADD_FUNDS, {
      amount,
      paymentMethod,
      currency: 'USD',
    });
    return response;
  } catch (error) {
    console.error('Failed to add funds:', error);
    throw error;
  }
};

/**
 * Fetch transaction history
 */
export const getTransactions = async (filters?: {
  startDate?: string;
  endDate?: string;
  type?: string;
  status?: string;
}) => {
  try {
    const queryParams = new URLSearchParams(filters as any).toString();
    const endpoint = `${ENDPOINTS.WALLET.GET_TRANSACTIONS}${queryParams ? `?${queryParams}` : ''}`;
    
    const response = await api.get(endpoint);
    return response;
  } catch (error) {
    console.error('Failed to fetch transactions:', error);
    throw error;
  }
};

// ==================== USER PROFILE ====================

/**
 * Get user profile
 */
export const getUserProfile = async () => {
  try {
    const response = await api.get(ENDPOINTS.USER.GET_PROFILE);
    return response;
  } catch (error) {
    console.error('Failed to fetch user profile:', error);
    throw error;
  }
};

/**
 * Update user profile
 */
export const updateUserProfile = async (data: {
  name?: string;
  email?: string;
  phone?: string;
}) => {
  try {
    const response = await api.put(ENDPOINTS.USER.UPDATE_PROFILE, data);
    return response;
  } catch (error) {
    console.error('Failed to update profile:', error);
    throw error;
  }
};

/**
 * Change password
 */
export const changePassword = async (
  oldPassword: string,
  newPassword: string
) => {
  try {
    const response = await api.post(ENDPOINTS.USER.CHANGE_PASSWORD, {
      oldPassword,
      newPassword,
    });
    return response;
  } catch (error) {
    console.error('Failed to change password:', error);
    throw error;
  }
};

/**
 * Upload avatar
 */
export const uploadAvatar = async (file: File) => {
  try {
    const formData = new FormData();
    formData.append('avatar', file);

    // Note: For file uploads, you might need to modify headers
    const response = await fetch(
      `${API_CONFIG.BASE_URL}${ENDPOINTS.USER.UPLOAD_AVATAR}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('authToken')}`,
        },
        body: formData,
      }
    );

    if (!response.ok) throw new Error('Upload failed');
    return await response.json();
  } catch (error) {
    console.error('Failed to upload avatar:', error);
    throw error;
  }
};

// ==================== AUTHENTICATION ====================

/**
 * Login user
 */
export const login = async (email: string, password: string) => {
  try {
    const response = await api.post<{ token: string; user: any }>(
      ENDPOINTS.AUTH.LOGIN,
      { email, password }
    );

    // Store token in localStorage
    if (response.token) {
      localStorage.setItem('authToken', response.token);
    }

    return response;
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
};

/**
 * Logout user
 */
export const logout = async () => {
  try {
    await api.post(ENDPOINTS.AUTH.LOGOUT);
    localStorage.removeItem('authToken');
  } catch (error) {
    console.error('Logout failed:', error);
    // Still remove token even if API call fails
    localStorage.removeItem('authToken');
  }
};

// ==================== AI CHAT ====================

/**
 * Send message to AI
 */
export const sendAIMessage = async (message: string, conversationId?: string) => {
  try {
    const response = await api.post(ENDPOINTS.AI_AGENT.SEND_MESSAGE, {
      message,
      conversationId,
    });
    return response;
  } catch (error) {
    console.error('Failed to send message:', error);
    throw error;
  }
};

/**
 * Start new AI conversation
 */
export const startConversation = async () => {
  try {
    const response = await api.post(ENDPOINTS.AI_AGENT.START_CONVERSATION);
    return response;
  } catch (error) {
    console.error('Failed to start conversation:', error);
    throw error;
  }
};

// ==================== PAYMENT ====================

/**
 * Create payment intent (e.g., for Stripe)
 */
export const createPaymentIntent = async (amount: number) => {
  try {
    const response = await api.post(ENDPOINTS.PAYMENT.CREATE_PAYMENT_INTENT, {
      amount,
      currency: 'usd',
    });
    return response;
  } catch (error) {
    console.error('Failed to create payment intent:', error);
    throw error;
  }
};

/**
 * Confirm payment
 */
export const confirmPayment = async (paymentIntentId: string) => {
  try {
    const response = await api.post(ENDPOINTS.PAYMENT.CONFIRM_PAYMENT, {
      paymentIntentId,
    });
    return response;
  } catch (error) {
    console.error('Failed to confirm payment:', error);
    throw error;
  }
};

// ==================== SUBSCRIPTION ====================

/**
 * Get subscription details
 */
export const getSubscription = async () => {
  try {
    const response = await api.get(ENDPOINTS.SUBSCRIPTION.GET_PLAN);
    return response;
  } catch (error) {
    console.error('Failed to fetch subscription:', error);
    throw error;
  }
};

/**
 * Get subscription usage
 */
export const getSubscriptionUsage = async () => {
  try {
    const response = await api.get(ENDPOINTS.SUBSCRIPTION.GET_USAGE);
    return response;
  } catch (error) {
    console.error('Failed to fetch subscription usage:', error);
    throw error;
  }
};

// ==================== USAGE EXAMPLE IN COMPONENT ====================

/*
// Example: Using in a React component

import { useState, useEffect } from 'react';
import { getWalletBalance, addFunds } from './api-examples';

const WalletComponent = () => {
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBalance();
  }, []);

  const loadBalance = async () => {
    try {
      setLoading(true);
      const data = await getWalletBalance();
      setBalance(data.balance);
    } catch (error) {
      alert('Failed to load balance');
    } finally {
      setLoading(false);
    }
  };

  const handleAddFunds = async (amount: number) => {
    try {
      setLoading(true);
      await addFunds(amount, 'card');
      await loadBalance(); // Refresh balance
      alert('Funds added successfully!');
    } catch (error) {
      alert('Failed to add funds');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Balance: ${balance}</h2>
      <button onClick={() => handleAddFunds(100)} disabled={loading}>
        Add $100
      </button>
    </div>
  );
};
*/

// ==================== ERROR HANDLING PATTERN ====================

/**
 * Wrapper for API calls with consistent error handling
 */
export const safeApiCall = async <T,>(
  apiFunction: () => Promise<T>,
  errorMessage = 'Operation failed'
): Promise<T | null> => {
  try {
    return await apiFunction();
  } catch (error) {
    console.error(errorMessage, error);
    
    // You can add toast notifications here
    // toast.error(errorMessage);
    
    return null;
  }
};

// Usage:
// const balance = await safeApiCall(getWalletBalance, 'Failed to load balance');
