import { useState, useEffect, useCallback } from 'react';
import { SecurityEvent } from '../types';

interface SecurityState {
  isRecording: boolean;
  devToolsOpen: boolean;
  tabVisible: boolean;
  events: SecurityEvent[];
}

export const useSecurityMonitor = (onSecurityViolation: (event: SecurityEvent) => void) => {
  const [securityState, setSecurityState] = useState<SecurityState>({
    isRecording: false,
    devToolsOpen: false,
    tabVisible: true,
    events: []
  });

  const addSecurityEvent = useCallback((type: SecurityEvent['type'], details: string) => {
    const event: SecurityEvent = {
      type,
      timestamp: Date.now(),
      details
    };
    
    setSecurityState(prev => ({
      ...prev,
      events: [...prev.events, event]
    }));
    
    onSecurityViolation(event);
  }, [onSecurityViolation]);

  useEffect(() => {
    let devToolsTimer: NodeJS.Timeout;
    
    // Screen recording detection
    const detectScreenRecording = () => {
      if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
        // Check for screen recording indicators
        const isRecording = document.querySelector('[data-recording="true"]') !== null;
        if (isRecording !== securityState.isRecording) {
          setSecurityState(prev => ({ ...prev, isRecording }));
          if (isRecording) {
            addSecurityEvent('screen_recording', 'Screen recording detected');
          }
        }
      }
    };

    // Developer tools detection
    const detectDevTools = () => {
      const threshold = 160;
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;
      const devToolsOpen = widthThreshold || heightThreshold;
      
      if (devToolsOpen !== securityState.devToolsOpen) {
        setSecurityState(prev => ({ ...prev, devToolsOpen }));
        if (devToolsOpen) {
          addSecurityEvent('dev_tools', 'Developer tools opened');
        }
      }
    };

    // Tab visibility detection
    const handleVisibilityChange = () => {
      const isVisible = !document.hidden;
      setSecurityState(prev => ({ ...prev, tabVisible: isVisible }));
      if (!isVisible) {
        addSecurityEvent('tab_switch', 'User switched away from tab');
      }
    };

    // Prevent right-click
    const handleRightClick = (e: MouseEvent) => {
      e.preventDefault();
      addSecurityEvent('right_click', 'Right-click attempt blocked');
    };

    // Prevent copy/cut/paste
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && (e.key === 'c' || e.key === 'x' || e.key === 'v' || e.key === 'a' || e.key === 's')) {
        e.preventDefault();
        addSecurityEvent('copy_attempt', `Keyboard shortcut blocked: Ctrl+${e.key}`);
      }
      
      // Prevent F12, Ctrl+Shift+I, etc.
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
        addSecurityEvent('dev_tools', 'Developer tools shortcut blocked');
      }
    };

    // Set up monitoring
    const screenRecordingInterval = setInterval(detectScreenRecording, 1000);
    devToolsTimer = setInterval(detectDevTools, 500);
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('contextmenu', handleRightClick);
    document.addEventListener('keydown', handleKeyDown);

    // Disable text selection
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';

    return () => {
      clearInterval(screenRecordingInterval);
      clearInterval(devToolsTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('contextmenu', handleRightClick);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.userSelect = '';
      document.body.style.webkitUserSelect = '';
    };
  }, [addSecurityEvent, securityState.isRecording, securityState.devToolsOpen]);

  return securityState;
};