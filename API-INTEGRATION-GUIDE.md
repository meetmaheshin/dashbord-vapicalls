# 🎯 API & Webhook Integration Guide

## Overview

This dashboard is designed to make API integration as easy as possible. All API configurations are centralized in one file, and we provide clear examples for every integration point.

## 📁 Key Files

| File | Purpose | Action Required |
|------|---------|-----------------|
| `src/config/api.ts` | ⭐ **START HERE** - All API endpoints | Update URLs to match your backend |
| `src/api-examples.ts` | Copy-paste ready API functions | Use these in your components |
| `src/mockData.ts` | Mock data for testing | Replace with real API calls |
| `.env.example` | Environment variables template | Copy to `.env.local` and fill in |

## 🚀 Quick Integration Steps

### Step 1: Configure Your API Base URL

Edit `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api.com',  // ⬅️ Change this
  API_KEY: import.meta.env.VITE_API_KEY,
};
```

### Step 2: Update Endpoints

Review and update all endpoints in `src/config/api.ts` to match your backend:

```typescript
export const ENDPOINTS = {
  WALLET: {
    GET_BALANCE: '/wallet/balance',      // ⬅️ Update these
    ADD_FUNDS: '/wallet/add-funds',
    GET_TRANSACTIONS: '/wallet/transactions',
  },
  // ... more endpoints
};
```

### Step 3: Replace Mock Data

In each component, replace mock data imports with real API calls:

**Before:**
```typescript
import { fetchWalletBalance } from './mockData';
```

**After:**
```typescript
import { getWalletBalance } from './api-examples';
```

## 🔌 Component-by-Component Integration

### Dashboard (Wallet & Balance)

**File:** `src/pages/Dashboard/Dashboard.tsx`

**What to integrate:**
- Wallet balance display
- Add funds functionality
- Recent transactions

**Example:**
```typescript
import { getWalletBalance, addFunds } from '../../api-examples';

const Dashboard = () => {
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const loadBalance = async () => {
      const data = await getWalletBalance();
      setBalance(data.balance);
    };
    loadBalance();
  }, []);

  const handleAddFunds = async (amount: number) => {
    await addFunds(amount, selectedPaymentMethod);
    // Reload balance
    const data = await getWalletBalance();
    setBalance(data.balance);
  };
};
```

### Transactions Page

**File:** `src/pages/Transactions/Transactions.tsx`

**What to integrate:**
- Transaction listing
- Filtering & search
- CSV export

**Example:**
```typescript
import { getTransactions } from '../../api-examples';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const loadTransactions = async () => {
      const data = await getTransactions({
        type: filter.type,
        status: filter.status,
      });
      setTransactions(data);
    };
    loadTransactions();
  }, [filter]);
};
```

### User Profile

**File:** `src/pages/Profile/Profile.tsx`

**What to integrate:**
- Profile data loading
- Profile updates
- Avatar upload
- Password change
- 2FA toggle

**Example:**
```typescript
import {
  getUserProfile,
  updateUserProfile,
  uploadAvatar,
  changePassword,
} from '../../api-examples';

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      const data = await getUserProfile();
      setUser(data);
    };
    loadProfile();
  }, []);

  const handleSave = async () => {
    await updateUserProfile({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
  };
};
```

### AI Chat Widget

**File:** `src/components/ChatWidget/ChatWidget.tsx`

**What to integrate:**
- Send messages to AI
- Receive AI responses
- Conversation history

**Example:**
```typescript
import { sendAIMessage, startConversation } from '../../api-examples';

const ChatWidget = () => {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);

  const handleSendMessage = async (message: string) => {
    // Send to your AI backend
    const response = await sendAIMessage(message, conversationId);
    
    setMessages([...messages, {
      id: Date.now(),
      sender: 'ai',
      message: response.message,
      timestamp: new Date().toISOString(),
    }]);
  };
};
```

## 🔐 Authentication

### Setting Up Auth Token

After login, store the token:

```typescript
import { login } from './api-examples';

const handleLogin = async (email, password) => {
  const response = await login(email, password);
  // Token is automatically stored in localStorage
};
```

The token is automatically included in all API requests via the `getHeaders()` function in `api.ts`.

### Logout

```typescript
import { logout } from './api-examples';

const handleLogout = async () => {
  await logout();
  // Token is automatically removed
  // Redirect to login page
};
```

## 💳 Payment Integration

### Stripe Example

