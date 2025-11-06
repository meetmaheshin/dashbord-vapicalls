# 🧪 Vapi Widget Test Instructions

## Quick Test (1 minute)

1. **Make sure the dev server is running:**
   ```bash
   npm run dev
   ```

2. **Open your browser to:** http://localhost:3000

3. **Look for the widget:**
   - You should see a floating button in the **bottom-right corner**
   - It should have your configured colors (black background, teal accent by default)

4. **Click the widget button:**
   - A chat interface should open
   - You should see the greeting: "Hey, How can I help you today?"
   
5. **If consent is enabled:**
   - You'll see a consent dialog first
   - Click "Agree" to proceed

6. **Test the chat:**
   - Type a message
   - Press Enter or click Send
   - Your Vapi AI should respond!

## ✅ Success Indicators

**Widget Loaded Successfully:**
- [ ] Floating button visible in bottom-right
- [ ] Button shows when you hover
- [ ] Opens chat interface when clicked
- [ ] No console errors

**Widget Working:**
- [ ] Can type messages
- [ ] AI responds to your messages
- [ ] Voice option available (if configured)
- [ ] Consent dialog appears (if enabled)

**Console Check:**
Open Developer Tools (F12) → Console tab
- Should see: `✅ Vapi AI Widget initialized`
- No red error messages

## 🐛 Troubleshooting

### Widget Not Showing

**Check 1: Script Loaded?**
```
View → Developer Tools → Network tab
Look for: widget.umd.js (should be status 200)
```

**Check 2: Console Errors?**
```
View → Developer Tools → Console tab
Look for any red error messages
```

**Check 3: Config Correct?**
```
Open src/config/vapi.ts
Verify publicKey and assistantId are set
```

### Widget Shows but No Response

**Check 1: Vapi Dashboard**
- Login to https://vapi.ai/dashboard
- Check if your assistant is active
- Verify you have credits/quota

**Check 2: Assistant ID**
- Make sure assistantId matches your Vapi assistant
- Copy exact ID from Vapi dashboard

**Check 3: Network Connection**
- Widget requires internet to communicate with Vapi
- Check browser Network tab for failed requests

### Colors Not Right

**Check:**
```typescript
// In src/config/vapi.ts
baseBgColor: '#000000',    // Should be hex format
accentColor: '#14B8A6',    // Should be hex format
```

**Then:**
- Clear browser cache (Ctrl + Shift + Delete)
- Hard refresh (Ctrl + Shift + R)

## 🎨 Visual Test Cases

### Test 1: Basic Appearance
- [ ] Widget button is circular
- [ ] Colors match your config
- [ ] Position is bottom-right
- [ ] Size is appropriate

### Test 2: Opening/Closing
- [ ] Click button → Chat opens
- [ ] Click close → Chat closes
- [ ] Stays in position on page scroll
- [ ] Doesn't overlap important content

### Test 3: Chat Functionality
- [ ] Can type in input field
- [ ] Can send messages
- [ ] AI responds within reasonable time
- [ ] Messages appear in correct format
- [ ] Timestamps show

### Test 4: Mobile View
- [ ] Resize browser to mobile width
- [ ] Widget should adapt
- [ ] Chat should be fullscreen on mobile
- [ ] Touch interactions work

### Test 5: Multi-Page Test
- [ ] Widget appears on Dashboard page
- [ ] Widget appears on Transactions page
- [ ] Widget appears on Profile page
- [ ] State persists across page changes

## 📊 Browser Console Commands

**Check if Vapi widget exists:**
```javascript
document.querySelector('vapi-widget')
```
Should return: `<vapi-widget ...>` element

**Check widget attributes:**
```javascript
const widget = document.querySelector('vapi-widget');
console.log(widget.getAttribute('public-key'));
console.log(widget.getAttribute('assistant-id'));
```

**Manual widget reload:**
```javascript
// Remove old widget
document.querySelector('vapi-widget')?.remove();
// Refresh page
location.reload();
```

## 🎯 Expected Behavior

### On Page Load:
1. Page loads
2. After 1-2 seconds: Widget script loads
3. Widget button appears in bottom-right
4. Console logs: "✅ Vapi AI Widget initialized"

### On Widget Click:
1. Chat interface slides in
2. Consent dialog appears (if enabled)
3. After consent: Greeting message shows
4. Input field is ready for typing

### On Message Send:
1. User types message
2. Message appears in chat
3. Loading/typing indicator (optional)
4. AI response appears
5. Response is spoken (if voice enabled)

## 📸 Screenshot Checklist

Take screenshots of:
- [ ] Widget button (closed state)
- [ ] Widget opened (chat interface)
- [ ] Consent dialog (if applicable)
- [ ] Chat with messages
- [ ] Mobile view

Save to `screenshots/` folder for reference.

## 🚀 Production Test

Before deploying:

1. **Build production version:**
   ```bash
   npm run build
   npm run preview
   ```

2. **Test in preview:**
   - Open http://localhost:4173
   - Verify widget works in production build
   - Check for console errors

3. **Test on different browsers:**
   - [ ] Chrome/Edge
   - [ ] Firefox
   - [ ] Safari
   - [ ] Mobile browsers

## 📞 Still Having Issues?

1. **Check Vapi Status:**
   - Visit https://status.vapi.ai
   - Ensure no ongoing outages

2. **Review Vapi Logs:**
   - Login to Vapi Dashboard
   - Check Logs section
   - Look for your conversation attempts

3. **Contact Support:**
   - Vapi Support: https://vapi.ai/support
   - Include: Console errors, Network logs, Assistant ID

## ✨ Success!

If all tests pass:
- ✅ Widget is properly integrated
- ✅ AI is responding correctly
- ✅ Ready for production deployment

Next step: Customize colors and messages in `src/config/vapi.ts`!

---

**Happy testing! 🎉**
