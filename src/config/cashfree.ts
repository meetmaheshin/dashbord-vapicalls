/**
 * Cashfree Payment Configuration
 * 
 * Configure your Cashfree payment form link here
 */

export const CASHFREE_CONFIG = {
  // Your Cashfree payment form URL
  paymentFormUrl: 'https://payments.cashfree.com/forms/xyz12b12',
  
  // Environment: 'production' or 'sandbox'
  environment: 'production' as 'production' | 'sandbox',
  
  // Additional configuration
  openInNewTab: true,
  
  // Callback URLs (optional - configure these in your Cashfree dashboard)
  callbackUrls: {
    success: `${window.location.origin}/payment-success`,
    failure: `${window.location.origin}/payment-failure`,
  },
};

/**
 * Helper function to open Cashfree payment form
 * @param amount - Optional amount to pass (if your form supports URL parameters)
 */
export const openCashfreePayment = (amount?: string) => {
  const { paymentFormUrl, openInNewTab } = CASHFREE_CONFIG;
  
  // You can append amount as a query parameter if your Cashfree form supports it
  const url = amount ? `${paymentFormUrl}?amount=${amount}` : paymentFormUrl;
  
  if (openInNewTab) {
    window.open(url, '_blank');
  } else {
    window.location.href = url;
  }
};
