# Cashfree Payment Integration Guide

## Overview

This project now includes Cashfree payment integration, allowing users to add funds to their wallet using Cashfree's payment gateway.

## Integration Details

### Files Modified/Created

1. **`src/config/cashfree.ts`** - Cashfree configuration file
2. **`src/pages/Dashboard/Dashboard.tsx`** - Updated to include Cashfree payment option

### How It Works

1. Users select "Cashfree" as their payment method in the Dashboard
2. They enter the amount they want to add
3. Clicking "Pay with Cashfree" opens the Cashfree payment form in a new tab
4. Users complete the payment on Cashfree's secure platform
5. After payment, users are redirected back based on success/failure

## Configuration

### Update Cashfree Payment Form URL

Edit `src/config/cashfree.ts`:

```typescript
export const CASHFREE_CONFIG = {
  // Replace with your actual Cashfree payment form URL
  paymentFormUrl: 'https://payments.cashfree.com/forms/YOUR_FORM_ID',
  
  // Environment: 'production' or 'sandbox'
  environment: 'production',
  
  // Whether to open payment in new tab
  openInNewTab: true,
  
  // Callback URLs (configure these in your Cashfree dashboard)
  callbackUrls: {
    success: `${window.location.origin}/payment-success`,
    failure: `${window.location.origin}/payment-failure`,
  },
};
```

### Cashfree Dashboard Setup

1. **Create Payment Form**
   - Log in to your Cashfree dashboard
   - Navigate to Payment Forms section
   - Create a new payment form or use existing one
   - Copy the form URL (e.g., `https://payments.cashfree.com/forms/xyz12b12`)

2. **Configure Webhooks** (Optional)
   - In Cashfree dashboard, go to Webhooks settings
   - Add your webhook URL: `https://your-domain.com/api/webhooks/cashfree`
   - Select events to listen for:
     - `PAYMENT_SUCCESS`
     - `PAYMENT_FAILED`
     - `PAYMENT_USER_DROPPED`

3. **Set Redirect URLs**
   - Success URL: `https://your-domain.com/payment-success`
   - Failure URL: `https://your-domain.com/payment-failure`

## Payment Flow

```
User selects Cashfree → Enters amount → Clicks "Pay with Cashfree"
    ↓
Opens Cashfree payment form in new tab
    ↓
User completes payment on Cashfree
    ↓
Cashfree redirects to success/failure URL
    ↓
Your backend receives webhook notification
    ↓
Update wallet balance in database
    ↓
Show success message to user
```

## Backend Integration

You'll need to create backend endpoints to handle Cashfree webhooks:

### 1. Webhook Endpoint

Create an endpoint to receive payment notifications from Cashfree:

```typescript
// Example: /api/webhooks/cashfree
app.post('/api/webhooks/cashfree', async (req, res) => {
  const { orderId, orderAmount, paymentStatus } = req.body;
  
  // Verify webhook signature (important for security)
  const isValid = verifyCashfreeSignature(req);
  if (!isValid) {
    return res.status(400).json({ error: 'Invalid signature' });
  }
  
  // Handle payment status
  if (paymentStatus === 'SUCCESS') {
    // Update user's wallet balance
    await updateWalletBalance(userId, orderAmount);
    
    // Log transaction
    await createTransaction({
      userId,
      amount: orderAmount,
      type: 'credit',
      status: 'completed',
      paymentMethod: 'cashfree',
      description: 'Added funds via Cashfree',
    });
  }
  
  res.status(200).json({ success: true });
});
```

### 2. Payment Status Pages

Create success and failure pages:

**`src/pages/PaymentSuccess/PaymentSuccess.tsx`**
```typescript
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentSuccess = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Refresh wallet balance
    // Show success message
    setTimeout(() => navigate('/dashboard'), 3000);
  }, []);
  
  return (
    <div className="success-page">
      <h1>Payment Successful!</h1>
      <p>Your wallet has been credited.</p>
    </div>
  );
};
```

## Security Considerations

