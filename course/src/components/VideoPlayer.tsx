import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, AlertTriangle } from 'lucide-react';
import { VideoSession } from '../types';
import { useSecurityMonitor } from '../hooks/useSecurityMonitor';

interface VideoPlayerProps {
  video: VideoSession;
  onProgress: (currentTime: number, duration: number) => void;
  onSecurityViolation: (event: any) => void;
  watermarkText?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  video,
  onProgress,
  onSecurityViolation,
  watermarkText = 'PROTECTED CONTENT'
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [watermarkPosition, setWatermarkPosition] = useState({ x: 50, y: 50 });
  const [videoBlocked, setVideoBlocked] = useState(false);

  const securityState = useSecurityMonitor(onSecurityViolation);

  // Block video when recording is detected
  useEffect(() => {
    const shouldBlockVideo = securityState.isRecording || 
                           securityState.devToolsOpen || 
                           securityState.screenCaptureActive || 
                           securityState.suspiciousActivity;
    
    setVideoBlocked(shouldBlockVideo);
    
    const video = videoRef.current;
    if (video && shouldBlockVideo) {
      video.pause();
      // Hide video content by making it transparent
      video.style.opacity = '0';
    } else if (video && !shouldBlockVideo) {
      video.style.opacity = '1';
    }
  }, [securityState.isRecording, securityState.devToolsOpen, securityState.screenCaptureActive, securityState.suspiciousActivity]);

  // Move watermark randomly
  useEffect(() => {
    const interval = setInterval(() => {
      setWatermarkPosition({
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Video event handlers
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    const handleTimeUpdate = () => {
      const current = video.currentTime;
      setCurrentTime(current);
      onProgress(current, video.duration);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    // Prevent video context menu
    const handleVideoContextMenu = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('contextmenu', handleVideoContextMenu);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('contextmenu', handleVideoContextMenu);
    };
  }, [onProgress]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || videoBlocked) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch(console.error);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video || videoBlocked) return;

    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (videoBlocked) return;
    const newVolume = parseFloat(e.target.value);
    
    if (video) {
      video.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (videoBlocked) return;
    const newTime = parseFloat(e.target.value);
    
    if (video) {
      video.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container || videoBlocked) return;

    if (!isFullscreen) {
      container.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Security warning overlay
  const showSecurityWarning = securityState.devToolsOpen || 
                             securityState.isRecording || 
                             securityState.screenCaptureActive || 
                             securityState.suspiciousActivity || 
                             !securityState.tabVisible;

  return (
    <div 
      ref={containerRef}
      className="relative bg-black rounded-lg overflow-hidden group"
      style={{ aspectRatio: '16/9' }}
    >
      {/* Security Warning Overlay */}
      {showSecurityWarning && (
        <div className="absolute inset-0 bg-red-900 bg-opacity-90 flex items-center justify-center z-50">
          <div className="text-center text-white p-8">
            <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-red-300" />
            <h3 className="text-2xl font-bold mb-2">Security Violation Detected</h3>
            <p className="text-red-200">
              {securityState.devToolsOpen && "Developer tools detected. "}
              {securityState.isRecording && "Screen recording detected. "}
              {securityState.screenCaptureActive && "Screen capture detected. "}
              {securityState.suspiciousActivity && "Suspicious activity detected. "}
              {!securityState.tabVisible && "Please return to this tab. "}
            </p>
            <p className="text-sm text-red-300 mt-2">Video content has been blocked for security reasons.</p>
            <div className="mt-4 p-4 bg-black bg-opacity-50 rounded-lg">
              <p className="text-xs text-red-200">
                🚫 Recording Blocked - Content is protected and cannot be captured
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Black Screen Overlay for Recording Protection */}
      {videoBlocked && !showSecurityWarning && (
        <div className="absolute inset-0 bg-black flex items-center justify-center z-40">
          <div className="text-center text-white p-8">
            <div className="w-24 h-24 mx-auto mb-4 bg-red-600 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Content Protected</h3>
            <p className="text-gray-300 text-sm">
              Video content is temporarily unavailable due to security measures.
            </p>
          </div>
        </div>
      )}

      {/* Video Element */}
      <video
        ref={videoRef}
        className={`w-full h-full object-cover transition-opacity duration-300 ${videoBlocked ? 'opacity-0' : 'opacity-100'}`}
        src={video.videoUrl}
        disablePictureInPicture
        controlsList="nodownload noremoteplayback"
        onContextMenu={(e) => e.preventDefault()}
        onLoadStart={() => {
          // Additional security: prevent video from loading if blocked
          if (videoBlocked) {
            const video = videoRef.current;
            if (video) {
              video.src = '';
            }
          }
        }}
      />

      {/* Dynamic Watermark */}
      {!videoBlocked && (
        <>
          <div 
            className="absolute pointer-events-none text-white text-opacity-30 text-sm font-bold transform -rotate-12 transition-all duration-1000"
            style={{
              left: `${watermarkPosition.x}%`,
              top: `${watermarkPosition.y}%`,
            }}
          >
            {watermarkText}
          </div>
          
          {/* Additional watermarks for better protection */}
          <div className="absolute top-4 left-4 pointer-events-none text-white text-opacity-20 text-xs font-bold">
            PROTECTED CONTENT
          </div>
          <div className="absolute bottom-4 right-4 pointer-events-none text-white text-opacity-20 text-xs font-bold">
            NO RECORDING
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none text-white text-opacity-10 text-6xl font-bold -rotate-45">
            PROTECTED
          </div>
        </>
      )}

      {/* Custom Controls */}
      <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${videoBlocked ? 'pointer-events-none opacity-0' : ''}`}>
        {/* Progress Bar */}
        <div className="mb-3">
          <input
            type="range"
            min="0"
            max={duration}
            value={currentTime}
            onChange={handleSeek}
            className={`w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider ${videoBlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={videoBlocked}
            style={{
              background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${(currentTime / duration) * 100}%, #4B5563 ${(currentTime / duration) * 100}%, #4B5563 100%)`
            }}
          />
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={togglePlay}
              className={`text-white hover:text-blue-400 transition-colors ${videoBlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={videoBlocked}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>

            <div className="flex items-center space-x-2">
              <button
                onClick={toggleMute}
                className={`text-white hover:text-blue-400 transition-colors ${videoBlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={videoBlocked}
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className={`w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer ${videoBlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={videoBlocked}
              />
            </div>

            <div className="text-white text-sm">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Security Status Indicators */}
            {securityState.events.length > 0 && (
              <div className="flex items-center space-x-1 text-red-400">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-xs">{securityState.events.length}</span>
              </div>
            )}
            
            {videoBlocked && (
              <div className="flex items-center space-x-1 text-red-400">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs">BLOCKED</span>
              </div>
            )}
            
            <button
              onClick={toggleFullscreen}
              className={`text-white hover:text-blue-400 transition-colors ${videoBlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={videoBlocked}
            >
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {duration === 0 && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      )}
    </div>
  );
};