import React from 'react';
import { Star, Quote } from 'lucide-react';

interface ReviewCardProps {
  name: string;
  role: string;
  company: string;
  rating: number;
  review: string;
  avatar: string;
  date: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  name,
  role,
  company,
  rating,
  review,
  avatar,
  date
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-blue-200 group">
      <div className="flex items-start space-x-4">
        <img
          src={avatar}
          alt={name}
          className="w-14 h-14 rounded-full object-cover border-2 border-gray-100 group-hover:border-blue-200 transition-colors duration-300"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{name}</h3>
              <p className="text-sm text-gray-600">{role} at {company}</p>
            </div>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < rating
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <div className="relative">
            <Quote className="absolute -top-2 -left-1 w-6 h-6 text-blue-200 opacity-50" />
            <p className="text-gray-700 leading-relaxed pl-5">{review}</p>
          </div>
          
          <p className="text-xs text-gray-500 mt-4">{date}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;