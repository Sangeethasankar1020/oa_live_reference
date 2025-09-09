import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Send, User, MessageSquare, Smartphone, Moon, Sun, Star, Sparkles } from 'lucide-react';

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
  const [darkMode, setDarkMode] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    enquiryType: '',
    fullName: '',
    mobileNumber: '',
    email: '',
    query: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [captcha, setCaptcha] = useState({ num1: 6, num2: 8, answer: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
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
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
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
    }, 3000);
  };

  const themeClasses = {
    bg: darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100',
    cardBg: darkMode ? 'bg-gray-800/90 backdrop-blur-xl border border-gray-700/50' : 'bg-white/80 backdrop-blur-xl border border-white/20',
    text: darkMode ? 'text-gray-100' : 'text-gray-900',
    textSecondary: darkMode ? 'text-gray-300' : 'text-gray-600',
    input: darkMode ? 'bg-gray-700/50 border-gray-600 text-gray-100 placeholder-gray-400' : 'bg-white/50 border-gray-200 text-gray-900 placeholder-gray-500',
    inputFocus: darkMode ? 'focus:border-purple-400 focus:ring-purple-400/20' : 'focus:border-blue-500 focus:ring-blue-500/20',
    button: darkMode ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
  };

  if (submitted) {
    return (
      <div className={`min-h-screen ${themeClasses.bg} flex items-center justify-center p-4 transition-all duration-500`}>
        <div className={`${themeClasses.cardBg} rounded-3xl shadow-2xl p-8 max-w-md w-full text-center transform animate-pulse`}>
          <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <Send className="h-10 w-10 text-white" />
          </div>
          <h2 className={`text-3xl font-bold ${themeClasses.text} mb-3`}>Thank You!</h2>
          <p className={`${themeClasses.textSecondary} mb-6`}>Your message has been sent successfully. We'll get back to you soon.</p>
          <div className="flex justify-center space-x-1">
            {[...Array(3)].map((_, i) => (
              <div key={i} className={`w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 animate-pulse`} style={{ animationDelay: `${i * 0.2}s` }}></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${themeClasses.bg} transition-all duration-500 relative overflow-hidden`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-400/10 to-purple-400/10 blur-3xl animate-pulse"
          style={{
            left: mousePosition.x / 10,
            top: mousePosition.y / 10,
            transform: 'translate(-50%, -50%)'
          }}
        />
        <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-gradient-to-r from-pink-400/20 to-yellow-400/20 blur-2xl animate-bounce" />
        <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-gradient-to-r from-green-400/20 to-blue-400/20 blur-2xl animate-pulse" />
      </div>

      {/* Theme Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full ${themeClasses.cardBg} shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300`}
      >
        {darkMode ? <Sun className="h-6 w-6 text-yellow-400" /> : <Moon className="h-6 w-6 text-gray-600" />}
      </button>

      {/* Header */}
      <div className="relative">
        <div className={`${darkMode ? 'bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900' : 'bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900'} overflow-hidden`}>
          <div className="absolute inset-0">
            {/* Floating Elements */}
            <div className="absolute top-8 left-12 w-16 h-16 border-4 border-yellow-400/60 rounded-full animate-spin-slow" />
            <div className="absolute top-12 right-16 w-12 h-12 border-4 border-pink-400/60 rounded-full animate-bounce" />
            <div className="absolute top-20 left-32 w-20 h-20 border-4 border-green-400/40 rounded-full animate-pulse" />
            <div className="absolute top-16 right-32 w-14 h-14 border-4 border-blue-400/50 rounded-full animate-spin-slow" />
            
            {/* Sparkle Effects */}
            <Sparkles className="absolute top-24 left-1/4 h-8 w-8 text-yellow-300/70 animate-pulse" />
            <Star className="absolute top-32 right-1/4 h-6 w-6 text-pink-300/70 animate-bounce" />
            <Sparkles className="absolute top-40 left-3/4 h-10 w-10 text-blue-300/70 animate-pulse" />
          </div>
          
          <div className="relative py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-purple-200 tracking-wider mb-4 animate-fade-in">
                CONTACT US
              </h1>
              <p className="text-xl text-blue-100/80 font-light tracking-wide">
                Let's connect and create something amazing together
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information & Map */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className={`${themeClasses.cardBg} rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-300`}>
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h2 className={`text-3xl font-bold ${themeClasses.text}`}>Get In Touch</h2>
              </div>
              
              <div className="space-y-8">
                <div className="group flex items-start space-x-6 p-4 rounded-2xl hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 transition-all duration-300">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                    <Phone className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className={`font-bold ${themeClasses.text} mb-2 text-lg`}>Phone</h3>
                    <p className={`${themeClasses.textSecondary} text-lg`}>0413-2240580</p>
                  </div>
                </div>

                <div className="group flex items-start space-x-6 p-4 rounded-2xl hover:bg-gradient-to-r hover:from-green-50/50 hover:to-emerald-50/50 transition-all duration-300">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                    <Mail className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className={`font-bold ${themeClasses.text} mb-2 text-lg`}>Email</h3>
                    <p className={`${themeClasses.textSecondary} text-lg`}>info@oceanacademy.in</p>
                  </div>
                </div>

                <div className="group flex items-start space-x-6 p-4 rounded-2xl hover:bg-gradient-to-r hover:from-purple-50/50 hover:to-pink-50/50 transition-all duration-300">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                    <MapPin className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className={`font-bold ${themeClasses.text} mb-2 text-lg`}>Address</h3>
                    <p className={`${themeClasses.textSecondary} text-lg leading-relaxed`}>
                      No. 10, 2nd Floor, 45 Feet Road,<br />
                      Vengateswara Nagar, Near HDFC Bank,<br />
                      Saram, Puducherry-605013
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Map */}
            <div className={`${themeClasses.cardBg} rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-300`}>
              <h3 className={`text-2xl font-bold ${themeClasses.text} mb-6 flex items-center`}>
                <MapPin className="h-8 w-8 mr-3 text-purple-500" />
                Find Us
              </h3>
              <div className="w-full h-80 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 group-hover:from-blue-400/30 group-hover:to-purple-400/30 transition-all duration-500" />
                <div className="text-center relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl animate-bounce">
                    <MapPin className="h-10 w-10 text-white" />
                  </div>
                  <p className={`${themeClasses.text} font-bold text-xl mb-2`}>Ocean Academy Location</p>
                  <p className={`${themeClasses.textSecondary} text-sm`}>Interactive map integration ready</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Contact Form */}
          <div className={`${themeClasses.cardBg} rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-300`}>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mr-4">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <h2 className={`text-3xl font-bold ${themeClasses.text}`}>Contact Form</h2>
            </div>
            
            <p className={`${themeClasses.textSecondary} mb-8 text-lg leading-relaxed`}>
              For technical suggestions, more information on training and IT consulting, or business-related enquiries, please connect with us by filling out the form below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="group">
                <label className={`block text-sm font-bold ${themeClasses.text} mb-3 group-focus-within:text-purple-500 transition-colors`}>
                  This Enquiry is for *
                </label>
                <select
                  name="enquiryType"
                  value={formData.enquiryType}
                  onChange={handleInputChange}
                  className={`w-full px-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} rounded-2xl focus:ring-4 transition-all duration-300 text-lg font-medium shadow-lg hover:shadow-xl`}
                  required
                >
                  <option value="">Select Enquiry Type</option>
                  <option value="training">Training Programs</option>
                  <option value="consulting">IT Consulting</option>
                  <option value="business">Business Enquiry</option>
                  <option value="technical">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="group">
                <label className={`block text-sm font-bold ${themeClasses.text} mb-3 group-focus-within:text-purple-500 transition-colors`}>
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`w-full pl-14 pr-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} ${errors.fullName ? 'border-red-400 ring-red-400/20' : ''} rounded-2xl focus:ring-4 transition-all duration-300 text-lg shadow-lg hover:shadow-xl`}
                    placeholder="Enter Your Full Name"
                  />
                </div>
                {errors.fullName && <p className="text-red-400 text-sm mt-2 font-medium">{errors.fullName}</p>}
              </div>

              <div className="group">
                <label className={`block text-sm font-bold ${themeClasses.text} mb-3 group-focus-within:text-purple-500 transition-colors`}>
                  Mobile Number *
                </label>
                <div className="relative">
                  <Smartphone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    className={`w-full pl-14 pr-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} ${errors.mobileNumber ? 'border-red-400 ring-red-400/20' : ''} rounded-2xl focus:ring-4 transition-all duration-300 text-lg shadow-lg hover:shadow-xl`}
                    placeholder="Enter Your Phone Number"
                  />
                </div>
                {errors.mobileNumber && <p className="text-red-400 text-sm mt-2 font-medium">{errors.mobileNumber}</p>}
              </div>

              <div className="group">
                <label className={`block text-sm font-bold ${themeClasses.text} mb-3 group-focus-within:text-purple-500 transition-colors`}>
                  E-mail *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-14 pr-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} ${errors.email ? 'border-red-400 ring-red-400/20' : ''} rounded-2xl focus:ring-4 transition-all duration-300 text-lg shadow-lg hover:shadow-xl`}
                    placeholder="Enter Your Email"
                  />
                </div>
                {errors.email && <p className="text-red-400 text-sm mt-2 font-medium">{errors.email}</p>}
              </div>

              <div className="group">
                <label className={`block text-sm font-bold ${themeClasses.text} mb-3 group-focus-within:text-purple-500 transition-colors`}>
                  Query *
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 h-6 w-6 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  <textarea
                    name="query"
                    value={formData.query}
                    onChange={handleInputChange}
                    rows={5}
                    className={`w-full pl-14 pr-6 py-4 ${themeClasses.input} ${themeClasses.inputFocus} ${errors.query ? 'border-red-400 ring-red-400/20' : ''} rounded-2xl focus:ring-4 transition-all duration-300 text-lg resize-none shadow-lg hover:shadow-xl`}
                    placeholder="Enter Your Query"
                  />
                </div>
                {errors.query && <p className="text-red-400 text-sm mt-2 font-medium">{errors.query}</p>}
              </div>

              {/* Enhanced Captcha */}
              <div className="group">
                <label className={`block text-sm font-bold ${themeClasses.text} mb-3`}>
                  Verification
                </label>
                <div className="flex items-center space-x-6">
                  <div className={`flex items-center space-x-3 ${darkMode ? 'bg-gray-700/50' : 'bg-gradient-to-r from-blue-50 to-purple-50'} px-6 py-4 rounded-2xl shadow-lg`}>
                    <span className={`text-2xl font-black ${themeClasses.text}`}>{captcha.num1}</span>
                    <span className={`text-2xl font-black ${themeClasses.text}`}>+</span>
                    <span className={`text-2xl font-black ${themeClasses.text}`}>{captcha.num2}</span>
                    <span className={`text-2xl font-black ${themeClasses.text}`}>=</span>
                  </div>
                  <input
                    type="number"
                    value={captcha.answer}
                    onChange={(e) => setCaptcha(prev => ({ ...prev, answer: e.target.value }))}
                    className={`w-24 px-4 py-4 ${themeClasses.input} ${themeClasses.inputFocus} rounded-2xl focus:ring-4 transition-all duration-300 text-xl font-bold text-center shadow-lg hover:shadow-xl`}
                    placeholder="?"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-5 px-8 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-3 shadow-2xl ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : `${themeClasses.button} text-white hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1`
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-6 w-6" />
                    <span>Submit Message</span>
                    <Sparkles className="h-5 w-5" />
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