import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  showBackButton?: boolean;
  onBackClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ showBackButton, onBackClick }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Logo and Back button */}
          <div className="flex items-center gap-6">
            {showBackButton && (
              <button
                onClick={onBackClick}
                className="flex items-center gap-2 text-[#00AEFF] hover:text-[#034E72] transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back to Courses</span>
              </button>
            )}
            
            {!showBackButton && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#00AEFF] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">OA</span>
                </div>
                <span className="text-xl font-bold text-[#00AEFF]">ocean academy</span>
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Home</a>
            <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">About us</a>
            <a href="#" className="text-[#00AEFF] font-medium">Courses</a>
            <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Services</a>
            <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Gallery</a>
            <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Contact us</a>
          </nav>

          {/* Login Button */}
          <button className="bg-[#00AEFF] text-white px-6 py-2 rounded-lg hover:bg-[#034E72] transition-colors font-medium">
            Login
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;