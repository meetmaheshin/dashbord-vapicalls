# Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes

### 1. Install Dependencies
```powershell
npm install
```

### 2. Configure Your API
Edit `src/config/api.ts` and set your API base URL:
```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api-url.com', // ⬅️ CHANGE THIS
};
```

### 3. Start Development Server
```powershell
npm run dev
```

### 4. Open in Browser
Navigate to: http://localhost:3000

## 🔌 Quick API Integration

### Example: Connect Wallet API

In `src/pages/Dashboard/Dashboard.tsx`, replace the mock data:

```typescript
// Before (mock):
const walletBalance = 1250.50;

// After (real API):
const [walletBalance, setWalletBalance] = useState(0);

useEffect(() => {
  const fetchBalance = async () => {
    const response = await api.get(ENDPOINTS.WALLET.GET_BALANCE);
    setWalletBalance(response.balance);
  };
  fetchBalance();
}, []);
```

## 📍 Important Files

- `src/config/api.ts` - **START HERE** for API configuration
- `src/pages/Dashboard/Dashboard.tsx` - Wallet & balance
- `src/pages/Transactions/Transactions.tsx` - Transaction history  
- `src/pages/Profile/Profile.tsx` - User profile & settings
- `src/components/ChatWidget/ChatWidget.tsx` - AI chat

## 🎯 Next Steps

1. ✅ Update API base URL in `src/config/api.ts`
2. ✅ Replace mock data with real API calls
3. ✅ Configure webhooks for payment notifications
4. ✅ Customize colors and branding
5. ✅ Deploy to production

See README.md for detailed documentation.
