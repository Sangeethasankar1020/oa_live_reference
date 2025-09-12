import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  Play, 
  Star,
  ArrowRight,
  Mail,
  Phone,
  User,
  BookOpen,
  Code,
  Lightbulb,
  Target,
  Award,
  Zap
} from 'lucide-react';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const WebinarLandingPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: ''
  });
  const [countdown, setCountdown] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Countdown to Dec 15, 2024 10:00 AM
    const targetDate = new Date('2024-12-15T10:00:00').getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      
      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Registration submitted:', formData);
    // Handle form submission
  };

  const learningPoints = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "App building basics for development process",
      description: "Master the fundamentals of mobile app development"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Generate app ideas with AI input",
      description: "Learn how AI can spark innovative app concepts"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Learn what to do before starting an project",
      description: "Essential planning strategies for successful projects"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "How to start without any experience",
      description: "Step-by-step guide for complete beginners"
    }
  ];

  const agendaItems = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "App building basics for development process",
      duration: "15 mins",
      description: "Understanding the core principles and methodologies"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "App building basics for marketing and promotion",
      duration: "20 mins", 
      description: "Effective strategies to promote your app"
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "App building basics for testing and deployment",
      duration: "18 mins",
      description: "Quality assurance and launch preparation"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "How to know market segment/Validation of idea",
      duration: "12 mins",
      description: "Market research and idea validation techniques"
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: "How to have successful mobile development",
      duration: "15 mins",
      description: "Best practices for sustainable app development"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Back</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">OA</span>
              </div>
              <span className="font-semibold text-blue-600">ocean academy</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Section */}
            <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-lg inline-block text-sm font-medium mb-6">
                🔥 Free Masterclass
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                AI in App Building: The Hack Every College Student Needs to Know
              </h1>
              
              <p className="text-gray-600 text-lg mb-8">
                Unlock the secret AI-powered strategies that industry leaders use to build groundbreaking apps in record time
              </p>

              {/* Event Details */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="font-semibold text-gray-900">Dec 15 2024</p>
                    <p className="text-gray-600 text-sm">Monday</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm">
                  <Clock className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="font-semibold text-gray-900">10:00 AM</p>
                    <p className="text-gray-600 text-sm">1 Hours</p>
                  </div>
                </div>
              </div>

              {/* Featured Image */}
              <div className="relative rounded-xl overflow-hidden mb-8 shadow-lg">
                <img 
                  src="https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="App Development Workspace"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <button className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4 hover:bg-opacity-30 transition-all duration-300 transform hover:scale-110">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Webinar Starts in</h3>
                <div className="grid grid-cols-4 gap-4 text-center">
                  {[
                    { label: 'Days', value: countdown.days },
                    { label: 'Hours', value: countdown.hours },
                    { label: 'Min', value: countdown.minutes },
                    { label: 'Sec', value: countdown.seconds }
                  ].map((item, index) => (
                    <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{item.value}</div>
                      <div className="text-sm text-gray-600">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* What You'll Learn */}
            <div className={`transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <div className="flex items-center space-x-2 mb-6">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <h2 className="text-2xl font-bold text-gray-900">What you'll learn</h2>
                </div>
                
                <div className="space-y-4">
                  {learningPoints.map((point, index) => (
                    <div 
                      key={index} 
                      className="group flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-all duration-300 cursor-pointer"
                    >
                      <div className="flex-shrink-0 p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors duration-300">
                        <div className="text-green-600 group-hover:scale-110 transition-transform duration-300">
                          {point.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{point.title}</h3>
                        <p className="text-gray-600 text-sm">{point.description}</p>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Webinar Agenda */}
            <div className={`transform transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <div className="flex items-center space-x-2 mb-6">
                  <BookOpen className="w-6 h-6 text-orange-500" />
                  <h2 className="text-2xl font-bold text-gray-900">Webinar Agenda</h2>
                </div>
                
                <div className="space-y-4">
                  {agendaItems.map((item, index) => (
                    <div 
                      key={index} 
                      className="group flex items-center space-x-4 p-4 rounded-lg border border-gray-100 hover:border-orange-200 hover:bg-orange-50 transition-all duration-300"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-semibold text-sm group-hover:bg-orange-200 transition-colors duration-300">
                        {index + 1}
                      </div>
                      <div className="flex-shrink-0 p-2 bg-gray-100 rounded-lg group-hover:bg-orange-100 transition-colors duration-300">
                        <div className="text-gray-600 group-hover:text-orange-600 transition-colors duration-300">
                          {item.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-gray-900">{item.title}</h3>
                          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded group-hover:bg-orange-100 group-hover:text-orange-600 transition-all duration-300">
                            {item.duration}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Meet Your Instructors */}
            <div className={`transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <div className="flex items-center space-x-2 mb-6">
                  <Users className="w-6 h-6 text-blue-500" />
                  <h2 className="text-2xl font-bold text-gray-900">Meet Your Instructors</h2>
                </div>
                
                <div className="flex items-center space-x-6">
                  <img 
                    src="https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150" 
                    alt="David Johnson"
                    className="w-20 h-20 rounded-full object-cover shadow-md"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">David Johnson</h3>
                    <p className="text-blue-600 font-medium mb-2">Senior AI Developer & App Building Expert</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>4.9 Rating</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>50K+ Students</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Award className="w-4 h-4" />
                        <span>10+ Years Experience</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Registration Form */}
          <div className="lg:col-span-1">
            <div className={`sticky top-8 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              {/* CTA Banner */}
              <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-6 rounded-t-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium opacity-90">🔥 Limited Seats</span>
                  <span className="text-sm font-medium opacity-90">87% Full</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Secure Your Spot Now!</h3>
                <p className="text-sm opacity-90">
                  Join 2,340+ students who've upgraded their app development skills
                </p>
              </div>

              {/* Registration Form */}
              <div className="bg-white p-6 rounded-b-xl shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="mobileNumber" className="block text-sm font-medium text-gray-700 mb-1">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="tel"
                        id="mobileNumber"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleInputChange}
                        placeholder="Enter your mobile number"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                  >
                    <span>Register For Free</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Free Access</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>No Spam</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Secure</span>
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
};

export default WebinarLandingPage;