1. **Webhook Verification**
   - Always verify Cashfree webhook signatures
   - Use the secret key from your Cashfree dashboard
   - Example verification code:
   ```typescript
   import crypto from 'crypto';
   
   function verifyCashfreeSignature(req) {
     const signature = req.headers['x-cashfree-signature'];
     const timestamp = req.headers['x-cashfree-timestamp'];
     const body = JSON.stringify(req.body);
     
     const expectedSignature = crypto
       .createHmac('sha256', CASHFREE_SECRET_KEY)
       .update(timestamp + body)
       .digest('base64');
     
     return signature === expectedSignature;
   }
   ```

2. **Environment Variables**
   - Store sensitive data in `.env`:
   ```
   CASHFREE_APP_ID=your_app_id
   CASHFREE_SECRET_KEY=your_secret_key
   CASHFREE_WEBHOOK_URL=https://your-domain.com/api/webhooks/cashfree
   ```

3. **HTTPS Only**
   - Use HTTPS for all production URLs
   - Cashfree requires HTTPS for webhooks

## Testing

### Sandbox Environment

1. Use Cashfree sandbox credentials for testing
2. Update `src/config/cashfree.ts`:
   ```typescript
   environment: 'sandbox',
   paymentFormUrl: 'https://sandbox.cashfree.com/forms/YOUR_SANDBOX_FORM',
   ```

### Test Payment Flow

1. Open Dashboard
2. Select "Cashfree" payment method
3. Enter test amount (e.g., $10)
4. Click "Pay with Cashfree"
5. Use Cashfree test cards:
   - Success: `4111111111111111`
   - Failure: `4000000000000002`
   - CVV: `123`, Expiry: Any future date

## Amount Passing (Optional)

If your Cashfree form supports URL parameters, the integration already passes the amount:

```typescript
// In src/config/cashfree.ts
const url = amount ? `${paymentFormUrl}?amount=${amount}` : paymentFormUrl;
```

Configure your Cashfree form to read the `amount` parameter from the URL.

## API Integration Example

Add Cashfree endpoints to `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  // ... existing config
  ENDPOINTS: {
    // ... existing endpoints
    CASHFREE: {
      WEBHOOK: '/api/webhooks/cashfree',
      VERIFY_PAYMENT: '/api/cashfree/verify',
      ORDER_STATUS: '/api/cashfree/order/:orderId',
    },
  },
};
```

## Troubleshooting

### Payment Not Redirecting
- Check if popup blocker is enabled
- Verify `openInNewTab` setting in config
- Ensure payment form URL is correct

### Webhook Not Received
- Verify webhook URL in Cashfree dashboard
- Check if endpoint is accessible (use tools like ngrok for local testing)
- Verify HTTPS is enabled
- Check server logs for errors

### Amount Not Passing
- Ensure your Cashfree form supports URL parameters
- Check browser console for errors
- Verify the URL format in network tab

## Production Checklist

- [ ] Update `paymentFormUrl` with production form URL
- [ ] Set `environment` to `'production'`
- [ ] Configure production webhook URL in Cashfree dashboard
- [ ] Set up proper redirect URLs (success/failure)
- [ ] Implement webhook signature verification
- [ ] Test with real payment methods
- [ ] Set up monitoring for failed payments
- [ ] Configure email notifications for payment status
- [ ] Implement proper error handling
- [ ] Add transaction logging

## Support

For Cashfree-specific issues:
- Documentation: https://docs.cashfree.com
- Support: support@cashfree.com
- Dashboard: https://dashboard.cashfree.com

## Next Steps

1. **Create Payment Success/Failure Pages**
   ```bash
   mkdir src/pages/PaymentSuccess
   mkdir src/pages/PaymentFailure
   ```

2. **Add Routes**
   ```typescript
   // In src/App.tsx
   <Route path="/payment-success" element={<PaymentSuccess />} />
   <Route path="/payment-failure" element={<PaymentFailure />} />
   ```

3. **Implement Backend Webhook Handler**
   - Create webhook endpoint
   - Verify signatures
   - Update wallet balance
   - Log transactions

4. **Add Real-time Updates**
   - Use WebSocket or polling to update wallet balance
   - Show notifications when payment completes

## Additional Features

Consider adding:
- Payment history filtering by method
- Cashfree-specific transaction details
- Refund functionality
- Recurring payment support
- Multi-currency support
- Payment analytics dashboard
