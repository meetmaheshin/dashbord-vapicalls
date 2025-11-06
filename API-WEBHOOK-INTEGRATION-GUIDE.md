# 🔗 Where to Add Your APIs and Webhooks - Complete Guide

## 📂 File Structure Overview

Here are the **3 main files** where you'll add your APIs and webhooks:

```
src/
├── config/
│   ├── api.ts              👈 #1 MAIN API CONFIGURATION
│   ├── vapi.ts            👈 Vapi AI settings (already configured)
│   └── cashfree.ts        👈 Cashfree payment settings (already configured)
├── api-examples.ts         👈 #2 COPY-PASTE API FUNCTIONS
└── .env.local             👈 #3 YOUR API CREDENTIALS (create this file)
```

---

## 🎯 #1 MAIN FILE: `src/config/api.ts`

**This is where you update your API base URL and endpoints.**

### Step 1: Update Your Base URL

```typescript
// Line 11 in src/config/api.ts
export const API_CONFIG = {
  // 👇 CHANGE THIS TO YOUR ACTUAL API URL
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://your-api-domain.com',
  
  TIMEOUT: 30000,
  API_KEY: import.meta.env.VITE_API_KEY || '',
};
```

### Step 2: Update API Endpoints (Lines 18-70)

```typescript
export const ENDPOINTS = {
  // 👇 UPDATE THESE TO MATCH YOUR BACKEND ROUTES
  
  // Authentication
  AUTH: {
    LOGIN: '/api/auth/login',           // 👈 Your login endpoint
    LOGOUT: '/api/auth/logout',         // 👈 Your logout endpoint
    REGISTER: '/api/auth/register',     // 👈 Your register endpoint
    REFRESH_TOKEN: '/api/auth/refresh', // 👈 Your token refresh endpoint
  },

  // User Profile
  USER: {
    GET_PROFILE: '/api/user/profile',        // 👈 Get user data
    UPDATE_PROFILE: '/api/user/profile',     // 👈 Update user data
    CHANGE_PASSWORD: '/api/user/password',   // 👈 Change password
    UPLOAD_AVATAR: '/api/user/avatar',       // 👈 Upload profile picture
    ENABLE_2FA: '/api/user/2fa/enable',      // 👈 Enable 2FA
    DISABLE_2FA: '/api/user/2fa/disable',    // 👈 Disable 2FA
  },

  // Wallet & Payments
  WALLET: {
    GET_BALANCE: '/api/wallet/balance',              // 👈 Get wallet balance
    ADD_FUNDS: '/api/wallet/add-funds',              // 👈 Add money to wallet
    GET_TRANSACTIONS: '/api/wallet/transactions',     // 👈 Transaction history
    DOWNLOAD_TRANSACTIONS: '/api/wallet/export',      // 👈 Export CSV
  },

  // Payment Gateway
  PAYMENT: {
    CREATE_PAYMENT_INTENT: '/api/payment/create',    // 👈 Start payment
    CONFIRM_PAYMENT: '/api/payment/confirm',          // 👈 Confirm payment
    GET_PAYMENT_METHODS: '/api/payment/methods',      // 👈 Get payment methods
    ADD_PAYMENT_METHOD: '/api/payment/methods/add',   // 👈 Add new payment method
  },

  // AI Voice Agent (Your main feature!)
  AI_AGENT: {
    START_CONVERSATION: '/api/ai/conversation/start',     // 👈 Start AI chat
    SEND_MESSAGE: '/api/ai/conversation/message',         // 👈 Send message to AI
    GET_CONVERSATION_HISTORY: '/api/ai/conversation/history', // 👈 Get chat history
    END_CONVERSATION: '/api/ai/conversation/end',         // 👈 End AI chat
  },

  // Subscription Management
  SUBSCRIPTION: {
    GET_PLAN: '/api/subscription/plan',        // 👈 Current subscription
    UPGRADE_PLAN: '/api/subscription/upgrade', // 👈 Upgrade subscription
    CANCEL_PLAN: '/api/subscription/cancel',   // 👈 Cancel subscription
    GET_USAGE: '/api/subscription/usage',      // 👈 Usage statistics
  },
};
```

