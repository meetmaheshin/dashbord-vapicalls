/**
 * API Configuration File
 *
 * This file centralizes all API endpoints and webhook configurations.
 * Update the BASE_URL and individual endpoints to match your backend services.
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

// ==================== QUERY PARAM CONSTANTS ====================
export const QUERY_PARAMS = {
  USER_PHONE: "user", // Query parameter name for user phone
};

// ==================== BASE CONFIGURATION ====================
export const API_CONFIG = {
  // Change this to your actual API base URL
  BASE_URL: import.meta.env.VITE_API_BASE_URL || "https://api.yourapp.com",

  // Timeout for API requests (in milliseconds)
  TIMEOUT: 30000,

  // API Key (if required) - Use environment variables in production
  API_KEY: import.meta.env.VITE_API_KEY || "",
};

// ==================== API ENDPOINTS ====================
export const ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    REGISTER: "/auth/register",
    REFRESH_TOKEN: "/auth/refresh",
  },

  // User Profile
  USER: {
    GET_PROFILE: "/user/profile",
    UPDATE_PROFILE: "/user/profile",
    CHANGE_PASSWORD: "/user/password",
    UPLOAD_AVATAR: "/user/avatar",
    ENABLE_2FA: "/user/2fa/enable",
    DISABLE_2FA: "/user/2fa/disable",
    GET_USER_INFO: "/api/ailancer-whatsapp/user-info",
  },

  // Wallet & Payments
  WALLET: {
    GET_BALANCE: "/wallet/balance",
    ADD_FUNDS: "/wallet/add-funds",
    GET_TRANSACTIONS: "/wallet/transactions",
    DOWNLOAD_TRANSACTIONS: "/wallet/transactions/download",
  },

  // Payment Gateway Integration
  PAYMENT: {
    CREATE_PAYMENT_URL: "/api/ailancer-whatsapp/payment/create",
    CREATE_PAYMENT_INTENT: "/payment/create-intent",
    CONFIRM_PAYMENT: "/payment/confirm",
    GET_PAYMENT_METHODS: "/payment/methods",
    ADD_PAYMENT_METHOD: "/payment/methods/add",
  },

  // AI Voice Agent
  AI_AGENT: {
    START_CONVERSATION: "/ai/conversation/start",
    SEND_MESSAGE: "/ai/conversation/message",
    GET_CONVERSATION_HISTORY: "/ai/conversation/history",
    END_CONVERSATION: "/ai/conversation/end",
  },

  // Subscription
  SUBSCRIPTION: {
    GET_PLAN: "/subscription/plan",
    UPGRADE_PLAN: "/subscription/upgrade",
    CANCEL_PLAN: "/subscription/cancel",
    GET_USAGE: "/subscription/usage",
  },
};

// ==================== WEBHOOK CONFIGURATION ====================
export const WEBHOOKS = {
  // Payment webhooks
  PAYMENT_SUCCESS: "/webhooks/payment/success",
  PAYMENT_FAILED: "/webhooks/payment/failed",

  // Subscription webhooks
  SUBSCRIPTION_CREATED: "/webhooks/subscription/created",
  SUBSCRIPTION_UPDATED: "/webhooks/subscription/updated",
  SUBSCRIPTION_CANCELLED: "/webhooks/subscription/cancelled",

  // Transaction webhooks
  TRANSACTION_COMPLETED: "/webhooks/transaction/completed",
};

// ==================== AXIOS INSTANCE ====================

/**
 * Create axios instance with base configuration
 */
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor to add headers
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // Ensure headers object exists
    if (!config.headers) {
      config.headers = {} as any;
    }

    // Add API key if configured
    if (API_CONFIG.API_KEY) {
      config.headers["X-API-Key"] = API_CONFIG.API_KEY;
    }

    // Add auth token from localStorage
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    // Add user-phone header from localStorage
    const userPhone = localStorage.getItem("userPhone");
    if (userPhone) {
      config.headers["user-phone"] = userPhone;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for error handling
 */
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    console.error("API Request Error:", error);

    // Handle 401 Unauthorized - cleanup and refresh
    if (error.response?.status === 401) {
      // Cleanup localStorage
      localStorage.clear();

      // Refresh the page to reset application state
      window.location.reload();

      // Return a rejected promise to prevent further processing
      return Promise.reject(new Error("Unauthorized: Session expired"));
    }

    if (error.response) {
      // Server responded with error status
      const errorMessage =
        error.response.data?.message || `HTTP ${error.response.status}`;
      throw new Error(errorMessage);
    } else if (error.request) {
      // Request was made but no response received
      throw new Error("Network error: No response from server");
    } else {
      // Something else happened
      throw new Error(error.message || "Request failed");
    }
  }
);

// ==================== API HELPER FUNCTIONS ====================

/**
 * Build full API URL
 */
export const buildUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

/**
 * API Methods using axios
 */
export const api = {
  get: <T>(endpoint: string, config?: AxiosRequestConfig): Promise<T> =>
    axiosInstance.get<T>(endpoint, config).then((response) => response.data),

  post: <T>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> =>
    axiosInstance
      .post<T>(endpoint, data, config)
      .then((response) => response.data),

  put: <T>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> =>
    axiosInstance
      .put<T>(endpoint, data, config)
      .then((response) => response.data),

  delete: <T>(endpoint: string, config?: AxiosRequestConfig): Promise<T> =>
    axiosInstance.delete<T>(endpoint, config).then((response) => response.data),

  patch: <T>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<T> =>
    axiosInstance
      .patch<T>(endpoint, data, config)
      .then((response) => response.data),
};

// Export axios instance for advanced usage
export { axiosInstance };

export default api;
