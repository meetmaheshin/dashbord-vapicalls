# 🎙️ Vapi AI Integration Guide

## ✅ What's Been Integrated

Your dashboard now includes the **Vapi AI voice/chat widget**! This allows users to interact with your AI girlfriend voice agent directly from any page.

## 🔧 Configuration

All Vapi settings are in **`src/config/vapi.ts`**

### Your Current Settings

```typescript
publicKey: '64d38a10-00d5-473a-91df-541081444232'
assistantId: '72d34ecb-95b3-41a1-be69-be4b8d17592e'
mode: 'chat'
position: 'bottom-right'
```

## 🎨 Customizing the Widget

### 1. Update Your Credentials

Edit `src/config/vapi.ts`:

```typescript
export const VAPI_CONFIG = {
  publicKey: 'YOUR_VAPI_PUBLIC_KEY',      // ⬅️ From Vapi Dashboard
  assistantId: 'YOUR_VAPI_ASSISTANT_ID',  // ⬅️ From Vapi Dashboard
  // ... rest of config
};
```

**Get your keys from:**
- Vapi Dashboard → Settings → API Keys
- Vapi Dashboard → Assistants → [Your Assistant] → Copy ID

### 2. Change Colors to Match Your Brand

```typescript
baseBgColor: '#000000',      // Widget background
accentColor: '#14B8A6',      // Highlights (currently teal)
ctaButtonColor: '#000000',   // Button background
ctaButtonTextColor: '#ffffff' // Button text
```

**Want to match your dashboard theme?**
```typescript
baseBgColor: '#1F2937',      // Dark gray
accentColor: '#FF69B4',      // Your pink theme
ctaButtonColor: '#FF69B4',   // Pink button
```

### 3. Customize Messages

```typescript
title: 'TALK WITH AI',                        // Header title
chatFirstMessage: 'Hey, How can I help you?', // AI greeting
chatPlaceholder: 'Type your message...',      // Input placeholder
```

### 4. Change Position and Size

```typescript
position: 'bottom-right',  // Options: bottom-right, bottom-left, top-right, top-left
size: 'full',              // Options: small, medium, large, full
borderRadius: 'large',     // Options: small, medium, large
```

## 🚀 How It Works

1. **Widget loads automatically** when your app starts
2. **Appears on all pages** (Dashboard, Transactions, Profile)
3. **Users can click to start chatting** with your AI
4. **Voice & text support** depending on your Vapi assistant setup

## 📍 Widget Location

The widget is integrated in:
- **Component:** `src/components/ChatWidget/ChatWidget.tsx`
- **Config:** `src/config/vapi.ts`
- **Loaded in:** `src/App.tsx` (renders on all pages)

## 🧪 Testing

### 1. Test in Development

```bash
npm run dev
```

Then:
- Look for the widget in the bottom-right corner
- Click it to open chat
- Send a test message
- Verify your AI responds

### 2. Check Browser Console

You should see:
```
✅ Vapi AI Widget initialized
```

If you see warnings:
```
⚠️ Vapi widget script may not have loaded
```
- Check your internet connection
- Verify the script URL in `index.html`
- Check browser console for errors

## 🔄 Switching Between Chat and Voice Mode

### Chat Mode (Current)
```typescript
mode: 'chat'
```
- Text-based conversation
- Great for accessibility
- Lower bandwidth usage

### Voice Mode
```typescript
mode: 'voice'
```
- Voice call with AI
- More immersive experience
- Requires microphone permission

## 🎯 Advanced Customization

### Voice Settings

```typescript
voiceShowTranscript: 'true'  // Show text transcript during voice calls
```

### Consent Settings

```typescript
consentRequired: 'true',
consentTitle: 'Terms and conditions',
consentContent: 'Your consent message here...',
consentStorageKey: 'vapi_widget_consent'
```

### Disable Consent Dialog

```typescript
consentRequired: 'false'
```

## 🐛 Troubleshooting

### Widget Not Showing

**Check:**
1. Browser console for errors
2. `publicKey` and `assistantId` are correct
3. Internet connection (widget loads from CDN)
4. Script is in `index.html`

### Widget Shows but No Response

**Check:**
1. Your Vapi assistant is active
2. Assistant ID is correct
3. Vapi account has available credits
4. Check Vapi dashboard for logs

### Colors Not Applying

**Ensure:**
- Use hex format: `#FF69B4` (not `pink`)
- No typos in config
- Clear browser cache and refresh

## 📊 Monitoring Usage

### Track Conversations

1. Go to [Vapi Dashboard](https://vapi.ai/dashboard)
2. Click "Logs" or "Analytics"
3. View conversation history
4. Monitor API usage

### Monitor Costs

- Check Vapi dashboard for usage metrics
- Set up billing alerts
- Track conversation minutes

## 🔐 Security Best Practices

1. **Public Key Only**: Never expose your private API key in frontend
2. **Assistant ID is Safe**: Okay to include in frontend code
3. **Backend for Sensitive Operations**: Use your backend API for billing, etc.

## 🎨 Matching Dashboard Theme

Want the Vapi widget to match your pink/purple dashboard theme?

```typescript
// In src/config/vapi.ts
export const VAPI_CONFIG = {
  theme: 'dark',
  baseBgColor: '#1F2937',      // Match dashboard dark gray
  accentColor: '#FF69B4',      // Your pink primary color
  ctaButtonColor: '#FF69B4',   // Pink button
  ctaButtonTextColor: '#FFFFFF',
  // ... rest stays the same
};
```

## 📱 Mobile Experience

The Vapi widget is **fully responsive**:
- On desktop: Appears as floating widget
- On mobile: Expands to fullscreen when opened
- Touch-friendly controls
- Works on all devices

## 🔄 Alternative: Custom Integration

If you need more control, you can use the Vapi SDK directly:

```bash
npm install @vapi-ai/web
```

Then create custom chat interface with full control. See Vapi docs for details.

## 📚 Resources

- **Vapi Documentation**: https://docs.vapi.ai/
- **Widget Customization**: https://docs.vapi.ai/widget
- **API Reference**: https://docs.vapi.ai/api-reference
- **Vapi Dashboard**: https://vapi.ai/dashboard

## ✨ Next Steps

1. ✅ Test the widget in your browser
2. ✅ Customize colors to match your brand
3. ✅ Update messages and text
4. ✅ Test with real conversations
5. ✅ Monitor usage in Vapi dashboard
6. ✅ Deploy to production!

---

**Your AI girlfriend voice agent is now live on your dashboard! 💕**

Users can chat with your AI from any page - it's that simple!
