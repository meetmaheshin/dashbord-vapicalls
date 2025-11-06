/**
 * API Configuration File
 * 
 * This file centralizes all API endpoints and webhook configurations.
 * Update the BASE_URL and individual endpoints to match your backend services.
 */

// ==================== BASE CONFIGURATION ====================
export const API_CONFIG = {
  // Change this to your actual API base URL
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.yourapp.com',
  
  // Timeout for API requests (in milliseconds)
  TIMEOUT: 30000,
  
  // API Key (if required) - Use environment variables in production
  API_KEY: import.meta.env.VITE_API_KEY || '',
};

// ==================== API ENDPOINTS ====================
export const ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh',
  },

  // User Profile
  USER: {
    GET_PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
    CHANGE_PASSWORD: '/user/password',
    UPLOAD_AVATAR: '/user/avatar',
    ENABLE_2FA: '/user/2fa/enable',
    DISABLE_2FA: '/user/2fa/disable',
  },

  // Wallet & Payments
  WALLET: {
    GET_BALANCE: '/wallet/balance',
    ADD_FUNDS: '/wallet/add-funds',
    GET_TRANSACTIONS: '/wallet/transactions',
    DOWNLOAD_TRANSACTIONS: '/wallet/transactions/download',
  },

  // Payment Gateway Integration
  PAYMENT: {
    CREATE_PAYMENT_INTENT: '/payment/create-intent',
    CONFIRM_PAYMENT: '/payment/confirm',
    GET_PAYMENT_METHODS: '/payment/methods',
    ADD_PAYMENT_METHOD: '/payment/methods/add',
  },

  // AI Voice Agent
  AI_AGENT: {
    START_CONVERSATION: '/ai/conversation/start',
    SEND_MESSAGE: '/ai/conversation/message',
    GET_CONVERSATION_HISTORY: '/ai/conversation/history',
    END_CONVERSATION: '/ai/conversation/end',
  },

  // Subscription
  SUBSCRIPTION: {
    GET_PLAN: '/subscription/plan',
    UPGRADE_PLAN: '/subscription/upgrade',
    CANCEL_PLAN: '/subscription/cancel',
    GET_USAGE: '/subscription/usage',
  },
};

// ==================== WEBHOOK CONFIGURATION ====================
export const WEBHOOKS = {
  // Payment webhooks
  PAYMENT_SUCCESS: '/webhooks/payment/success',
  PAYMENT_FAILED: '/webhooks/payment/failed',
  
  // Cashfree webhooks
  CASHFREE: '/webhooks/cashfree',
  CASHFREE_SUCCESS: '/webhooks/cashfree/success',
  CASHFREE_FAILED: '/webhooks/cashfree/failed',
  
  // Subscription webhooks
  SUBSCRIPTION_CREATED: '/webhooks/subscription/created',
  SUBSCRIPTION_UPDATED: '/webhooks/subscription/updated',
  SUBSCRIPTION_CANCELLED: '/webhooks/subscription/cancelled',
  
  // Transaction webhooks
  TRANSACTION_COMPLETED: '/webhooks/transaction/completed',
};

// ==================== API HELPER FUNCTIONS ====================

/**
 * Build full API URL
 */
export const buildUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

/**
 * Get default headers for API requests
 */
export const getHeaders = (): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // Add API key if configured
  if (API_CONFIG.API_KEY) {
    headers['X-API-Key'] = API_CONFIG.API_KEY;
  }

  // Add auth token from localStorage
  const token = localStorage.getItem('authToken');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

/**
 * Generic API request wrapper
 */
export const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const url = buildUrl(endpoint);
  const headers = getHeaders();

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...headers,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

/**
 * API Methods
 */
export const api = {
  get: <T>(endpoint: string) => apiRequest<T>(endpoint, { method: 'GET' }),
  
  post: <T>(endpoint: string, data?: any) =>
    apiRequest<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    }),
  
  put: <T>(endpoint: string, data?: any) =>
    apiRequest<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    }),
  
  delete: <T>(endpoint: string) =>
    apiRequest<T>(endpoint, { method: 'DELETE' }),
  
  patch: <T>(endpoint: string, data?: any) =>
    apiRequest<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    }),
};

export default api;
