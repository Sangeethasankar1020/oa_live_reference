import React, { useState } from 'react';
import WebinarScreen from './components/WebinarScreen';
import ContactScreen from './components/ContactScreen';
import { Monitor, Phone } from 'lucide-react';

function App() {
  const [activeScreen, setActiveScreen] = useState<'webinar' | 'contact'>('webinar');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">OA</span>
              </div>
              <span className="font-semibold text-gray-900">Ocean Academy</span>
            </div>
            
            <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveScreen('webinar')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeScreen === 'webinar'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span>Webinar</span>
              </button>
              <button
                onClick={() => setActiveScreen('contact')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeScreen === 'contact'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>Contact</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Screen Content */}
      <div className="transition-all duration-500 ease-in-out">
        {activeScreen === 'webinar' ? <WebinarScreen /> : <ContactScreen />}
      </div>
    </div>
  );
}

export default App;