/**
 * Vapi AI Widget Configuration
 * 
 * Customize your AI voice agent chat widget here.
 * Update these values to match your Vapi account settings.
 * 
 * Get your keys from: https://vapi.ai/dashboard
 */

export const VAPI_CONFIG = {
  // ==================== REQUIRED SETTINGS ====================
  
  /**
   * Your Vapi Public Key
   * Get this from: Vapi Dashboard → Settings → API Keys
   */
  publicKey: '64d38a10-00d5-473a-91df-541081444232',
  
  /**
   * Your Vapi Assistant ID
   * Get this from: Vapi Dashboard → Assistants → Select Assistant → Copy ID
   */
  assistantId: '72d34ecb-95b3-41a1-be69-be4b8d17592e',
  
  // ==================== WIDGET APPEARANCE ====================
  
  /**
   * Widget mode: 'chat' or 'voice'
   * - 'chat': Text-based chat interface
   * - 'voice': Voice call interface
   */
  mode: 'chat' as const,
  
  /**
   * Widget theme: 'light' or 'dark'
   */
  theme: 'dark' as const,
  
  /**
   * Background color (hex)
   */
  baseBgColor: '#000000',
  
  /**
   * Accent color for highlights (hex)
   */
  accentColor: '#14B8A6',
  
  /**
   * Call-to-action button color (hex)
   */
  ctaButtonColor: '#000000',
  
  /**
   * CTA button text color (hex)
   */
  ctaButtonTextColor: '#ffffff',
  
  /**
   * Border radius: 'small', 'medium', 'large'
   */
  borderRadius: 'large' as const,
  
  /**
   * Widget size: 'small', 'medium', 'large', 'full'
   */
  size: 'full' as const,
  
  /**
   * Widget position: 'bottom-right', 'bottom-left', 'top-right', 'top-left'
   */
  position: 'bottom-right' as const,
  
  // ==================== WIDGET TEXT ====================
  
  /**
   * Widget title shown in header
   */
  title: 'TALK WITH AI',
  
  /**
   * Text for start call/chat button
   */
  startButtonText: 'Start',
  
  /**
   * Text for end call/chat button
   */
  endButtonText: 'End Call',
  
  /**
   * First message from AI when chat opens
   */
  chatFirstMessage: 'Hey, How can I help you today?',
  
  /**
   * Placeholder text in chat input
   */
  chatPlaceholder: 'Type your message...',
  
  // ==================== VOICE SETTINGS ====================
  
  /**
   * Show transcript in voice mode
   */
  voiceShowTranscript: 'true',
  
  // ==================== CONSENT SETTINGS ====================
  
  /**
   * Require user consent before starting
   */
  consentRequired: 'true',
  
  /**
   * Title for consent dialog
   */
  consentTitle: 'Terms and conditions',
  
  /**
   * Consent message text
   */
  consentContent:
    'By clicking "Agree," and each time I interact with this AI agent, I consent to the recording, storage, and sharing of my communications with third-party service providers, and as otherwise described in our Terms of Service.',
  
  /**
   * Local storage key for remembering consent
   */
  consentStorageKey: 'vapi_widget_consent',
};

// ==================== CUSTOMIZATION GUIDE ====================

/*
HOW TO CUSTOMIZE:

1. UPDATE YOUR CREDENTIALS:
   - publicKey: From Vapi Dashboard → Settings → API Keys
   - assistantId: From Vapi Dashboard → Assistants

2. CHANGE COLORS TO MATCH YOUR BRAND:
   - baseBgColor: Main background color
   - accentColor: Highlights and active states
   - ctaButtonColor: Button background
   - ctaButtonTextColor: Button text

3. CUSTOMIZE TEXT:
   - title: What users see in the header
   - chatFirstMessage: AI's greeting
   - chatPlaceholder: Input field placeholder

4. ADJUST POSITION AND SIZE:
   - position: Where widget appears on screen
   - size: How large the widget is
   - borderRadius: Roundness of corners

5. CONSENT SETTINGS:
   - consentRequired: true/false for showing consent dialog
   - consentContent: Your privacy/terms message

TESTING:
After changes, refresh your browser to see updates.

TROUBLESHOOTING:
- Widget not showing? Check publicKey and assistantId
- Colors not working? Use hex format (#000000)
- Position wrong? Check position value matches allowed options

ADVANCED:
For more customization options, see Vapi documentation:
https://docs.vapi.ai/
*/

export default VAPI_CONFIG;