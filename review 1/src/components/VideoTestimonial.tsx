import React, { useState } from 'react';
import { Play, Pause, Quote } from 'lucide-react';

interface VideoTestimonialProps {
  name: string;
  role: string;
  company: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  previewText: string;
  impact: string;
}

const VideoTestimonial: React.FC<VideoTestimonialProps> = ({
  name,
  role,
  company,
  thumbnail,
  videoUrl,
  duration,
  previewText,
  impact
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative">
        <img
          src={thumbnail}
          alt={`${name} testimonial`}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300" />
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={handlePlay}
            className="bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-4 transform hover:scale-110 transition-all duration-300 shadow-lg"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-blue-600" />
            ) : (
              <Play className="w-8 h-8 text-blue-600 ml-1" />
            )}
          </button>
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-black bg-opacity-70 text-white text-sm px-2 py-1 rounded">
            {duration}
          </span>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <div className="relative">
          <Quote className="absolute -top-1 -left-1 w-5 h-5 text-blue-200 opacity-60" />
          <p className="text-gray-700 font-medium leading-relaxed pl-4 italic">
            "{previewText}"
          </p>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-3">
          <p className="text-sm font-semibold text-gray-800 flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            {impact}
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{name}</h3>
            <p className="text-gray-600">{role} at {company}</p>
          </div>
          <button 
            onClick={handlePlay}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1 transition-colors duration-200"
          >
            <Play className="w-4 h-4" />
            <span>Watch Story</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoTestimonial;