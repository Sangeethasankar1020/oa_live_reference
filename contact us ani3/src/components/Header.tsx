import React from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="bg-white shadow-sm relative z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-[#00AEFF] to-[#034E72] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <span className="text-2xl font-bold text-[#034E72]">Ocean Academy</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Home</a>
            <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">About Us</a>
            <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Courses</a>
            <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Admissions</a>
            <a href="#" className="text-[#00AEFF] font-semibold">Contact Us</a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Home</a>
              <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">About Us</a>
              <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Courses</a>
              <a href="#" className="text-gray-600 hover:text-[#00AEFF] transition-colors">Admissions</a>
              <a href="#" className="text-[#00AEFF] font-semibold">Contact Us</a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;