### Step 3: Update Webhook URLs (Lines 72-88)

```typescript
export const WEBHOOKS = {
  // 👇 UPDATE THESE TO YOUR WEBHOOK ENDPOINTS
  
  // Payment webhooks
  PAYMENT_SUCCESS: '/webhooks/payment/success',    // 👈 Payment completed
  PAYMENT_FAILED: '/webhooks/payment/failed',      // 👈 Payment failed
  
  // Cashfree webhooks (already configured)
  CASHFREE: '/webhooks/cashfree',                  // 👈 Cashfree notifications
  CASHFREE_SUCCESS: '/webhooks/cashfree/success',  // 👈 Cashfree success
  CASHFREE_FAILED: '/webhooks/cashfree/failed',    // 👈 Cashfree failure
  
  // Subscription webhooks
  SUBSCRIPTION_CREATED: '/webhooks/subscription/created',     // 👈 New subscription
  SUBSCRIPTION_UPDATED: '/webhooks/subscription/updated',     // 👈 Subscription changed
  SUBSCRIPTION_CANCELLED: '/webhooks/subscription/cancelled', // 👈 Subscription cancelled
  
  // Transaction webhooks
  TRANSACTION_COMPLETED: '/webhooks/transaction/completed',   // 👈 Transaction done
  
  // 👇 ADD YOUR CUSTOM WEBHOOKS HERE
  AI_CONVERSATION_ENDED: '/webhooks/ai/conversation/ended',   // 👈 AI chat ended
  USER_REGISTERED: '/webhooks/user/registered',              // 👈 New user signup
  WALLET_LOW_BALANCE: '/webhooks/wallet/low-balance',        // 👈 Low balance alert
};
```

---

## 🎯 #2 API FUNCTIONS: `src/api-examples.ts`

**This file contains ready-to-use functions. Copy these into your components.**

### Ready-to-Use API Functions:

```typescript
// Example: Get wallet balance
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

// Example: Add funds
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

// Example: Get transactions
export const getTransactions = async (filters?: {
  startDate?: string;
  endDate?: string;
  type?: string;
  status?: string;
}) => {
  try {
    const queryParams = new URLSearchParams();
    if (filters?.startDate) queryParams.append('startDate', filters.startDate);
    if (filters?.endDate) queryParams.append('endDate', filters.endDate);
    if (filters?.type) queryParams.append('type', filters.type);
    if (filters?.status) queryParams.append('status', filters.status);
    
    const url = `${ENDPOINTS.WALLET.GET_TRANSACTIONS}?${queryParams.toString()}`;
    const response = await api.get(url);
    return response;
  } catch (error) {
    console.error('Failed to fetch transactions:', error);
    throw error;
  }
};
```

---

## 🎯 #3 CREDENTIALS: `.env.local`

**Create this file in your project root and add your API credentials.**

### Create `.env.local` file:

```bash
# Copy .env.example to .env.local
cp .env.example .env.local
```

### Add Your API Credentials:

```bash
# .env.local (CREATE THIS FILE)

# 👇 YOUR MAIN API CONFIGURATION
VITE_API_BASE_URL=https://your-api-domain.com
VITE_API_KEY=your-secret-api-key-here

# 👇 VAPI AI (Already configured - don't change unless you have your own)
VITE_VAPI_PUBLIC_KEY=64d38a10-00d5-473a-91df-541081444232
VITE_VAPI_ASSISTANT_ID=72d34ecb-95b3-41a1-be69-be4b8d17592e

# 👇 CASHFREE PAYMENTS (Update with your form URL)
VITE_CASHFREE_FORM_URL=https://payments.cashfree.com/forms/your-form-id
VITE_CASHFREE_ENVIRONMENT=production

# 👇 ADD YOUR OTHER SERVICE CREDENTIALS
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_key
VITE_ANALYTICS_ID=your-analytics-id
VITE_DATABASE_URL=your-database-url
VITE_WEBHOOK_SECRET=your-webhook-secret
```

---

## 🚀 How to Use in Your Components

### Example 1: Dashboard Component

