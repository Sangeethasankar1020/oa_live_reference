import React from 'react';
import { Star, Play, ThumbsUp, Users, Award, ExternalLink } from 'lucide-react';

const ReviewPage = () => {
  const videoReviews = [
    {
      id: 1,
      title: "Amazing transformation in just 3 months",
      author: "Sarah Johnson",
      role: "Marketing Manager",
      thumbnail: "https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg?auto=compress&cs=tinysrgb&w=400",
      duration: "2:30",
      rating: 5
    },
    {
      id: 2,
      title: "Professional growth beyond expectations",
      author: "Michael Chen",
      role: "Software Developer",
      thumbnail: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400",
      duration: "3:15",
      rating: 5
    },
    {
      id: 3,
      title: "Life-changing experience with excellent support",
      author: "Emily Rodriguez",
      role: "Data Analyst",
      thumbnail: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400",
      duration: "2:45",
      rating: 5
    }
  ];

  const googleReviews = [
    {
      id: 1,
      author: "David Thompson",
      rating: 5,
      date: "2 weeks ago",
      text: "Exceptional service and results! The team went above and beyond to deliver exactly what we needed. Highly recommended for anyone looking for quality and professionalism.",
      verified: true
    },
    {
      id: 2,
      author: "Lisa Park",
      rating: 5,
      date: "1 month ago",
      text: "Outstanding experience from start to finish. The attention to detail and customer service is unmatched. Will definitely be using their services again.",
      verified: true
    },
    {
      id: 3,
      author: "James Wilson",
      rating: 5,
      date: "3 weeks ago",
      text: "Incredible value and exceptional quality. The team is knowledgeable, responsive, and truly cares about their clients' success. Five stars all the way!",
      verified: true
    },
    {
      id: 4,
      author: "Maria Garcia",
      rating: 5,
      date: "1 week ago",
      text: "Professional, efficient, and results-driven. They exceeded our expectations and delivered on time. The best investment we've made for our business growth.",
      verified: true
    }
  ];

  const stats = [
    { label: "Happy Clients", value: "2,500+", icon: Users },
    { label: "Average Rating", value: "4.9/5", icon: Star },
    { label: "Success Stories", value: "1,800+", icon: Award },
    { label: "Satisfaction Rate", value: "98%", icon: ThumbsUp }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-800 text-sm font-medium mb-6">
            <Star className="w-4 h-4 mr-2 fill-current" />
            Trusted by thousands worldwide
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            What Our Clients
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Say About Us
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Hear from real clients who have experienced 
            remarkable transformations and achieved their goals with our help.
          </p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/80 transition-all duration-300">
                <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Reviews Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Video Testimonials
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Watch real clients share their success stories and transformations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videoReviews.map((video) => (
              <div key={video.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <div className="relative">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                        <Play className="w-6 h-6 text-blue-600 ml-1" fill="currentColor" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center mb-3">
                      {[...Array(video.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {video.title}
                    </h3>
                    <div className="text-sm text-gray-600">
                      <div className="font-medium">{video.author}</div>
                      <div>{video.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/120px-Google_%22G%22_logo.svg.png" 
                alt="Google" 
                className="w-8 h-8"
              />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Google Reviews
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Read what our clients are saying on Google
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {googleReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{review.author}</div>
                      <div className="text-sm text-gray-500">{review.date}</div>
                    </div>
                  </div>
                  {review.verified && (
                    <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
                      <Award className="w-3 h-3" />
                      Verified
                    </div>
                  )}
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <a 
              href="#" 
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              View All Google Reviews
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Experience the same exceptional results that our clients rave about. 
              Your success story could be next!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg">
                Get Started Today
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReviewPage;