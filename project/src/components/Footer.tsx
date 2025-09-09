import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#034E72] text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-[#00AEFF] to-white rounded-lg flex items-center justify-center">
                <span className="text-[#034E72] font-bold text-xl">O</span>
              </div>
              <span className="text-2xl font-bold">Ocean Academy</span>
            </div>
            <p className="text-blue-200 mb-6 max-w-md">
              Empowering the next generation of marine professionals through 
              excellence in education, research, and innovation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-[#00AEFF] p-2 rounded-lg hover:bg-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-[#00AEFF] p-2 rounded-lg hover:bg-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-[#00AEFF] p-2 rounded-lg hover:bg-blue-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-[#00AEFF] p-2 rounded-lg hover:bg-blue-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-blue-200 hover:text-[#00AEFF] transition-colors">About Us</a></li>
              <li><a href="#" className="text-blue-200 hover:text-[#00AEFF] transition-colors">Courses</a></li>
              <li><a href="#" className="text-blue-200 hover:text-[#00AEFF] transition-colors">Admissions</a></li>
              <li><a href="#" className="text-blue-200 hover:text-[#00AEFF] transition-colors">Research</a></li>
              <li><a href="#" className="text-blue-200 hover:text-[#00AEFF] transition-colors">Campus Life</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#00AEFF]" />
                <span className="text-blue-200 text-sm">+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#00AEFF]" />
                <span className="text-blue-200 text-sm">info@oceanacademy.edu</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p className="text-blue-200">
            © 2025 Ocean Academy. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;