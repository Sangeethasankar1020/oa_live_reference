import React from 'react';
import { Calendar, X, Sparkles } from 'lucide-react';

interface WebinarBannerProps {
  onWebinarClick: () => void;
  onClose: () => void;
}

const WebinarBanner: React.FC<WebinarBannerProps> = ({ onWebinarClick, onClose }) => {
  return (
    <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-2 left-10 animate-pulse">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="absolute top-4 right-20 animate-pulse delay-300">
          <Sparkles className="w-3 h-3" />
        </div>
        <div className="absolute bottom-3 left-1/4 animate-pulse delay-700">
          <Sparkles className="w-5 h-5" />
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  Limited Time
                </span>
              </div>
            </div>
            
            <div className="flex-1">
              <div className="text-center sm:text-left">
                <p className="font-semibold text-sm sm:text-base">
                  🚀 <span className="hidden sm:inline">Exclusive Webinar:</span> 
                  <span className="sm:hidden">Webinar:</span> Transform Your Business - March 15th
                </p>
                <p className="text-xs sm:text-sm text-white/90 hidden sm:block">
                  Join industry experts for cutting-edge strategies. Only happens every 2 months!
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={onWebinarClick}
              className="bg-white text-indigo-600 hover:bg-gray-100 font-semibold py-2 px-4 sm:px-6 rounded-full text-sm transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <span className="hidden sm:inline">Register Free</span>
              <span className="sm:hidden">Join</span>
            </button>
            
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white p-1 transition-colors duration-200"
              aria-label="Close banner"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebinarBanner;