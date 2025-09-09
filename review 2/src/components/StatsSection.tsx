import React, { useState, useEffect } from 'react';
import { Users, Star, Award, TrendingUp } from 'lucide-react';

const StatsSection: React.FC = () => {
  const [counters, setCounters] = useState({
    customers: 0,
    rating: 0,
    reviews: 0,
    satisfaction: 0
  });

  const targetValues = {
    customers: 50000,
    rating: 4.9,
    reviews: 12500,
    satisfaction: 98
  };

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    const incrementCounters = () => {
      let step = 0;
      const interval = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setCounters({
          customers: Math.floor(targetValues.customers * progress),
          rating: Number((targetValues.rating * progress).toFixed(1)),
          reviews: Math.floor(targetValues.reviews * progress),
          satisfaction: Math.floor(targetValues.satisfaction * progress)
        });

        if (step >= steps) {
          clearInterval(interval);
          setCounters(targetValues);
        }
      }, stepDuration);
    };

    const timer = setTimeout(incrementCounters, 500);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    {
      icon: Users,
      value: `${(counters.customers / 1000).toFixed(0)}K+`,
      label: 'Happy Customers',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Star,
      value: counters.rating.toFixed(1),
      label: 'Average Rating',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      icon: Award,
      value: `${(counters.reviews / 1000).toFixed(1)}K+`,
      label: 'Total Reviews',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: TrendingUp,
      value: `${counters.satisfaction}%`,
      label: 'Satisfaction Rate',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by Thousands Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join our community of satisfied customers who have transformed their experience with us
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`${stat.bgColor} ${stat.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;