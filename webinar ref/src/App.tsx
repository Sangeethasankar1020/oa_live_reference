import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, Users, CheckCircle, Star, Play, Award, BookOpen, Code, Zap, User } from 'lucide-react';

const AnimatedCounter = ({ end, duration = 2000 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}</span>;
};

const FloatingElement = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <div className={`animate-bounce`} style={{ animationDelay: `${delay}s`, animationDuration: '3s' }}>
    {children}
  </div>
);

function App() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: ''
  });
  const [isVisible, setIsVisible] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) errors.fullName = 'Name is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Invalid email';
    if (!formData.mobile.trim()) errors.mobile = 'Mobile number is required';
    else if (!/^\d{10}$/.test(formData.mobile)) errors.mobile = 'Invalid mobile number';

    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    console.log('Form submitted:', formData);
    alert('Registration successful! We\'ll send you the webinar link shortly.');
  };

  const stats = [
    { label: 'Registered', value: 150, color: 'text-blue-600' },
    { label: 'Attending', value: 89, color: 'text-green-600' },
    { label: 'Completed', value: 125, color: 'text-orange-600' },
    { label: 'Reviews', value: 98, color: 'text-purple-600' }
  ];

  const learningPoints = [
    { icon: <Code className="w-5 h-5" />, text: 'Modern mobile app development techniques' },
    { icon: <Zap className="w-5 h-5" />, text: 'AI integration with mobile applications' },
    { icon: <BookOpen className="w-5 h-5" />, text: 'Industry best practices and frameworks' },
    { icon: <Award className="w-5 h-5" />, text: 'Career opportunities in mobile development' }
  ];

  const agendaItems = [
    'Introduction to mobile app development landscape',
    'AI tools and frameworks for developers',
    'Hands-on coding session with real examples',
    'Building your first AI-powered mobile feature',
    'Career guidance and next steps'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className={`relative z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back</span>
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">OA</span>
            </div>
            <span className="font-bold text-gray-800">ocean academy</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Badge */}
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
                🔥 Free Masterclass
              </span>
            </div>

            {/* Hero Section */}
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
                AI in App Building: The Hack Every{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  College Student
                </span>{' '}
                Needs to Know
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Master the art of building intelligent applications using cutting-edge AI tools and techniques.
              </p>
            </div>

            {/* Hero Image and Stats */}
            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
                  <div className="relative bg-white rounded-2xl p-6 shadow-xl">
                    <img 
                      src="https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop" 
                      alt="Developer coding" 
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <div className="absolute top-8 right-8">
                      <FloatingElement>
                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                          <Play className="w-6 h-6 text-white ml-1" />
                        </div>
                      </FloatingElement>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                    <div className="flex items-center space-x-3 mb-4">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold text-gray-800">Dec 11, 2024</span>
                    </div>
                    <div className="flex items-center space-x-3 mb-4">
                      <Clock className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-gray-800">10:00 AM</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-purple-600" />
                      <span className="font-semibold text-gray-800">3 Hours</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                    <h3 className="font-semibold text-gray-800 mb-4">Webinar Stats</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                          <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                            <AnimatedCounter end={stat.value} duration={1500 + index * 200} />
                          </div>
                          <div className="text-sm text-gray-600">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* What You'll Learn */}
            <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <h2 className="text-2xl font-bold text-gray-900">What you'll learn</h2>
                </div>
                <div className="space-y-4">
                  {learningPoints.map((point, index) => (
                    <div key={index} 
                         className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group cursor-pointer"
                         style={{ animationDelay: `${index * 0.1}s` }}>
                      <div className="text-blue-600 mt-0.5 group-hover:scale-110 transition-transform">
                        {point.icon}
                      </div>
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors">
                        {point.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Webinar Agenda */}
            <div className={`transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">🎯 Webinar Agenda</h2>
                <div className="space-y-4">
                  {agendaItems.map((item, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 group">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Meet Your Instructor */}
            <div className={`transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">👨‍🏫 Meet Your Instructor</h2>
                <div className="flex items-start space-x-4 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                  <div className="relative">
                    <img 
                      src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop&crop=faces" 
                      alt="Dr. Sarah Johnson" 
                      className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Dr. Sarah Johnson</h3>
                    <p className="text-blue-600 font-medium mb-2">Senior AI Engineer, TechCorp</p>
                    <p className="text-gray-600 text-sm mb-3">10+ years in AI/ML development, published researcher, and educator with 50+ successful app launches.</p>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-sm text-gray-600 ml-2">4.9 (2,847 reviews)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="lg:col-span-1">
            <div className={`sticky top-8 transition-all duration-1000 delay-800 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-2xl">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">🚀 Secure Your Spot Now!</h3>
                  <p className="text-blue-100">Limited seats available - 89% filled</p>
                  <div className="w-full bg-blue-400 rounded-full h-2 mt-3">
                    <div className="bg-white h-2 rounded-full" style={{ width: '89%' }}></div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg bg-white text-gray-900 border-2 focus:ring-4 focus:ring-blue-200 focus:border-blue-300 outline-none transition-all ${formErrors.fullName ? 'border-red-300' : 'border-gray-200'}`}
                      placeholder="Enter your full name"
                    />
                    {formErrors.fullName && (
                      <p className="text-red-200 text-sm mt-1">{formErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg bg-white text-gray-900 border-2 focus:ring-4 focus:ring-blue-200 focus:border-blue-300 outline-none transition-all ${formErrors.email ? 'border-red-300' : 'border-gray-200'}`}
                      placeholder="Enter your email"
                    />
                    {formErrors.email && (
                      <p className="text-red-200 text-sm mt-1">{formErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="mobile" className="block text-sm font-medium mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      id="mobile"
                      value={formData.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg bg-white text-gray-900 border-2 focus:ring-4 focus:ring-blue-200 focus:border-blue-300 outline-none transition-all ${formErrors.mobile ? 'border-red-300' : 'border-gray-200'}`}
                      placeholder="Enter your mobile number"
                    />
                    {formErrors.mobile && (
                      <p className="text-red-200 text-sm mt-1">{formErrors.mobile}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-white text-blue-600 py-4 px-6 rounded-lg font-bold text-lg hover:bg-gray-50 focus:ring-4 focus:ring-blue-200 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
                  >
                    Register For Free ➤
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <div className="flex items-center justify-center space-x-2 text-blue-100 text-sm">
                    <User className="w-4 h-4" />
                    <span><AnimatedCounter end={1247} /> students already registered</span>
                  </div>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="mt-6 bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="text-center">
                  <h4 className="font-semibold text-gray-900 mb-4">Why Students Love Us</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-center space-x-2">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-gray-700">4.9/5 Average Rating</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Award className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">Industry Recognized</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Users className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">50,000+ Alumni</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;