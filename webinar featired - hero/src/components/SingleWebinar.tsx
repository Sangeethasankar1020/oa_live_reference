import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, Users, Star, Play, CheckCircle, Gift, Trophy, Zap } from 'lucide-react';
import { WebinarData, RegistrationForm } from '../types/webinar';

interface SingleWebinarProps {
  webinar: WebinarData;
  onBack: () => void;
}

const SingleWebinar: React.FC<SingleWebinarProps> = ({ webinar, onBack }) => {
  const [form, setForm] = useState<RegistrationForm>({
    name: '',
    email: '',
    phone: '',
    experience: 'beginner'
  });
  const [isRegistered, setIsRegistered] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2025-01-25T10:00:00').getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistered(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const benefits = [
    { icon: Trophy, title: 'Industry Insights', description: 'Learn from real-world case studies' },
    { icon: Zap, title: 'Hands-on Practice', description: 'Code along with live examples' },
    { icon: Gift, title: 'Free Resources', description: 'Get exclusive materials worth ₹5,000' },
    { icon: CheckCircle, title: 'Certificate', description: 'Completion certificate included' }
  ];

  if (isRegistered) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12">
            <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Registration Successful! 🎉
            </h1>
            
            <p className="text-lg text-gray-600 mb-8">
              Welcome aboard, {form.name}! You're all set for the webinar.
            </p>
            
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-2">What's Next?</h3>
              <ul className="text-left space-y-2 text-gray-600">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Check your email for the webinar link</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Add the event to your calendar</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Join our WhatsApp group for updates</span>
                </li>
              </ul>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Back to Home
              </button>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all">
                Join WhatsApp Group
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">OA</span>
              </div>
              <span className="font-semibold text-gray-900">Ocean Academy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Countdown Banner */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-8 text-sm sm:text-base">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold">{timeLeft.days.toString().padStart(2, '0')}</span>
              <span>Days</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</span>
              <span>Hours</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</span>
              <span>Minutes</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</span>
              <span>Seconds</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Webinar Details */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-2 text-orange-600 mb-4">
                <Play className="w-5 h-5" />
                <span className="text-sm font-medium">FREE MASTERCLASS</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                {webinar.title}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                {webinar.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {webinar.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center space-x-3 text-gray-700">
                <Calendar className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-medium">Date & Time</div>
                  <div className="text-sm text-gray-500">{webinar.date} • {webinar.time}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Clock className="w-5 h-5 text-green-600" />
                <div>
                  <div className="font-medium">Duration</div>
                  <div className="text-sm text-gray-500">{webinar.duration}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Users className="w-5 h-5 text-purple-600" />
                <div>
                  <div className="font-medium">Registered</div>
                  <div className="text-sm text-gray-500">{webinar.registeredCount} students</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Star className="w-5 h-5 text-yellow-500" />
                <div>
                  <div className="font-medium">Rating</div>
                  <div className="text-sm text-gray-500">4.9/5 (2,431 reviews)</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">What You'll Learn</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <benefit.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{benefit.title}</h4>
                      <p className="text-sm text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <img
                src={webinar.instructorImage}
                alt={webinar.instructor}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-gray-900">Instructor: {webinar.instructor}</h4>
                <p className="text-gray-600 text-sm">Senior Software Engineer at Google</p>
                <div className="flex items-center space-x-1 mt-1">
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <span className="text-sm text-gray-600 ml-1">5.0 • 15+ years experience</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Registration Form */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white text-center">
                <h2 className="text-2xl font-bold mb-2">Reserve Your Seat</h2>
                <p className="text-blue-100">100% Free • Limited Seats Available</p>
                <div className="mt-4 bg-white/20 rounded-lg p-3">
                  <div className="flex justify-between items-center text-sm">
                    <span>Seats filled:</span>
                    <span className="font-semibold">{webinar.registeredCount}/{webinar.maxCapacity}</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                    <div 
                      className="bg-yellow-400 h-2 rounded-full" 
                      style={{ width: `${(webinar.registeredCount / webinar.maxCapacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                    Experience Level
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    value={form.experience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Register for FREE</span>
                </button>

                <div className="text-center text-xs text-gray-500">
                  By registering, you agree to our Terms of Service and Privacy Policy
                </div>
              </form>
            </div>

            {/* Social Proof */}
            <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="text-center">
                <div className="flex justify-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 font-medium">Rated 4.9/5 by 2,431+ students</p>
                <p className="text-gray-500 text-sm mt-2">
                  "This webinar changed my career path completely!" - Sarah K.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleWebinar;