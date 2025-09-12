import React, { useState } from 'react';
import { ArrowLeft, Download, Users, Clock, Award, X, Mail, Phone, Eye, EyeOff, Check } from 'lucide-react';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">OA</span>
              </div>
              <span className="text-xl font-bold text-gray-900">ocean academy</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Home</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">About us</a>
              <a href="#" className="text-blue-600 font-medium">Courses</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Services</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Gallery</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Contact us</a>
            </div>

            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition-colors font-medium"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back to Courses */}
        <div className="mb-6">
          <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Courses</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Course Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="relative h-64 bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="flex items-center justify-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">M</span>
                    </div>
                    <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">E</span>
                    </div>
                    <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">R</span>
                    </div>
                    <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">N</span>
                    </div>
                  </div>
                  <h1 className="text-3xl font-bold mb-2">MERN STACK</h1>
                  <h2 className="text-xl">CERTIFICATION TRAINING</h2>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center space-x-2 mb-4">
                  <Award className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-600 font-medium">Professional Certification Training</span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-6">What you'll learn</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">MongoDB Fundamentals</h4>
                        <p className="text-gray-600 text-sm">Learn NoSQL database design and operations</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Express.js Backend</h4>
                        <p className="text-gray-600 text-sm">Build robust server-side applications</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">React Development</h4>
                        <p className="text-gray-600 text-sm">Create dynamic user interfaces</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Node.js Runtime</h4>
                        <p className="text-gray-600 text-sm">Master server-side JavaScript</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Full-Stack Integration</h4>
                        <p className="text-gray-600 text-sm">Connect frontend and backend seamlessly</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Deployment & DevOps</h4>
                        <p className="text-gray-600 text-sm">Deploy applications to production</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Expert Instructors</h4>
                    <p className="text-gray-600 text-sm">Industry professionals</p>
                  </div>
                  <div className="text-center">
                    <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">120 Hours</h4>
                    <p className="text-gray-600 text-sm">Comprehensive training</p>
                  </div>
                  <div className="text-center">
                    <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Certification</h4>
                    <p className="text-gray-600 text-sm">Industry recognized</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enrollment Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <span className="text-3xl font-bold text-gray-900">₹ 36,000</span>
                  <span className="text-lg text-gray-500 line-through">₹ 40,000</span>
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium inline-block">
                  10% OFF
                </div>
              </div>

              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors mb-4"
              >
                Enroll Now
              </button>

              <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">What you'll learn</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <Check className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className="text-gray-700 text-sm">Build full-stack web applications</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className="text-gray-700 text-sm">Master React.js and Node.js</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className="text-gray-700 text-sm">Database design with MongoDB</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className="text-gray-700 text-sm">API development and testing</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className="text-gray-700 text-sm">Deployment and DevOps basics</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;