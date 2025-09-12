import React from 'react';
import { BookOpen } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#00AEFF] to-[#0084CC] rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">TechCertify</h1>
              <p className="text-sm text-gray-600">Professional Certification Training</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#courses" className="text-gray-700 hover:text-[#00AEFF] font-medium transition-colors">
              Courses
            </a>
            <a href="#about" className="text-gray-700 hover:text-[#00AEFF] font-medium transition-colors">
              About
            </a>
            <a href="#contact" className="text-gray-700 hover:text-[#00AEFF] font-medium transition-colors">
              Contact
            </a>
            <button className="bg-[#00AEFF] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#0084CC] transition-colors">
              Get Started
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;