```typescript
// In src/pages/Dashboard/Dashboard.tsx
import { getWalletBalance, addFunds } from '../../api-examples';

const Dashboard = () => {
  const [balance, setBalance] = useState(0);
  
  // Fetch real wallet balance
  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const data = await getWalletBalance();
        setBalance(data.balance);
      } catch (error) {
        console.error('Error fetching balance:', error);
      }
    };
    
    fetchBalance();
  }, []);

  // Add funds with real API
  const handleAddFunds = async (amount: string, paymentMethod: string) => {
    try {
      await addFunds(parseFloat(amount), paymentMethod);
      // Refresh balance after adding funds
      const data = await getWalletBalance();
      setBalance(data.balance);
    } catch (error) {
      console.error('Error adding funds:', error);
    }
  };
};
```

### Example 2: Transactions Component

```typescript
// In src/pages/Transactions/Transactions.tsx
import { getTransactions } from '../../api-examples';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getTransactions({
          startDate: '2024-01-01',
          endDate: '2024-12-31',
          type: 'all',
          status: 'completed'
        });
        setTransactions(data.transactions);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      }
    };
    
    fetchTransactions();
  }, []);
};
```

---

## 🔗 Quick Setup Checklist

### ✅ Step-by-Step Setup:

1. **Create `.env.local`**:
   ```bash
   cp .env.example .env.local
   ```

2. **Update your API URL in `.env.local`**:
   ```bash
   VITE_API_BASE_URL=https://your-api-domain.com
   VITE_API_KEY=your-api-key
   ```

3. **Update endpoints in `src/config/api.ts`**:
   - Change the endpoint paths to match your backend
   - Add any new endpoints you need

4. **Copy API functions from `src/api-examples.ts`**:
   - Copy the functions you need to your components
   - Modify them to match your API response format

5. **Replace mock data in components**:
   - Update Dashboard to use real wallet balance
   - Update Transactions to use real transaction data
   - Update Profile to use real user data

---

## 📝 Common API Patterns

### GET Request:
```typescript
const data = await api.get(ENDPOINTS.WALLET.GET_BALANCE);
```

### POST Request:
```typescript
const result = await api.post(ENDPOINTS.WALLET.ADD_FUNDS, {
  amount: 100,
  paymentMethod: 'card'
});
```

### PUT Request:
```typescript
const updated = await api.put(ENDPOINTS.USER.UPDATE_PROFILE, {
  name: 'John Doe',
  email: 'john@example.com'
});
```

### DELETE Request:
```typescript
await api.delete(`/api/transactions/${transactionId}`);
```

---

## 🔧 Backend Webhook Examples

### Example Node.js/Express Webhooks:

```javascript
// Cashfree webhook handler
app.post('/webhooks/cashfree', (req, res) => {
  const { orderId, orderAmount, paymentStatus, customerId } = req.body;
  
  if (paymentStatus === 'SUCCESS') {
    // Update user's wallet balance in database
    updateWalletBalance(customerId, orderAmount);
    
    // Log transaction
    logTransaction({
      userId: customerId,
      amount: orderAmount,
      type: 'credit',
      status: 'completed',
      method: 'cashfree'
    });
  }
  
  res.status(200).json({ success: true });
});

// Transaction completed webhook
app.post('/webhooks/transaction/completed', (req, res) => {
  const { transactionId, userId, amount } = req.body;
  
  // Send notification to user
  sendNotification(userId, `Transaction of $${amount} completed`);
  
  res.status(200).json({ received: true });
});
```

---

## 🎯 Summary

### Your API integration points:

1. **`src/config/api.ts`** → Update BASE_URL and endpoints
2. **`.env.local`** → Add your API credentials  
3. **`src/api-examples.ts`** → Copy API functions to your components
4. **Components** → Replace mock data with real API calls

### Files already configured:
- ✅ **Vapi AI** (`src/config/vapi.ts`)
- ✅ **Cashfree Payments** (`src/config/cashfree.ts`)  
- ✅ **Layout & UI** (fully responsive)

**Just update the 3 main files above and you're ready to go!** 🚀

Need help with a specific API integration? Let me know which endpoint you want to implement first!