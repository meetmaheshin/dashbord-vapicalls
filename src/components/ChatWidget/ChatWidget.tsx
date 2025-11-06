import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import VAPI_CONFIG from '../../config/vapi';
import styles from './ChatWidget.module.css';

/**
 * Vapi AI Chat Widget Component with Fallback
 * 
 * This component integrates the Vapi AI voice/chat widget with a fallback
 * chat button that shows if Vapi doesn't load.
 */
const ChatWidget = () => {
  const [vapiLoaded, setVapiLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let checkInterval: ReturnType<typeof setInterval>;
    let timeoutId: ReturnType<typeof setTimeout>;

    const initVapiWidget = () => {
      const existingWidget = document.querySelector('vapi-widget');
      if (existingWidget) {
        setVapiLoaded(true);
        return;
      }

      // Create vapi-widget element
      const widget = document.createElement('vapi-widget');
      widget.id = 'vapi-widget-container';
      
      // Set configuration attributes
      Object.entries(VAPI_CONFIG).forEach(([key, value]) => {
        const attrName = key.replace(/([A-Z])/g, '-$1').toLowerCase();
        widget.setAttribute(attrName, value.toString());
      });

      // Append to body
      document.body.appendChild(widget);
      setVapiLoaded(true);
      console.log('✅ Vapi AI Widget initialized');
    };

    // Check if Vapi script is loaded
    checkInterval = setInterval(() => {
      if (typeof (window as any).VapiWidget !== 'undefined' || 
          document.querySelector('vapi-widget') ||
          typeof (window as any).Vapi !== 'undefined') {
        clearInterval(checkInterval);
        initVapiWidget();
      }
    }, 200);

    // Show fallback after 5 seconds if Vapi doesn't load
    timeoutId = setTimeout(() => {
      if (!vapiLoaded) {
        clearInterval(checkInterval);
        setShowFallback(true);
        console.log('🔄 Showing fallback chat widget - Vapi not loaded');
      }
    }, 5000);

    return () => {
      clearInterval(checkInterval);
      clearTimeout(timeoutId);
    };
  }, [vapiLoaded]);

  // Fallback chat widget if Vapi doesn't load
  if (showFallback && !vapiLoaded) {
    return (
      <div className={styles.chatWidget}>
        <button
          className={styles.chatButton}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open AI Chat"
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>
        
        {isOpen && (
          <div className={styles.chatContainer}>
            <div className={styles.chatHeader}>
              <div className={styles.chatHeaderInfo}>
                <div className={styles.chatAvatar}>
                  <MessageCircle size={20} />
                </div>
                <div className={styles.chatHeaderText}>
                  <h3>AI Girlfriend</h3>
                  <p>Your AI companion</p>
                </div>
              </div>
              <button
                className={styles.closeButton}
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>
            
            <div className={styles.chatMessages}>
              <div className={styles.message}>
                <div className={`${styles.messageAvatar} ${styles.ai}`}>
                  <MessageCircle size={16} />
                </div>
                <div className={styles.messageContent}>
                  <div className={styles.messageText}>
                    Hi! 👋 I'm your AI girlfriend. The advanced voice chat is loading...
                  </div>
                  <div className={styles.messageTime}>
                    Just now
                  </div>
                </div>
              </div>
              
              <div className={styles.message}>
                <div className={`${styles.messageAvatar} ${styles.ai}`}>
                  <MessageCircle size={16} />
                </div>
                <div className={styles.messageContent}>
                  <div className={styles.messageText}>
                    💕 Chat and voice features are being set up. You can still explore the dashboard!
                  </div>
                  <div className={styles.messageTime}>
                    Just now
                  </div>
                </div>
              </div>
            </div>
            
            <div className={styles.chatInput}>
              <div className={styles.inputContainer}>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Type your message..."
                  disabled
                />
                <button className={styles.sendButton} disabled>
                  <MessageCircle size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // If Vapi is loaded, it will render itself
  return null;
};

export default ChatWidget;
