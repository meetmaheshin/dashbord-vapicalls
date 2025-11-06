# AI Girlfriend Voice Agent Dashboard

A modern, responsive dashboard for managing your AI girlfriend voice agent platform. Built with React, TypeScript, and Vite.

## 🌟 Features

### 💰 Wallet & Payment Management
- Real-time wallet balance display
- **Multiple payment methods** (Credit Card, PayPal, Bank Transfer, Crypto, **Cashfree**)
- Easy fund addition with intuitive forms
- **Cashfree payment integration** - Secure payment gateway (see [CASHFREE-INTEGRATION.md](CASHFREE-INTEGRATION.md))
- Comprehensive transaction history
- Payment success/failure pages

### 📊 Transactions Page
- Complete transaction history with filtering
- Search functionality by description or reference
- Filter by type (credit/debit) and status (completed/pending/failed)
- Export transactions to CSV
- Pagination for large datasets
- Mobile-responsive table design

### 👤 User Profile Management
- Editable user information (name, email, phone)
- Avatar upload functionality
- Security settings:
  - Password change
  - Two-Factor Authentication (2FA) toggle
- Subscription plan details and usage tracking
- Visual progress bars for usage limits

### 💬 AI Chat Widget (Vapi Integration)
- **Live Vapi AI voice/chat widget** - Ready to use!
- Floating widget accessible from any page
- Text chat and voice call support
- Fully customizable appearance
- Real-time AI conversations
- Mobile-optimized experience
- Consent management built-in
- See [VAPI-INTEGRATION.md](VAPI-INTEGRATION.md) for details

### 🎨 UI/UX Features
- Modern gradient design with pink/purple theme
- Fully responsive (desktop, tablet, mobile)
- Accessibility compliant (WCAG guidelines)
- Smooth animations and transitions
- Intuitive navigation
- Dark-themed sidebar with active state indicators

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm (or yarn/pnpm)
- A modern web browser

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd dashbord-vapicalls
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Copy the example environment file:
   ```bash
   copy .env.example .env.local
   ```
   
   Edit `.env.local` and add your API credentials:
   ```env
   VITE_API_BASE_URL=https://your-api-url.com
   VITE_API_KEY=your-api-key
   
   # Vapi AI Configuration
   VITE_VAPI_PUBLIC_KEY=64d38a10-00d5-473a-91df-541081444232
   VITE_VAPI_ASSISTANT_ID=72d34ecb-95b3-41a1-be69-be4b8d17592e
   
   # Cashfree Configuration
   VITE_CASHFREE_FORM_URL=https://payments.cashfree.com/forms/xyz12b12
   VITE_CASHFREE_ENVIRONMENT=production
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🔌 API Integration Guide

### Quick Start

All API configurations are centralized in `src/config/api.ts`. This makes it easy to connect to your backend services.

### Step 1: Configure Base URL

Edit `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api-url.com', // Change this
  API_KEY: import.meta.env.VITE_API_KEY,
};
```

### Step 2: Update Endpoints

The `ENDPOINTS` object contains all API routes:

```typescript
export const ENDPOINTS = {
  WALLET: {
    GET_BALANCE: '/wallet/balance',
    ADD_FUNDS: '/wallet/add-funds',
    GET_TRANSACTIONS: '/wallet/transactions',
  },
  // ... more endpoints
};
```

Modify these to match your backend API structure.

### Step 3: Implement API Calls

Example: Adding funds in `Dashboard.tsx`:

```typescript
import api, { ENDPOINTS } from '../../config/api';

const handleAddFunds = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const response = await api.post(ENDPOINTS.WALLET.ADD_FUNDS, {
      amount: parseFloat(amount),
      paymentMethod: selectedPayment,
    });
    
    // Handle success
    console.log('Funds added:', response);
  } catch (error) {
    // Handle error
    console.error('Failed to add funds:', error);
  }
};
```

### Available API Methods

```typescript
import api from './config/api';

// GET request
const data = await api.get('/endpoint');

// POST request
const result = await api.post('/endpoint', { data });

// PUT request
const updated = await api.put('/endpoint', { data });

// DELETE request
await api.delete('/endpoint');
```

## 🔗 Webhook Integration

Webhooks are configured in `src/config/api.ts`:

```typescript
export const WEBHOOKS = {
  PAYMENT_SUCCESS: '/webhooks/payment/success',
  PAYMENT_FAILED: '/webhooks/payment/failed',
  SUBSCRIPTION_UPDATED: '/webhooks/subscription/updated',
};
```

### Setting Up Webhooks

1. Configure webhook URLs in your payment provider (Stripe, PayPal, etc.)
2. Point them to your backend endpoints
3. Update the webhook paths in the config file
4. Handle webhook events in your backend and update the frontend state

## 📁 Project Structure

```
dashbord-vapicalls/
├── src/
│   ├── components/
│   │   ├── Layout/          # Main layout with sidebar
│   │   └── ChatWidget/      # AI chat widget component
│   ├── pages/
│   │   ├── Dashboard/       # Wallet & dashboard
│   │   ├── Transactions/    # Transaction history
│   │   └── Profile/         # User profile & settings
│   ├── config/
│   │   └── api.ts          # API configuration (⭐ START HERE)
│   ├── types/
│   │   └── index.ts        # TypeScript type definitions
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── .env.example            # Environment variables template
├── package.json
└── vite.config.ts
```

## 🎯 Key Integration Points

### 1. Wallet Operations
**File:** `src/pages/Dashboard/Dashboard.tsx`

```typescript
// Get wallet balance
const balance = await api.get(ENDPOINTS.WALLET.GET_BALANCE);

// Add funds
await api.post(ENDPOINTS.WALLET.ADD_FUNDS, {
  amount: 100,
  paymentMethod: 'card',
});
```

### 2. Transaction Management
**File:** `src/pages/Transactions/Transactions.tsx`

```typescript
// Fetch transactions
const transactions = await api.get(ENDPOINTS.WALLET.GET_TRANSACTIONS);

// Download transactions
const csv = await api.get(ENDPOINTS.WALLET.DOWNLOAD_TRANSACTIONS);
```

### 3. User Profile
**File:** `src/pages/Profile/Profile.tsx`

```typescript
// Update profile
await api.put(ENDPOINTS.USER.UPDATE_PROFILE, userData);

// Change password
await api.post(ENDPOINTS.USER.CHANGE_PASSWORD, { oldPassword, newPassword });

// Toggle 2FA
await api.post(ENDPOINTS.USER.ENABLE_2FA);
```

### 4. AI Chat
**File:** `src/components/ChatWidget/ChatWidget.tsx`

```typescript
// Send message to AI
const response = await api.post(ENDPOINTS.AI_AGENT.SEND_MESSAGE, {
  message: userMessage,
});
```

## 🔒 Authentication

The API helper automatically includes authentication tokens:

```typescript
// Token is automatically added from localStorage
const token = localStorage.getItem('authToken');

// Set token after login
localStorage.setItem('authToken', 'your-jwt-token');

// Remove token on logout
localStorage.removeItem('authToken');
```

## 🎨 Customization

### Changing Colors

Edit `src/index.css`:

```css
:root {
  --primary: #FF69B4;        /* Main pink color */
  --secondary: #9D4EDD;      /* Purple accent */
  --success: #10B981;        /* Success green */
  --error: #EF4444;          /* Error red */
}
```

### Modifying Layout

The layout is in `src/components/Layout/Layout.tsx`. You can:
- Add/remove navigation items
- Change sidebar width
- Modify header content

## 📱 Mobile Responsiveness

All components are fully responsive:
- **Desktop:** Full sidebar with all features
- **Tablet:** Collapsible sidebar
- **Mobile:** Hamburger menu, optimized layouts

## 🚢 Building for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

The built files will be in the `dist/` directory.

## 🔧 Troubleshooting

### Payment Integration Issues

**Cashfree Not Working:**
1. Verify `src/config/cashfree.ts` has your correct form URL
2. Update `.env.local` with Cashfree credentials
3. Check Cashfree dashboard for redirect URLs configuration
4. See [CASHFREE-INTEGRATION.md](CASHFREE-INTEGRATION.md) for detailed setup

### API Calls Not Working
1. Check `.env.local` has correct `VITE_API_BASE_URL`
2. Ensure backend CORS is configured to allow requests
3. Check browser console for error messages
4. Verify endpoints in `src/config/api.ts` match your backend

### TypeScript Errors
1. Run `npm install` to ensure all dependencies are installed
2. Check that types in `src/types/index.ts` match your API responses

### Build Errors
1. Clear node_modules: `rm -rf node_modules && npm install`
2. Clear Vite cache: `rm -rf node_modules/.vite`

## 📚 Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **CSS Modules** - Scoped styling
- **date-fns** - Date formatting
- **Vapi AI** - Voice/chat AI integration
- **Cashfree** - Payment gateway integration

## 🤝 Support

For questions or issues:
1. Check the API configuration in `src/config/api.ts`
2. Review the integration examples in this README
3. Check browser console for error messages
4. Ensure environment variables are set correctly

## 📄 License

This project is provided as-is for your AI girlfriend voice agent platform.

---

**Happy coding! 💕** Make this dashboard your own by connecting it to your backend APIs and customizing the design to match your brand.
