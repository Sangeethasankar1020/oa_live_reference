import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, Star, ArrowRight, Zap, Play } from 'lucide-react';

interface Webinar {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  instructors: Array<{
    name: string;
    image: string;
    title: string;
    experience: string;
    expertise: string;
  }>;
  rating: number;
  attendees: number;
  price: string;
  category: string;
  image: string;
  isFeatured: boolean;
  isLive: boolean;
}

interface WebinarCardProps {
  webinar: Webinar;
  featured: boolean;
}

const WebinarCard: React.FC<WebinarCardProps> = ({ webinar, featured }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group ${
      featured ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
    }`}>
      {/* Image Header */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={webinar.image} 
          alt={webinar.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        {/* Status Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {webinar.isLive && (
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
              LIVE
            </span>
          )}
          {featured && (
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
              <Zap className="w-3 h-3 mr-1" />
              FEATURED
            </span>
          )}
          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            {webinar.price}
          </span>
        </div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
            <Play className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Bottom Gradient Info */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
              <Calendar className="w-4 h-4 mr-1" />
              <span>{formatDate(webinar.date)}</span>
            </div>
            <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
              <Clock className="w-4 h-4 mr-1" />
              <span>{webinar.time}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
              {webinar.title}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
              {webinar.description}
            </p>
          </div>
        </div>

        {/* Instructor Info */}
        <div className="mb-4">
          {webinar.instructors.length === 1 ? (
            <div className="flex items-center space-x-3">
              <img 
                src={webinar.instructors[0].image} 
                alt={webinar.instructors[0].name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{webinar.instructors[0].name}</p>
                <div className="flex items-center space-x-3 text-xs text-gray-500">
                  <div className="flex items-center">
                    <Star className="w-3 h-3 text-yellow-400 mr-1" />
                    <span>{webinar.rating}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-3 h-3 mr-1" />
                    <span>{webinar.attendees}+ enrolled</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex -space-x-2">
                  {webinar.instructors.slice(0, 3).map((instructor, index) => (
                    <img
                      key={index}
                      src={instructor.image}
                      alt={instructor.name}
                      className="w-8 h-8 rounded-full object-cover border-2 border-white"
                    />
                  ))}
                  {webinar.instructors.length > 3 && (
                    <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600">
                      +{webinar.instructors.length - 3}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">
                    {webinar.instructors.length} Expert Instructors
                  </p>
                  <div className="flex items-center space-x-3 text-xs text-gray-500">
                    <div className="flex items-center">
                      <Star className="w-3 h-3 text-yellow-400 mr-1" />
                      <span>{webinar.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-3 h-3 mr-1" />
                      <span>{webinar.attendees}+ enrolled</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Duration */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            Duration: {webinar.duration}
          </span>
          <div className="flex items-center text-green-600 font-semibold text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Free Registration
          </div>
        </div>

        {/* CTA Button */}
        <Link 
          to={`/webinar/${webinar.id}`}
          className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:from-blue-700 hover:to-teal-700 transition-all duration-300 group"
        >
          <span>Join Free Webinar</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </div>
  );
};

export default WebinarCard;