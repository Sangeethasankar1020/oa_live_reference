import React, { useState, useEffect } from 'react';
import { LogOut, Play, Clock, Shield, AlertTriangle, Eye, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.tsx';
import { VideoPlayer } from './VideoPlayer';
import { VideoSession, SecurityEvent, ViewingSession } from '../types';

// Mock video data
const mockVideos: VideoSession[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    description: 'Learn advanced React patterns including render props, higher-order components, and custom hooks.',
    duration: 3600,
    thumbnail: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    accessToken: 'token123',
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
    requiredSubscription: 'premium',
    watchedTime: 1200,
    completed: false
  },
  {
    id: '2',
    title: 'TypeScript Deep Dive',
    description: 'Master TypeScript with advanced types, generics, and real-world applications.',
    duration: 2700,
    thumbnail: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    accessToken: 'token456',
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
    requiredSubscription: 'basic',
    watchedTime: 0,
    completed: false
  },
  {
    id: '3',
    title: 'Node.js Security Best Practices',
    description: 'Secure your Node.js applications with industry-standard security practices.',
    duration: 4200,
    thumbnail: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    accessToken: 'token789',
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
    requiredSubscription: 'enterprise',
    watchedTime: 2100,
    completed: false
  }
];

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [selectedVideo, setSelectedVideo] = useState<VideoSession | null>(null);
  const [viewingSession, setViewingSession] = useState<ViewingSession | null>(null);
  const [securityEvents, setSecurityEvents] = useState<SecurityEvent[]>([]);

  // Filter videos based on user subscription
  const availableVideos = mockVideos.filter(video => {
    if (!user) return false;
    
    const subscriptionLevels = { basic: 1, premium: 2, enterprise: 3 };
    const userLevel = subscriptionLevels[user.subscription];
    const requiredLevel = subscriptionLevels[video.requiredSubscription];
    
    return userLevel >= requiredLevel;
  });

  const handleVideoSelect = (video: VideoSession) => {
    setSelectedVideo(video);
    
    // Create new viewing session
    const session: ViewingSession = {
      sessionId: Date.now().toString(),
      videoId: video.id,
      userId: user!.id,
      startTime: Date.now(),
      lastActivity: Date.now(),
      watchedDuration: 0,
      securityEvents: []
    };
    
    setViewingSession(session);
  };

  const handleVideoProgress = (currentTime: number, duration: number) => {
    if (viewingSession) {
      setViewingSession(prev => prev ? {
        ...prev,
        watchedDuration: currentTime,
        lastActivity: Date.now()
      } : null);
    }
  };

  const handleSecurityViolation = (event: SecurityEvent) => {
    setSecurityEvents(prev => [...prev, event]);
    
    if (viewingSession) {
      setViewingSession(prev => prev ? {
        ...prev,
        securityEvents: [...prev.securityEvents, event]
      } : null);
    }
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getProgressPercentage = (watched: number, total: number) => {
    return Math.round((watched / total) * 100);
  };

  const getSubscriptionBadgeColor = (level: string) => {
    switch (level) {
      case 'basic': return 'bg-gray-600';
      case 'premium': return 'bg-blue-600';
      case 'enterprise': return 'bg-purple-600';
      default: return 'bg-gray-600';
    }
  };

  if (selectedVideo) {
    return (
      <div className="min-h-screen bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ← Back to Videos
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">{selectedVideo.title}</h1>
                <p className="text-gray-400">{selectedVideo.description}</p>
              </div>
            </div>
            
            {/* Security Status */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-800 px-3 py-2 rounded-lg">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm text-white">Protected</span>
              </div>
              
              {securityEvents.length > 0 && (
                <div className="flex items-center space-x-2 bg-red-800 px-3 py-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-300" />
                  <span className="text-sm text-white">{securityEvents.length} Events</span>
                </div>
              )}
            </div>
          </div>

          {/* Video Player */}
          <div className="mb-8">
            <VideoPlayer
              video={selectedVideo}
              onProgress={handleVideoProgress}
              onSecurityViolation={handleSecurityViolation}
              watermarkText={`${user?.name} - ${user?.email}`}
            />
          </div>

          {/* Security Events Log */}
          {securityEvents.length > 0 && (
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <AlertTriangle className="w-5 h-5 text-red-400 mr-2" />
                Security Events
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {securityEvents.map((event, index) => (
                  <div key={index} className="flex justify-between items-center bg-gray-700 p-3 rounded">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <span className="text-white text-sm capitalize">{event.type.replace('_', ' ')}</span>
                      <span className="text-gray-400 text-sm">{event.details}</span>
                    </div>
                    <span className="text-gray-400 text-xs">
                      {new Date(event.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Secure Video Platform</h1>
                <p className="text-sm text-gray-400">Protected content delivery</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                {user?.avatar && (
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
                )}
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{user?.name}</p>
                  <p className="text-xs text-gray-400 capitalize">{user?.subscription} Plan</p>
                </div>
              </div>
              
              <button
                onClick={logout}
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Your Video Library</h2>
          <p className="text-gray-400">Access your protected video content</p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableVideos.map((video) => (
            <div key={video.id} className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-750 transition-colors group">
              {/* Thumbnail */}
              <div className="relative aspect-video">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-opacity"></div>
                
                {/* Play Button */}
                <button
                  onClick={() => handleVideoSelect(video)}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <div className="bg-blue-600 hover:bg-blue-700 rounded-full p-4 transition-colors">
                    <Play className="w-8 h-8 text-white fill-current" />
                  </div>
                </button>

                {/* Duration */}
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                  {formatDuration(video.duration)}
                </div>

                {/* Progress Bar */}
                {video.watchedTime > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-600">
                    <div 
                      className="h-full bg-blue-500"
                      style={{ width: `${getProgressPercentage(video.watchedTime, video.duration)}%` }}
                    ></div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-white text-lg leading-tight">{video.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full text-white ${getSubscriptionBadgeColor(video.requiredSubscription)}`}>
                    {video.requiredSubscription}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm line-clamp-2 mb-3">{video.description}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatDuration(video.duration)}</span>
                    </div>
                    
                    {video.watchedTime > 0 && (
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{getProgressPercentage(video.watchedTime, video.duration)}% watched</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span className="text-green-500">Protected</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {availableVideos.length === 0 && (
          <div className="text-center py-16">
            <User className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Videos Available</h3>
            <p className="text-gray-400">
              Upgrade your subscription to access more content.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};