import React from 'react';
import { Star, Shield, Award } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Shield className="w-6 h-6 text-blue-200" />
            <span className="text-blue-200 font-medium">Verified Reviews</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            What Our Customers
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"> Say</span>
          </h1>
          
          <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl mx-auto">
            Discover authentic stories and experiences from our valued customers. 
            Their success is our greatest achievement.
          </p>
          
          <div className="flex items-center justify-center space-x-8 mb-12">
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-blue-100">4.9 out of 5</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-blue-200" />
              <span className="text-blue-100">12,500+ Reviews</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-6 py-3">
              <span className="text-sm font-medium">✨ 98% Satisfaction Rate</span>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-6 py-3">
              <span className="text-sm font-medium">🏆 Industry Leading</span>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-full px-6 py-3">
              <span className="text-sm font-medium">🔒 Verified & Secure</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;