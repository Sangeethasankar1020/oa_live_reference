import React from 'react';
import { Star, ThumbsUp, Shield, CheckCircle } from 'lucide-react';
import ReviewCard from './ReviewCard';
import { reviews } from '../data/reviewsData';

const GoogleReviews: React.FC = () => {
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const totalReviews = reviews.length;
  
  const ratingDistribution = [
    { stars: 5, count: reviews.filter(r => r.rating === 5).length },
    { stars: 4, count: reviews.filter(r => r.rating === 4).length },
    { stars: 3, count: reviews.filter(r => r.rating === 3).length },
    { stars: 2, count: reviews.filter(r => r.rating === 2).length },
    { stars: 1, count: reviews.filter(r => r.rating === 1).length }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="w-6 h-6 text-green-600" />
            <span className="text-green-600 font-semibold">Google Reviews</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Real Reviews from Real Customers
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. See what our customers have to say about their experience
          </p>
        </div>

        {/* Rating Summary */}
        <div className="bg-gray-50 rounded-3xl p-8 mb-12 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Overall Rating */}
            <div className="text-center lg:border-r lg:border-gray-200">
              <div className="text-6xl font-bold text-gray-900 mb-2">
                {averageRating.toFixed(1)}
              </div>
              <div className="flex items-center justify-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(averageRating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-600">Based on {totalReviews} reviews</p>
            </div>

            {/* Rating Distribution */}
            <div className="lg:px-8">
              <h3 className="font-semibold text-gray-900 mb-4">Rating Distribution</h3>
              {ratingDistribution.map((rating) => (
                <div key={rating.stars} className="flex items-center space-x-3 mb-2">
                  <div className="flex items-center space-x-1 min-w-[60px]">
                    <span className="text-sm text-gray-600">{rating.stars}</span>
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${totalReviews > 0 ? (rating.count / totalReviews) * 100 : 0}%` 
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 min-w-[30px]">
                    {rating.count}
                  </span>
                </div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="lg:border-l lg:border-gray-200 lg:pl-8">
              <h3 className="font-semibold text-gray-900 mb-4">Trust & Safety</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-700">Verified Reviews</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-700">Google Verified</span>
                </div>
                <div className="flex items-center space-x-3">
                  <ThumbsUp className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-gray-700">98% Positive</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="relative">
              <ReviewCard
                name={review.name}
                role={review.role}
                company={review.company}
                rating={review.rating}
                review={review.review}
                avatar={review.avatar}
                date={review.date}
              />
              {review.verified && (
                <div className="absolute top-4 right-4">
                  <div className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3" />
                    <span>Verified</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Join Our Success Stories?</h3>
            <p className="text-blue-100 mb-6">
              Experience the difference that thousands of customers have discovered
            </p>
            <button className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors duration-300">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;