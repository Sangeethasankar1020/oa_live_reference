import React from 'react';
import { ArrowDown, Waves, Anchor, Ship } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 pt-16 pb-24 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        {/* Animated floating elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-400 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white rounded-full opacity-5 animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-blue-300 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute bottom-32 right-10 w-28 h-28 bg-yellow-300 rounded-full opacity-15 animate-bounce"></div>
        
        {/* Maritime icons floating */}
        <div className="absolute top-32 left-1/3 opacity-10 animate-float">
          <Ship className="w-16 h-16 text-white" />
        </div>
        <div className="absolute top-48 right-1/3 opacity-10 animate-float-delayed">
          <Anchor className="w-12 h-12 text-yellow-400" />
        </div>
        <div className="absolute bottom-40 left-1/5 opacity-10 animate-float">
          <Waves className="w-20 h-20 text-blue-300" />
        </div>
        
        {/* Animated wave pattern */}
        <div className="absolute bottom-0 left-0 w-full h-32 opacity-20">
          <svg viewBox="0 0 1200 120" className="w-full h-full">
            <path d="M0,60 Q300,20 600,60 T1200,60 V120 H0 Z" fill="currentColor" className="text-blue-600 animate-wave" />
            <path d="M0,80 Q300,40 600,80 T1200,80 V120 H0 Z" fill="currentColor" className="text-blue-500 animate-wave-delayed" />
          </svg>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-8 border border-white/20 hover:bg-white/20 transition-all duration-300 animate-fade-in">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
            Comprehensive Ocean Education Services
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight animate-slide-up">
            OUR <span className="text-yellow-400 animate-glow">SERVICES</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-blue-100 mb-16 max-w-3xl mx-auto leading-relaxed animate-slide-up-delayed">
            Empowering maritime professionals with world-class training, certifications, and support services 
            to excel in their careers and contribute to the global maritime industry.
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 animate-fade-in-up">
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">15+</div>
              <div className="text-blue-200 text-sm">Years Experience</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">5000+</div>
              <div className="text-blue-200 text-sm">Students Trained</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">98%</div>
              <div className="text-blue-200 text-sm">Success Rate</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">24/7</div>
              <div className="text-blue-200 text-sm">Support</div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="flex flex-col items-center animate-bounce-slow">
            <span className="text-blue-200 text-sm mb-4">Discover Our Services</span>
            <div className="p-3 rounded-full border-2 border-blue-200/30 hover:border-blue-200 transition-colors duration-300">
              <ArrowDown className="w-6 h-6 text-blue-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;