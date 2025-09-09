import React from 'react';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import GoogleReviews from './components/GoogleReviews';
import VideoTestimonialsSection from './components/VideoTestimonialsSection';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <StatsSection />
      <GoogleReviews />
      <VideoTestimonialsSection />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Create Your Success Story?</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have transformed their business with our solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-300">
                Start Your Journey
              </button>
              <button className="border border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white font-semibold px-8 py-3 rounded-full transition-colors duration-300">
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;