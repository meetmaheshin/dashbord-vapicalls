/**
 * User Service
 *
 * Handles user data fetching and management.
 * Separates user data logic from UI components.
 */

import axios, { AxiosRequestConfig } from "axios";
import type {
  UserInfoTransaction,
  UserInfoData,
  UserInfoResponse,
} from "../types";

// Re-export types for convenience
export type {
  UserInfoTransaction,
  UserInfoData,
  UserInfoResponse,
};

// ==================== API CONFIGURATION ====================

const USER_API_BASE_URL = import.meta.env.VITE_USER_API_BASE_URL || "https://be.heymira.ai";

/**
 * Get user phone from localStorage
 */
const getUserPhone = (): string | null => {
  return localStorage.getItem("userPhone");
};

// ==================== USER SERVICE ====================

/**
 * Get user information from the API
 *
 * @param userPhone - Optional user phone number. If not provided, will use the phone from localStorage
 * @returns User info response with user data and transactions
 * @throws Error if API request fails or user phone is not available
 */
export const getUserInfo = async (
  userPhone?: string
): Promise<UserInfoResponse> => {
  // Get user phone from parameter or localStorage
  const phone = userPhone || getUserPhone();

  if (!phone) {
    throw new Error("User phone number is required");
  }

  // Create axios config with custom base URL and headers
  const config: AxiosRequestConfig = {
    baseURL: USER_API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
      "user-phone": phone,
    },
  };

  try {
    // Make API call to get user info
    const response = await axios.get<UserInfoResponse>(
      "/api/ailancer-whatsapp/user-info",
      config
    );

    return response.data;
  } catch (error: any) {
    console.error("Error fetching user info:", error);

    if (error.response) {
      // Server responded with error status
      // Preserve the error object with response status for 401 handling
      const errorWithResponse = error as any;
      errorWithResponse.response = error.response;
      throw errorWithResponse;
    } else if (error.request) {
      // Request was made but no response received
      throw new Error("Network error: No response from server");
    } else {
      // Something else happened
      throw new Error(error.message || "Failed to fetch user info");
    }
  }
};

/**
 * Get user info and return only the data portion
 *
 * @param userPhone - Optional user phone number. If not provided, will use the phone from localStorage
 * @returns User info data
 * @throws Error if API request fails or user phone is not available
 */
export const getUserInfoData = async (
  userPhone?: string
): Promise<UserInfoData> => {
  const response = await getUserInfo(userPhone);
  return response.data;
};

