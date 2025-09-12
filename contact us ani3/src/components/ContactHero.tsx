import React from 'react';
import { Code, Cpu, BookOpen, Wifi } from 'lucide-react';

const ContactHero: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-[#034E72] to-[#00AEFF] text-white py-20 relative overflow-hidden">
      {/* Floating Interactive Elements */}
      <div className="absolute top-8 left-8 w-16 h-16 border-2 border-white/20 rounded-lg animate-float">
        <div className="w-full h-full bg-white/10 rounded-lg flex items-center justify-center">
          <Code className="w-8 h-8 text-white/70" />
        </div>
      </div>
      
      <div className="absolute top-16 right-12 w-12 h-12 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}>
        <div className="w-full h-full flex items-center justify-center">
          <Cpu className="w-6 h-6 text-white/60" />
        </div>
      </div>
      
      <div className="absolute bottom-12 left-16 w-20 h-20 border border-white/30 rounded-full animate-pulse">
        <div className="w-full h-full bg-gradient-to-br from-white/5 to-white/15 rounded-full flex items-center justify-center">
          <BookOpen className="w-8 h-8 text-white/50" />
        </div>
      </div>
      
      <div className="absolute bottom-8 right-8 w-14 h-14 bg-white/5 rounded-lg animate-ping" style={{ animationDelay: '1s' }}>
        <div className="w-full h-full flex items-center justify-center">
          <Wifi className="w-6 h-6 text-white/40" />
        </div>
      </div>
      
      {/* Additional floating circles */}
      <div className="absolute top-1/3 left-1/4 w-8 h-8 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-2/3 right-1/3 w-6 h-6 bg-white/15 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute bottom-1/3 left-1/3 w-10 h-10 border border-white/20 rounded-full animate-float" style={{ animationDelay: '0.8s' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto">
          Get in touch with Ocean Academy. We're here to help you with any questions 
          about our programs, admissions, or services.
        </p>
      </div>
    </section>
  );
};

export default ContactHero;