import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, Clock, Users, Star, Play, CheckCircle, User, Award, Target } from 'lucide-react';
import CountdownTimer from '../components/CountdownTimer';
import RegistrationForm from '../components/RegistrationForm';

const SingleWebinar: React.FC = () => {
  const { id } = useParams();
  const [isRegistered, setIsRegistered] = useState(false);

  const webinar = {
    id: '1',
    title: 'AI in App Building: The Hack Every College Student Needs to Know',
    description: 'Master the art of building intelligent applications using cutting-edge AI technologies',
    date: '2024-12-31',
    time: '10:00 AM',
    duration: '2 hours',
    instructors: [
      {
        name: 'Dr. Sarah Johnson',
        image: 'https://images.pexels.com/photos/3182796/pexels-photo-3182796.jpeg?auto=compress&cs=tinysrgb&w=300',
        title: 'Senior AI Developer & Tech Educator',
        experience: '10+ Years Experience',
        expertise: 'AI/ML, Mobile Development'
      },
      {
        name: 'Prof. Michael Chen',
        image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300',
        title: 'Full-Stack Developer & Startup Mentor',
        experience: '8+ Years Experience',
        expertise: 'React Native, Node.js'
      }
    ],
    rating: 4.9,
    attendees: 1247,
    price: 'Free',
    agenda: [
      'Introduction to AI in Mobile Development',
      'Popular AI Frameworks and Tools',
      'Building Your First AI-Powered App',
      'Deployment and Best Practices',
      'Q&A Session'
    ],
    benefits: [
      'Learn industry-standard AI development practices',
      'Build a complete AI application during the session',
      'Get access to exclusive resources and templates',
      'Network with fellow developers and students'
    ]
  };

  const targetDate = new Date('2024-12-31T10:00:00').getTime();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white opacity-10 rounded-full animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-teal-300 opacity-20 rounded-full animate-bounce delay-300"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-300 opacity-15 rounded-full animate-pulse delay-700"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
              <Star className="w-5 h-5 text-yellow-300 mr-2" />
              <span className="text-sm font-medium">Free Masterclass</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {webinar.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              {webinar.description}
            </p>

            <div className="flex flex-wrap justify-center items-center gap-6 mb-8 text-lg">
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <Calendar className="w-5 h-5 mr-2" />
                <span>Dec 31, 2024</span>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <Clock className="w-5 h-5 mr-2" />
                <span>{webinar.time}</span>
              </div>
              <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <Users className="w-5 h-5 mr-2" />
                <span>{webinar.attendees}+ Registered</span>
              </div>
            </div>
          </div>

          <CountdownTimer targetDate={targetDate} />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* What You'll Learn */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
                <Target className="w-8 h-8 text-blue-600 mr-3" />
                What You'll Learn
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {webinar.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Agenda */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
                <Play className="w-8 h-8 text-blue-600 mr-3" />
                Webinar Agenda
              </h2>
              <div className="space-y-4">
                {webinar.agenda.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 border-l-4 border-blue-500 bg-gray-50 rounded-r-lg hover:bg-blue-50 transition-colors">
                    <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
                <User className="w-8 h-8 text-blue-600 mr-3" />
                Meet Your {webinar.instructors.length > 1 ? 'Instructors' : 'Instructor'}
              </h2>
              <div className="space-y-8">
                {webinar.instructors.map((instructor, index) => (
                  <div key={index} className={`flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6 ${
                    index > 0 ? 'pt-8 border-t border-gray-200' : ''
                  }`}>
                    <div className="relative">
                      <img
                        src={instructor.image}
                        alt={instructor.name}
                        className="w-24 h-24 rounded-full object-cover shadow-lg"
                      />
                      {webinar.instructors.length > 1 && (
                        <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                      )}
                    </div>
                    <div className="text-center md:text-left flex-1">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">{instructor.name}</h3>
                      <p className="text-gray-600 mb-2">{instructor.title}</p>
                      <p className="text-sm text-blue-600 font-medium mb-4">{instructor.expertise}</p>
                      <div className="flex items-center justify-center md:justify-start space-x-4 text-sm">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          <span>{webinar.rating}/5.0</span>
                        </div>
                        <div className="flex items-center">
                          <Award className="w-4 h-4 text-blue-600 mr-1" />
                          <span>{instructor.experience}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Registration */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <RegistrationForm
                webinarTitle={webinar.title}
                onRegistrationComplete={() => setIsRegistered(true)}
                isRegistered={isRegistered}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleWebinar;