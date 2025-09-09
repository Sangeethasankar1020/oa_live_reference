import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, Star, CheckCircle, Play, User, Award, BookOpen } from 'lucide-react';

const WebinarScreen: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 15,
    minutes: 30,
    seconds: 45
  });

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: ''
  });

  const [isRegistering, setIsRegistering] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsRegistering(false);
    setIsRegistered(true);
  };

  const learningPoints = [
    { icon: <BookOpen className="w-5 h-5" />, text: "Build modern web applications using cutting-edge technologies" },
    { icon: <Award className="w-5 h-5" />, text: "Master advanced development patterns and best practices" },
    { icon: <Users className="w-5 h-5" />, text: "Learn collaborative development workflows" },
    { icon: <Star className="w-5 h-5" />, text: "Get industry insights from experienced developers" }
  ];

  const agenda = [
    "Introduction to modern development frameworks",
    "Building scalable application architectures",
    "Advanced debugging and optimization techniques",
    "Deployment strategies and DevOps integration",
    "Q&A session with industry experts"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Home</span>
            <span>/</span>
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Webinars</span>
            <span>/</span>
            <span className="text-gray-900">AI in App Building</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 mb-4 animate-pulse">
                ⚡ Free Masterclass
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                AI in App Building: The Hack Every College Student Needs to Know
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                Unlock the art of building intelligent applications using cutting-edge AI technologies
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>2,847 registered</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span>4.9/5 rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-green-600" />
                  <span>90 minutes</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img 
                src="https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="AI Development" 
                className="w-full h-64 lg:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center justify-between">
                  <div className="text-white">
                    <div className="flex items-center space-x-2 text-sm mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>Dec 31 2024</span>
                      <Clock className="w-4 h-4 ml-4" />
                      <span>10:00 AM</span>
                    </div>
                  </div>
                  <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center space-x-2">
                    <Play className="w-4 h-4" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </div>

            {/* What You'll Learn */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                What you'll learn
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {learningPoints.map((point, index) => (
                  <div 
                    key={index}
                    className="flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-all duration-300 group cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="text-blue-600 group-hover:scale-110 transition-transform duration-300">
                      {point.icon}
                    </div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors">
                      {point.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Webinar Agenda */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <BookOpen className="w-6 h-6 text-blue-600 mr-3" />
                Webinar Agenda
              </h2>
              <div className="space-y-4">
                {agenda.map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-blue-50 transition-all duration-300 group cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      {index + 1}
                    </div>
                    <span className="text-gray-700 group-hover:text-gray-900 transition-colors">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Meet Your Instructors */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <User className="w-6 h-6 text-purple-600 mr-3" />
                Meet Your Instructors
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    name: "Sarah Johnson",
                    role: "Senior AI Developer",
                    company: "Tech Innovations Inc.",
                    experience: "8+ Years Experience",
                    image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150"
                  },
                  {
                    name: "David Chen",
                    role: "Machine Learning Engineer",
                    company: "AI Solutions Corp.",
                    experience: "10+ Years Experience",
                    image: "https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=150"
                  }
                ].map((instructor, index) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-all duration-300 group cursor-pointer"
                  >
                    <img 
                      src={instructor.image}
                      alt={instructor.name}
                      className="w-16 h-16 rounded-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {instructor.name}
                      </h3>
                      <p className="text-sm text-gray-600">{instructor.role}</p>
                      <p className="text-sm text-gray-500">{instructor.company}</p>
                      <p className="text-xs text-blue-600 font-medium">{instructor.experience}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Registration Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Countdown Timer */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl">
                <h3 className="text-lg font-semibold mb-4 text-center">Webinar Starts In</h3>
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { label: 'Days', value: timeLeft.days },
                    { label: 'Hours', value: timeLeft.hours },
                    { label: 'Minutes', value: timeLeft.minutes },
                    { label: 'Seconds', value: timeLeft.seconds }
                  ].map((item, index) => (
                    <div key={index} className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                      <div className="text-2xl font-bold animate-pulse">{item.value.toString().padStart(2, '0')}</div>
                      <div className="text-xs opacity-90">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Registration Form */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                {!isRegistered ? (
                  <>
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-lg mb-6 text-center">
                      <h3 className="font-semibold">Secure Your Spot Now!</h3>
                      <p className="text-sm opacity-90">Limited seats available. Register to secure your spot.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400"
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400"
                          placeholder="Enter your email"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.mobileNumber}
                          onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400"
                          placeholder="Enter your mobile number"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isRegistering}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
                      >
                        {isRegistering ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Registering...</span>
                          </>
                        ) : (
                          <>
                            <span>Register For Free</span>
                            <span className="text-lg">→</span>
                          </>
                        )}
                      </button>
                    </form>

                    <div className="mt-4 text-center">
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-300 flex items-center justify-center space-x-2 mx-auto">
                        <Calendar className="w-4 h-4" />
                        <span>Add to Calendar</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Registration Successful!</h3>
                    <p className="text-gray-600 mb-4">You'll receive a confirmation email shortly with the webinar link.</p>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center space-x-2 mx-auto">
                      <Calendar className="w-4 h-4" />
                      <span>Add to Calendar</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebinarScreen;