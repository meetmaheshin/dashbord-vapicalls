/**
 * Payment Service
 *
 * Handles payment gateway integration logic for Stripe and Cashfree.
 * Separates payment processing logic from UI components.
 */

import { api, ENDPOINTS } from "../config/api";

// ==================== TYPES ====================

export type PaymentGateway = "stripe" | "cashfree";

export interface CreatePaymentRequest {
  amount: number;
  paymentGateway: PaymentGateway;
  userPhone?: string;
}

export interface CreatePaymentResponse {
  status: boolean;
  message: string;
  payment_session_id: string;
  payment_url?: string;
}

// ==================== CASHFREE CONFIGURATION ====================

const CASHFREE_CONFIG = {
  SANDBOX_BASE_URL: "https://sandbox.cashfree.com",
  PRODUCTION_BASE_URL: "https://payments.cashfree.com",
  CHECKOUT_PATH: "/pg/view/sessions/checkout",
};

/**
 * Get Cashfree base URL based on environment
 */
const getCashfreeBaseUrl = (): string => {
  const env = import.meta.env.VITE_CASHFREE_ENVIRONMENT;
  return env === "production"
    ? CASHFREE_CONFIG.PRODUCTION_BASE_URL
    : CASHFREE_CONFIG.SANDBOX_BASE_URL;
};

/**
 * Generate browser metadata for Cashfree checkout
 */
const generateBrowserMetadata = (): string => {
  const browserMeta = {
    userAgent: window.navigator.userAgent,
  };
  const sortedMeta = Object.entries(browserMeta)
    .sort()
    .reduce((o, [k, v]) => {
      o[k] = v;
      return o;
    }, {} as Record<string, string>);
  return btoa(JSON.stringify(sortedMeta));
};

// ==================== PAYMENT REDIRECT HANDLERS ====================

/**
 * Redirect to Cashfree checkout page in a new tab
 * Creates and submits a form to Cashfree's checkout endpoint
 */
const redirectToCashfreeCheckout = (paymentSessionId: string): void => {
  const baseUrl = getCashfreeBaseUrl();
  const checkoutUrl = `${baseUrl}${CASHFREE_CONFIG.CHECKOUT_PATH}`;

  // Create form element
  const form = document.createElement("form");
  form.method = "POST";
  form.action = checkoutUrl;
  form.target = "_blank"; // Open in new tab

  // Add payment_session_id
  const sessionInput = document.createElement("input");
  sessionInput.type = "hidden";
  sessionInput.name = "payment_session_id";
  sessionInput.value = paymentSessionId;
  form.appendChild(sessionInput);

  // Add platform info
  const platformInput = document.createElement("input");
  platformInput.type = "hidden";
  platformInput.name = "platform";
  platformInput.value = "web";
  form.appendChild(platformInput);

  // Add browser metadata
  const metaInput = document.createElement("input");
  metaInput.type = "hidden";
  metaInput.name = "browser_meta";
  metaInput.value = generateBrowserMetadata();
  form.appendChild(metaInput);

  // Submit form to redirect in new tab
  document.body.appendChild(form);
  form.submit();

  // Clean up form after submission
  setTimeout(() => {
    if (form.parentNode) {
      form.parentNode.removeChild(form);
    }
  }, 100);
};

/**
 * Redirect to Stripe checkout in a new tab
 * Stripe provides a direct URL for redirection
 */
const redirectToStripeCheckout = (paymentUrl: string): void => {
  window.open(paymentUrl, "_blank", "noopener,noreferrer");
};

// ==================== MAIN PAYMENT SERVICE ====================

/**
 * Create payment session and redirect to payment gateway
 *
 * @param request - Payment creation request
 * @throws Error if payment creation fails or invalid response
 */
export const createPaymentAndRedirect = async (
  request: CreatePaymentRequest
): Promise<void> => {
  const { amount, paymentGateway, userPhone } = request;

  // Get user phone from localStorage if not provided
  const phone = userPhone || localStorage.getItem("userPhone") || "";

  // Call API to create payment session
  const response = await api.post<CreatePaymentResponse>(
    ENDPOINTS.PAYMENT.CREATE_PAYMENT_URL,
    {
      amount,
      custom_phone_number: phone,
      payment_gateway: paymentGateway,
    }
  );

  // Handle response based on payment gateway
  if (paymentGateway === "cashfree") {
    if (!response.payment_session_id) {
      throw new Error("Payment session ID not received from server");
    }
    redirectToCashfreeCheckout(response.payment_session_id);
  } else if (paymentGateway === "stripe") {
    // Stripe can return either payment_url or payment_session_id (which is the URL)
    const paymentUrl = response.payment_url || response.payment_session_id;
    if (!paymentUrl) {
      throw new Error("Payment URL not received from server");
    }
    redirectToStripeCheckout(paymentUrl);
  } else {
    throw new Error(`Unsupported payment gateway: ${paymentGateway}`);
  }
};

/**
 * Create payment session without redirecting
 * Useful for cases where you want to handle the redirect manually
 *
 * @param request - Payment creation request
 * @returns Payment response with session ID or URL
 */
export const createPaymentSession = async (
  request: CreatePaymentRequest
): Promise<CreatePaymentResponse> => {
  const { amount, paymentGateway, userPhone } = request;

  // Get user phone from localStorage if not provided
  const phone = userPhone || localStorage.getItem("userPhone") || "";

  // Call API to create payment session
  const response = await api.post<CreatePaymentResponse>(
    ENDPOINTS.PAYMENT.CREATE_PAYMENT_URL,
    {
      amount,
      custom_phone_number: phone,
      payment_gateway: paymentGateway,
    }
  );

  return response;
};

/**
 * Get payment URL for a given gateway and session ID
 *
 * @param gateway - Payment gateway type
 * @param sessionId - Payment session ID
 * @returns Payment URL or null if gateway doesn't support direct URLs
 */
export const getPaymentUrl = (
  gateway: PaymentGateway,
  sessionId: string
): string | null => {
  if (gateway === "stripe") {
    // For Stripe, sessionId is typically the URL itself
    return sessionId;
  } else if (gateway === "cashfree") {
    // Cashfree requires form submission, but we can return the checkout URL
    const baseUrl = getCashfreeBaseUrl();
    return `${baseUrl}${CASHFREE_CONFIG.CHECKOUT_PATH}`;
  }
  return null;
};
