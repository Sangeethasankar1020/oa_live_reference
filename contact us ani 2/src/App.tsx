import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Send, User, MessageSquare, Smartphone, Moon, Sun, Star, Sparkles, Code, Zap, Cpu, Wifi, Terminal, Rocket, BookOpen, Users, Award, TrendingUp } from 'lucide-react';

interface FormData {
  enquiryType: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  query: string;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  email?: string;
  query?: string;
}

function App() {
  const [darkMode, setDarkMode] = useState(true); // Default to dark mode for tech audience
  const [formData, setFormData] = useState<FormData>({
    enquiryType: '',
    fullName: '',
    mobileNumber: '',
    email: '',
    query: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [captcha, setCaptcha] = useState({ num1: 7, num2: 3, answer: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number}>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Generate floating particles
    const generateParticles = () => {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 4 + 2
      }));
      setParticles(newParticles);
    };

    window.addEventListener('mousemove', handleMouseMove);
    generateParticles();
    
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.mobileNumber.replace(/\D/g, ''))) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.query.trim()) {
      newErrors.query = 'Query is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    if (parseInt(captcha.answer) !== captcha.num1 + captcha.num2) {
      alert('Please solve the captcha correctly');
      return;
    }

    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSubmitted(true);
    setIsSubmitting(false);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        enquiryType: '',
        fullName: '',
        mobileNumber: '',
        email: '',
        query: ''
      });
      setCaptcha({ ...captcha, answer: '' });
    }, 4000);
  };

  const themeClasses = {
    bg: darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50',
    cardBg: darkMode ? 'bg-gray-800/80 backdrop-blur-xl border border-cyan-500/20' : 'bg-white/90 backdrop-blur-xl border border-cyan-200/30',
    text: darkMode ? 'text-gray-100' : 'text-gray-900',
    textSecondary: darkMode ? 'text-gray-300' : 'text-gray-600',
    input: darkMode ? 'bg-gray-700/50 border-cyan-500/30 text-gray-100 placeholder-gray-400' : 'bg-white/70 border-cyan-300/50 text-gray-900 placeholder-gray-500',
    inputFocus: darkMode ? 'focus:border-cyan-400 focus:ring-cyan-400/30' : 'focus:border-cyan-500 focus:ring-cyan-500/30',
    button: darkMode ? 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500' : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700'
  };

  if (submitted) {
    return (
      <div className={`min-h-screen ${themeClasses.bg} flex items-center justify-center p-4 transition-all duration-500 relative overflow-hidden`}>
        {/* Tech Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10" />
          {particles.map(particle => (
            <div
              key={particle.id}
              className="absolute rounded-full bg-cyan-400/30 animate-pulse"
              style={{
                left: particle.x,
                top: particle.y,
                width: particle.size,
                height: particle.size,
                animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`
              }}
            />
          ))}
        </div>

        <div className={`${themeClasses.cardBg} rounded-3xl shadow-2xl p-12 max-w-lg w-full text-center relative z-10`}>
          <div className="w-24 h-24 bg-gradient-to-r from-green-400 via-cyan-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce shadow-2xl">
            <Rocket className="h-12 w-12 text-white" />
          </div>
          <h2 className={`text-4xl font-black ${themeClasses.text} mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent`}>
            Message Sent! 🚀
          </h2>
          <p className={`${themeClasses.textSecondary} mb-8 text-lg`}>
            Thanks for reaching out! Our tech team will get back to you within 24 hours.
          </p>
          <div className="flex justify-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 animate-pulse" 
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${themeClasses.bg} transition-all duration-500 relative overflow-hidden`}>
      {/* Tech Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Particles */}
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-cyan-400/20 animate-pulse"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`
            }}
          />
        ))}
        
        {/* Mouse Follower */}
        <div 
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-cyan-400/10 via-purple-400/10 to-pink-400/10 blur-3xl transition-all duration-300"
          style={{
            left: mousePosition.x / 8,
            top: mousePosition.y / 8,
            transform: 'translate(-50%, -50%)'
          }}
        />
        
        {/* Tech Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
            {Array.from({ length: 400 }).map((_, i) => (
              <div key={i} className="border border-cyan-500/20" />
            ))}
          </div>
        </div>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`fixed top-6 right-6 z-50 p-4 rounded-2xl ${themeClasses.cardBg} shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 group`}
      >
        {darkMode ? (
          <Sun className="h-6 w-6 text-yellow-400 group-hover:rotate-180 transition-transform duration-500" />
        ) : (
          <Moon className="h-6 w-6 text-purple-600 group-hover:rotate-180 transition-transform duration-500" />
        )}
      </button>

      {/* Header */}
      <div className="relative">
        <div className={`${darkMode ? 'bg-gradient-to-r from-gray-900 via-cyan-900 to-purple-900' : 'bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800'} overflow-hidden relative`}>
          {/* Tech Elements */}
          <div className="absolute inset-0">
            <Code className="absolute top-12 left-16 h-12 w-12 text-cyan-400/60 animate-pulse" />
            <Terminal className="absolute top-20 right-20 h-10 w-10 text-purple-400/60 animate-bounce" />
            <Cpu className="absolute top-32 left-32 h-14 w-14 text-pink-400/50 animate-spin-slow" />
            <Zap className="absolute top-16 right-32 h-8 w-8 text-yellow-400/70 animate-pulse" />
            <Wifi className="absolute top-40 left-1/4 h-10 w-10 text-green-400/60 animate-bounce" />
            
            {/* Floating Code Snippets */}
            <div className="absolute top-24 right-1/4 text-cyan-300/30 font-mono text-sm animate-pulse">
              {'</>'}
            </div>
            <div className="absolute top-36 left-1/3 text-purple-300/30 font-mono text-sm animate-bounce">
              {'{ }'}
            </div>
          </div>
          
          <div className="relative py-24 px-4">
            <div className="max-w-6xl mx-auto text-center">
              <div className="flex items-center justify-center mb-6">
                <BookOpen className="h-16 w-16 text-cyan-400 mr-4 animate-pulse" />
                <h1 className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 tracking-wider animate-fade-in">
                  CONTACT
                </h1>
                <Code className="h-16 w-16 text-purple-400 ml-4 animate-bounce" />
              </div>
              <p className="text-2xl text-cyan-100/90 font-light tracking-wide mb-8">
                Ready to level up your tech skills? Let's connect! 🚀
              </p>
              
              {/* Tech Stats */}
              <div className="flex justify-center space-x-12 mt-12">
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <p className="text-cyan-100 font-bold text-lg">10K+ Students</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <p className="text-purple-100 font-bold text-lg">50+ Courses</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <p className="text-green-100 font-bold text-lg">95% Success Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className={`${themeClasses.cardBg} rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}>
              {/* Tech Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-2xl" />
              
              <div className="flex items-center mb-8 relative z-10">
                <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                  <Rocket className="h-8 w-8 text-white" />
                </div>
                <h2 className={`text-4xl font-black ${themeClasses.text} bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent`}>
                  Get In Touch
                </h2>
              </div>
              
              <div className="space-y-8 relative z-10">
                <div className="group flex items-start space-x-6 p-6 rounded-2xl hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-purple-500/10 transition-all duration-300 border border-transparent hover:border-cyan-500/30">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300">
                    <Phone className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className={`font-black ${themeClasses.text} mb-2 text-xl`}>Call Us</h3>
                    <p className={`${themeClasses.textSecondary} text-lg font-mono`}>0413-2240580</p>
                    <p className="text-cyan-400 text-sm mt-1">Available 9 AM - 6 PM</p>
                  </div>
                </div>

                <div className="group flex items-start space-x-6 p-6 rounded-2xl hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 transition-all duration-300 border border-transparent hover:border-purple-500/30">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300">
                    <Mail className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className={`font-black ${themeClasses.text} mb-2 text-xl`}>Email Us</h3>
                    <p className={`${themeClasses.textSecondary} text-lg font-mono`}>info@oceanacademy.in</p>
                    <p className="text-purple-400 text-sm mt-1">Quick response guaranteed</p>
                  </div>
                </div>

                <div className="group flex items-start space-x-6 p-6 rounded-2xl hover:bg-gradient-to-r hover:from-green-500/10 hover:to-cyan-500/10 transition-all duration-300 border border-transparent hover:border-green-500/30">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-green-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className={`font-black ${themeClasses.text} mb-2 text-xl`}>Visit Us</h3>
                    <p className={`${themeClasses.textSecondary} text-lg leading-relaxed`}>
                      No. 10, 2nd Floor, 45 Feet Road,<br />
                      Vengateswara Nagar, Near HDFC Bank,<br />
                      Saram, Puducherry-605013
                    </p>
                    <p className="text-green-400 text-sm mt-1">Modern tech campus</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Map */}
            <div className={`${themeClasses.cardBg} rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}>
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-green-500/20 to-cyan-500/20 rounded-full blur-2xl" />
              
              <h3 className={`text-3xl font-black ${themeClasses.text} mb-6 flex items-center relative z-10`}>
                <MapPin className="h-10 w-10 mr-3 text-green-500" />
                <span className="bg-gradient-to-r from-green-400 to-cyan-500 bg-clip-text text-transparent">
                  Our Location
                </span>
              </h3>
              
              <div className="w-full h-80 bg-gradient-to-br from-gray-800 via-cyan-900 to-purple-900 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 group-hover:from-cyan-500/30 group-hover:to-purple-500/30 transition-all duration-500" />
                
                {/* Tech Grid Overlay */}
                <div className="absolute inset-0 opacity-20">
                  <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
                    {Array.from({ length: 48 }).map((_, i) => (
                      <div key={i} className="border border-cyan-400/30" />
                    ))}
                  </div>
                </div>
                
                <div className="text-center relative z-10">
                  <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl animate-pulse">
                    <MapPin className="h-12 w-12 text-white" />
                  </div>
                  <p className={`${themeClasses.text} font-black text-2xl mb-3`}>Ocean Academy</p>
                  <p className={`${themeClasses.textSecondary} text-lg mb-4`}>Tech Education Hub</p>
                  <div className="flex justify-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                    <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Contact Form */}
          <div className={`${themeClasses.cardBg} rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}>
            {/* Tech Accent */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl" />
            
            <div className="flex items-center mb-8 relative z-10">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                <Terminal className="h-8 w-8 text-white" />
              </div>
              <h2 className={`text-4xl font-black ${themeClasses.text} bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent`}>
                Start Your Journey
              </h2>
            </div>
            
            <p className={`${themeClasses.textSecondary} mb-8 text-lg leading-relaxed relative z-10`}>
              Ready to dive into cutting-edge technology? Whether you're looking for training programs, consulting, or have technical questions - we're here to help you succeed! 🚀
            </p>

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="group">
                <label className={`block text-sm font-black ${themeClasses.text} mb-3 group-focus-within:text-cyan-400 transition-colors flex items-center`}>
                  <Code className="h-5 w-5 mr-2" />
                  What brings you here? *
                </label>
                <select
                  name="enquiryType"
                  value={formData.enquiryType}
                  onChange={handleInputChange}
                  className={`w-full px-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} rounded-2xl focus:ring-4 transition-all duration-300 text-lg font-medium shadow-lg hover:shadow-xl border-2`}
                  required
                >
                  <option value="">Choose your path...</option>
                  <option value="training">🎓 Training Programs</option>
                  <option value="consulting">💼 IT Consulting</option>
                  <option value="business">🚀 Business Partnership</option>
                  <option value="technical">🔧 Technical Support</option>
                  <option value="career">💡 Career Guidance</option>
                  <option value="other">🌟 Something Else</option>
                </select>
              </div>

              <div className="group">
                <label className={`block text-sm font-black ${themeClasses.text} mb-3 group-focus-within:text-cyan-400 transition-colors flex items-center`}>
                  <User className="h-5 w-5 mr-2" />
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`w-full pl-14 pr-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} ${errors.fullName ? 'border-red-400 ring-red-400/30' : 'border-2'} rounded-2xl focus:ring-4 transition-all duration-300 text-lg shadow-lg hover:shadow-xl`}
                    placeholder="Enter your awesome name"
                  />
                </div>
                {errors.fullName && <p className="text-red-400 text-sm mt-2 font-medium flex items-center"><Zap className="h-4 w-4 mr-1" />{errors.fullName}</p>}
              </div>

              <div className="group">
                <label className={`block text-sm font-black ${themeClasses.text} mb-3 group-focus-within:text-cyan-400 transition-colors flex items-center`}>
                  <Smartphone className="h-5 w-5 mr-2" />
                  Mobile Number *
                </label>
                <div className="relative">
                  <Smartphone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    className={`w-full pl-14 pr-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} ${errors.mobileNumber ? 'border-red-400 ring-red-400/30' : 'border-2'} rounded-2xl focus:ring-4 transition-all duration-300 text-lg shadow-lg hover:shadow-xl`}
                    placeholder="Your contact number"
                  />
                </div>
                {errors.mobileNumber && <p className="text-red-400 text-sm mt-2 font-medium flex items-center"><Zap className="h-4 w-4 mr-1" />{errors.mobileNumber}</p>}
              </div>

              <div className="group">
                <label className={`block text-sm font-black ${themeClasses.text} mb-3 group-focus-within:text-cyan-400 transition-colors flex items-center`}>
                  <Mail className="h-5 w-5 mr-2" />
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400 group-focus-within:text-cyan-400 transition-colors" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-14 pr-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} ${errors.email ? 'border-red-400 ring-red-400/30' : 'border-2'} rounded-2xl focus:ring-4 transition-all duration-300 text-lg shadow-lg hover:shadow-xl`}
                    placeholder="your.email@domain.com"
                  />
                </div>
                {errors.email && <p className="text-red-400 text-sm mt-2 font-medium flex items-center"><Zap className="h-4 w-4 mr-1" />{errors.email}</p>}
              </div>

              <div className="group">
                <label className={`block text-sm font-black ${themeClasses.text} mb-3 group-focus-within:text-cyan-400 transition-colors flex items-center`}>
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Your Message *
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 h-6 w-6 text-gray-400 group-focus-within:text-cyan-400 transition-colors" />
                  <textarea
                    name="query"
                    value={formData.query}
                    onChange={handleInputChange}
                    rows={5}
                    className={`w-full pl-14 pr-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} ${errors.query ? 'border-red-400 ring-red-400/30' : 'border-2'} rounded-2xl focus:ring-4 transition-all duration-300 text-lg resize-none shadow-lg hover:shadow-xl`}
                    placeholder="Tell us about your goals, questions, or how we can help you level up your tech skills..."
                  />
                </div>
                {errors.query && <p className="text-red-400 text-sm mt-2 font-medium flex items-center"><Zap className="h-4 w-4 mr-1" />{errors.query}</p>}
              </div>

              {/* Tech-Style Captcha */}
              <div className="group">
                <label className={`block text-sm font-black ${themeClasses.text} mb-3 flex items-center`}>
                  <Cpu className="h-5 w-5 mr-2" />
                  Security Check
                </label>
                <div className="flex items-center space-x-6">
                  <div className={`flex items-center space-x-4 ${darkMode ? 'bg-gray-700/50 border border-cyan-500/30' : 'bg-gradient-to-r from-cyan-50 to-purple-50 border border-cyan-300/50'} px-8 py-4 rounded-2xl shadow-lg`}>
                    <span className={`text-3xl font-black ${themeClasses.text} font-mono`}>{captcha.num1}</span>
                    <span className={`text-3xl font-black text-cyan-400`}>+</span>
                    <span className={`text-3xl font-black ${themeClasses.text} font-mono`}>{captcha.num2}</span>
                    <span className={`text-3xl font-black text-purple-400`}>=</span>
                  </div>
                  <input
                    type="number"
                    value={captcha.answer}
                    onChange={(e) => setCaptcha(prev => ({ ...prev, answer: e.target.value }))}
                    className={`w-28 px-4 py-4 ${themeClasses.input} ${themeClasses.inputFocus} rounded-2xl focus:ring-4 transition-all duration-300 text-2xl font-black text-center shadow-lg hover:shadow-xl border-2`}
                    placeholder="?"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-6 px-8 rounded-2xl font-black text-xl transition-all duration-300 flex items-center justify-center space-x-4 shadow-2xl relative overflow-hidden group ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : `${themeClasses.button} text-white hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1`
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                    <span>Processing...</span>
                    <Cpu className="h-6 w-6 animate-pulse" />
                  </>
                ) : (
                  <>
                    <Rocket className="h-7 w-7" />
                    <span>Launch Message</span>
                    <Sparkles className="h-6 w-6" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;