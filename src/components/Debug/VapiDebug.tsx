import { useEffect, useState } from 'react';

/**
 * Debug component to check Vapi widget status
 */
const VapiDebug = () => {
  const [status, setStatus] = useState('Checking...');
  const [vapiExists, setVapiExists] = useState(false);
  const [widgetExists, setWidgetExists] = useState(false);

  useEffect(() => {
    const checkVapi = () => {
      const hasVapi = typeof (window as any).Vapi !== 'undefined' || 
                     typeof (window as any).VapiWidget !== 'undefined';
      const hasWidget = document.querySelector('vapi-widget') !== null;
      
      setVapiExists(hasVapi);
      setWidgetExists(hasWidget);
      
      if (hasVapi && hasWidget) {
        setStatus('✅ Vapi loaded and widget created');
      } else if (hasVapi && !hasWidget) {
        setStatus('⚠️ Vapi loaded but no widget');
      } else if (!hasVapi && hasWidget) {
        setStatus('⚠️ Widget exists but Vapi not loaded');
      } else {
        setStatus('❌ Vapi not loaded');
      }
    };

    // Check immediately
    checkVapi();
    
    // Check every 2 seconds
    const interval = setInterval(checkVapi, 2000);
    
    return () => clearInterval(interval);
  }, []);

  // Only show debug in development
  if (import.meta.env.MODE !== 'development') {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      left: '10px',
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '5px',
      fontSize: '12px',
      zIndex: 9999,
      fontFamily: 'monospace'
    }}>
      <div>Vapi Status: {status}</div>
      <div>Script loaded: {vapiExists ? '✅' : '❌'}</div>
      <div>Widget element: {widgetExists ? '✅' : '❌'}</div>
      <div>Widgets found: {document.querySelectorAll('vapi-widget').length}</div>
    </div>
  );
};

export default VapiDebug;