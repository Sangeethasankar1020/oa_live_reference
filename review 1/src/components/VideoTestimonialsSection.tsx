import React from 'react';
import { Play, Eye, Clock } from 'lucide-react';
import VideoTestimonial from './VideoTestimonial';
import { videoTestimonials } from '../data/reviewsData';

const VideoTestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Play className="w-6 h-6 text-red-600" />
            <span className="text-red-600 font-semibold">Video Stories</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Hear Their Stories in Their Own Words
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Watch authentic video testimonials from our customers sharing their success stories and experiences
          </p>
        </div>

        {/* Stats Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Play className="w-5 h-5 text-red-600" />
                <span className="text-2xl font-bold text-gray-900">150+</span>
              </div>
              <p className="text-gray-600">Video Testimonials</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Eye className="w-5 h-5 text-blue-600" />
                <span className="text-2xl font-bold text-gray-900">2.5M+</span>
              </div>
              <p className="text-gray-600">Total Views</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Clock className="w-5 h-5 text-green-600" />
                <span className="text-2xl font-bold text-gray-900">2:15</span>
              </div>
              <p className="text-gray-600">Average Duration</p>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {videoTestimonials.map((testimonial) => (
            <VideoTestimonial
              key={testimonial.id}
              name={testimonial.name}
              role={testimonial.role}
              company={testimonial.company}
              thumbnail={testimonial.thumbnail}
              videoUrl={testimonial.videoUrl}
              duration={testimonial.duration}
              previewText={testimonial.previewText}
              impact={testimonial.impact}
            />
          ))}
        </div>

        {/* Featured Video Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3153201/pexels-photo-3153201.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Featured testimonial"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <button className="bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-6 transform hover:scale-110 transition-all duration-300 shadow-lg">
                  <Play className="w-12 h-12 text-red-600 ml-2" />
                </button>
              </div>
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded">
                <span className="text-sm">5:42</span>
              </div>
            </div>
            <div className="p-12 flex flex-col justify-center">
              <div className="mb-6">
                <div className="bg-yellow-100 text-yellow-800 text-sm font-medium px-3 py-1 rounded-full inline-block mb-4">
                  ⭐ Most Watched Success Story
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  "This Changed Everything for Our Business"
                </h3>
                <div className="space-y-4 mb-6">
                  <p className="text-lg text-gray-700 leading-relaxed font-medium italic">
                    "I was skeptical at first, but within 3 months we saw results that seemed impossible. 
                    Our revenue jumped from $50K to $300K monthly, and we had to hire 15 new employees just to keep up with demand."
                  </p>
                  <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-lg p-4">
                    <p className="font-semibold text-gray-800 flex items-center">
                      <span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
                      🎯 500% Revenue Growth in 18 Months
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <img
                  src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200"
                  alt="Maria Santos"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">Maria Santos</h4>
                  <p className="text-gray-600">CEO at TechInnovate</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Eye className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">25,840 views</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm text-green-600 font-medium">98% found this helpful</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonialsSection;