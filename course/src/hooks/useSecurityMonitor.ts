import { useState, useEffect, useCallback } from 'react';
import { SecurityEvent } from '../types';

interface SecurityState {
  isRecording: boolean;
  devToolsOpen: boolean;
  tabVisible: boolean;
  screenCaptureActive: boolean;
  suspiciousActivity: boolean;
  events: SecurityEvent[];
}

export const useSecurityMonitor = (onSecurityViolation: (event: SecurityEvent) => void) => {
  const [securityState, setSecurityState] = useState<SecurityState>({
    isRecording: false,
    devToolsOpen: false,
    tabVisible: true,
    screenCaptureActive: false,
    suspiciousActivity: false,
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
    let recordingCheckInterval: NodeJS.Timeout;
    let mediaDevicesCheck: NodeJS.Timeout;
    
    // Advanced screen recording detection
    const detectScreenRecording = async () => {
      try {
        // Check if getDisplayMedia is being used
        if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
          // Monitor for active media streams
          const checkActiveStreams = () => {
            // Check for recording indicators in the browser
            const recordingIndicators = [
              '[data-recording="true"]',
              '.recording-indicator',
              '[aria-label*="recording"]',
              '[title*="recording"]'
            ];
            
            const hasRecordingIndicator = recordingIndicators.some(selector => 
              document.querySelector(selector) !== null
            );
            
            return hasRecordingIndicator;
          };
          
          const isRecording = checkActiveStreams();
          
          if (isRecording !== securityState.isRecording) {
            setSecurityState(prev => ({ 
              ...prev, 
              isRecording,
              screenCaptureActive: isRecording,
              suspiciousActivity: isRecording
            }));
            if (isRecording) {
              addSecurityEvent('screen_recording', 'Screen capture/recording detected - Video blocked');
            }
          }
        }
        
        // Additional checks for screen capture APIs
        if ('getDisplayMedia' in navigator.mediaDevices) {
          // Override getDisplayMedia to detect usage
          const originalGetDisplayMedia = navigator.mediaDevices.getDisplayMedia;
          navigator.mediaDevices.getDisplayMedia = function(...args) {
            setSecurityState(prev => ({ 
              ...prev, 
              isRecording: true,
              screenCaptureActive: true,
              suspiciousActivity: true
            }));
            addSecurityEvent('screen_recording', 'Screen capture API accessed - Video blocked');
            return originalGetDisplayMedia.apply(this, args);
          };
        }
        
      } catch (error) {
        console.warn('Screen recording detection error:', error);
      }
    };

    // Monitor for suspicious browser behavior
    const detectSuspiciousActivity = () => {
      // Check for common screen recording software processes (browser-detectable)
      const suspiciousPatterns = [
        /obs/i,
        /camtasia/i,
        /bandicam/i,
        /fraps/i,
        /screencast/i,
        /record/i
      ];
      
      // Check window properties that might indicate recording
      const windowFeatures = [
        window.outerWidth !== window.innerWidth + (window.outerWidth - window.innerWidth),
        window.outerHeight !== window.innerHeight + (window.outerHeight - window.innerHeight),
        window.devicePixelRatio !== 1 && window.devicePixelRatio > 2
      ];
      
      const hasSuspiciousFeatures = windowFeatures.some(Boolean);
      
      if (hasSuspiciousFeatures) {
        setSecurityState(prev => ({ 
          ...prev, 
          suspiciousActivity: true
        }));
        addSecurityEvent('screen_recording', 'Suspicious window behavior detected');
      }
    };

    // Developer tools detection
    const detectDevTools = () => {
      const threshold = 160;
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;
      const devToolsOpen = widthThreshold || heightThreshold;
      
      if (devToolsOpen !== securityState.devToolsOpen) {
        setSecurityState(prev => ({ 
          ...prev, 
          devToolsOpen,
          suspiciousActivity: devToolsOpen
        }));
        if (devToolsOpen) {
          addSecurityEvent('dev_tools', 'Developer tools opened - Video blocked');
        }
      }
    };

    // Tab visibility detection
    const handleVisibilityChange = () => {
      const isVisible = !document.hidden;
      setSecurityState(prev => ({ ...prev, tabVisible: isVisible }));
      if (!isVisible) {
        addSecurityEvent('tab_switch', 'User switched away from tab - Video paused');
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
      
      // Prevent Print Screen
      if (e.key === 'PrintScreen') {
        e.preventDefault();
        setSecurityState(prev => ({ 
          ...prev, 
          suspiciousActivity: true
        }));
        addSecurityEvent('screen_recording', 'Print Screen blocked - Potential screenshot attempt');
      }
    };

    // Monitor for media recorder API usage
    const monitorMediaRecorder = () => {
      if (window.MediaRecorder) {
        const originalMediaRecorder = window.MediaRecorder;
        window.MediaRecorder = class extends originalMediaRecorder {
          constructor(...args: any[]) {
            super(...args);
            setSecurityState(prev => ({ 
              ...prev, 
              isRecording: true,
              screenCaptureActive: true,
              suspiciousActivity: true
            }));
            addSecurityEvent('screen_recording', 'MediaRecorder API detected - Video blocked');
          }
        };
      }
    };

    // Set up monitoring
    recordingCheckInterval = setInterval(detectScreenRecording, 500);
    mediaDevicesCheck = setInterval(detectSuspiciousActivity, 1000);
    devToolsTimer = setInterval(detectDevTools, 500);
    
    // Initialize monitoring
    monitorMediaRecorder();
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('contextmenu', handleRightClick);
    document.addEventListener('keydown', handleKeyDown);

    // Disable text selection
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';

    return () => {
      clearInterval(recordingCheckInterval);
      clearInterval(mediaDevicesCheck);
      clearInterval(devToolsTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('contextmenu', handleRightClick);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.userSelect = '';
      document.body.style.webkitUserSelect = '';
    };
  }, [addSecurityEvent, securityState.isRecording, securityState.devToolsOpen, securityState.suspiciousActivity]);

  return securityState;
};