```typescript
import { createPaymentIntent, confirmPayment } from './api-examples';

const handleStripePayment = async (amount: number) => {
  // 1. Create payment intent
  const intent = await createPaymentIntent(amount);
  
  // 2. Show Stripe payment form (use @stripe/react-stripe-js)
  // 3. After user confirms payment:
  const result = await confirmPayment(intent.id);
  
  // 4. Update UI
  if (result.success) {
    alert('Payment successful!');
  }
};
```

### PayPal Example

```typescript
const handlePayPalPayment = async (amount: number) => {
  // Use PayPal SDK
  // After successful payment, call your backend:
  await api.post(ENDPOINTS.WALLET.ADD_FUNDS, {
    amount,
    paymentMethod: 'paypal',
    paymentId: paypalPaymentId,
  });
};
```

## 🪝 Webhook Configuration

### Step 1: Set Up Webhooks in Your Backend

Configure your payment provider to send webhooks to your backend:

- Stripe: Dashboard → Webhooks → Add endpoint
- PayPal: Developer Dashboard → Webhooks

### Step 2: Backend Webhook Handlers

Your backend should handle webhooks and update the database:

```javascript
// Example backend webhook handler (Node.js/Express)
app.post('/webhooks/payment/success', async (req, res) => {
  const { userId, amount, transactionId } = req.body;
  
  // Update user's wallet
  await updateWalletBalance(userId, amount);
  
  // Create transaction record
  await createTransaction({
    userId,
    amount,
    type: 'credit',
    status: 'completed',
    reference: transactionId,
  });
  
  res.json({ received: true });
});
```

### Step 3: Real-Time Updates (Optional)

For real-time balance updates, use WebSockets or polling:

```typescript
// WebSocket example
const ws = new WebSocket('wss://your-api.com/ws');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === 'BALANCE_UPDATE') {
    setBalance(data.newBalance);
  }
};

// Polling example
useEffect(() => {
  const interval = setInterval(async () => {
    const data = await getWalletBalance();
    setBalance(data.balance);
  }, 30000); // Poll every 30 seconds

  return () => clearInterval(interval);
}, []);
```

## 🔍 Testing Your Integration

### 1. Test with Postman/cURL

Before integrating, test your API endpoints:

```bash
# Test get balance
curl -H "Authorization: Bearer YOUR_TOKEN" \
     https://your-api.com/wallet/balance

# Test add funds
curl -X POST \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"amount": 100, "paymentMethod": "card"}' \
     https://your-api.com/wallet/add-funds
```

### 2. Console Logging

Enable detailed logging during development:

```typescript
const response = await api.post(ENDPOINTS.WALLET.ADD_FUNDS, data);
console.log('API Response:', response);
```

### 3. Error Handling

Always wrap API calls in try-catch:

```typescript
try {
  const response = await getWalletBalance();
  setBalance(response.balance);
} catch (error) {
  console.error('Failed to fetch balance:', error);
  // Show user-friendly error message
  alert('Failed to load balance. Please try again.');
}
```

## 🐛 Common Issues & Solutions

### Issue: CORS Errors

**Solution:** Configure CORS on your backend:

```javascript
// Express.js example
app.use(cors({
  origin: 'http://localhost:3000', // Your frontend URL
  credentials: true,
}));
```

### Issue: 401 Unauthorized

**Solution:** Check that auth token is properly stored:

```typescript
// After login
localStorage.setItem('authToken', token);

// Verify it's there
console.log('Token:', localStorage.getItem('authToken'));
```

### Issue: API Endpoint Not Found (404)

**Solution:** Double-check endpoint URLs in `api.ts` match your backend.

### Issue: Network Request Failed

**Solution:** 
1. Check `VITE_API_BASE_URL` in `.env.local`
2. Verify backend is running
3. Check network tab in browser DevTools

## 📊 API Response Format

We expect JSON responses in this format:

```typescript
// Success response
{
  "success": true,
  "data": { /* your data */ },
  "message": "Operation successful"
}

// Error response
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

Adjust the `apiRequest` function in `api.ts` if your backend uses a different format.

## 🎯 Next Steps

1. ✅ Update `src/config/api.ts` with your API URLs
2. ✅ Test endpoints with Postman/cURL
3. ✅ Replace mock data in components one by one
4. ✅ Set up webhooks in your payment provider
5. ✅ Test the complete flow end-to-end
6. ✅ Add error handling and loading states
7. ✅ Deploy to production

## 📞 Support

If you need help with integration:
- Check browser console for errors
- Review `src/api-examples.ts` for patterns
- Test API endpoints independently first
- Verify environment variables are set

Good luck! 🚀
