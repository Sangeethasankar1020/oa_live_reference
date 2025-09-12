import React from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, Phone, Mail } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-lg relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-teal-50 opacity-50"></div>
      
      <div className="relative z-10">
        {/* Top Bar */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-2">
          <div className="container mx-auto px-4 flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>0413-224 0580 | 9843 83 1580</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>www.oceanacademy.co.in</span>
              </div>
            </div>
            <div className="hidden md:block">
              <span>To find the right course for you... Call today!</span>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/webinars" className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-3 rounded-xl shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Ocean Academy</h1>
                <p className="text-sm text-gray-600">Professional Training Institute</p>
              </div>
            </Link>

            <nav className="hidden md:flex space-x-8">
              <Link to="/webinars" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Home
              </Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                About Us
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Services
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Courses
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Placement
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Contact Us
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-300 shadow-lg">
                Classroom
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;