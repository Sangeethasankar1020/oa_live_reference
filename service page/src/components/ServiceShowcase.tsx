import React from 'react';
import { 
  Presentation, 
  Users, 
  BookOpen, 
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';

interface ShowcaseItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  image: string;
  reverse?: boolean;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 1,
    title: "Hone your skills with Corporate Coaching",
    subtitle: "Professional Development",
    description: "Transform your career with our comprehensive corporate coaching programs. Our expert trainers provide personalized guidance to help you excel in the competitive corporate world.",
    icon: <Presentation className="w-12 h-12" />,
    features: [
      "Leadership Development",
      "Communication Skills",
      "Team Management",
      "Strategic Planning"
    ],
    image: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=800",
    reverse: false
  },
  {
    id: 2,
    title: "Want to step forward with Course-structured courses",
    subtitle: "Structured Learning",
    description: "Our carefully designed curriculum offers step-by-step learning paths that take you from beginner to expert. Each course is structured to build upon previous knowledge and ensure comprehensive understanding.",
    icon: <BookOpen className="w-12 h-12" />,
    features: [
      "Progressive Learning Paths",
      "Hands-on Projects",
      "Industry-Relevant Content",
      "Expert Mentorship"
    ],
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
    reverse: true
  },
  {
    id: 3,
    title: "Experience Game Technologies through Workshops & online oriented Courses",
    subtitle: "Interactive Learning",
    description: "Dive deep into game development technologies through immersive workshops and online courses. Learn from industry professionals and work on real-world projects.",
    icon: <Star className="w-12 h-12" />,
    features: [
      "Unity & Unreal Engine",
      "3D Modeling & Animation",
      "Game Design Principles",
      "Publishing Strategies"
    ],
    image: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
    reverse: false
  },
  {
    id: 4,
    title: "Learn new skills through Software training",
    subtitle: "Technical Excellence",
    description: "Master the latest software technologies and development frameworks through our comprehensive training programs. Stay ahead in the rapidly evolving tech landscape.",
    icon: <TrendingUp className="w-12 h-12" />,
    features: [
      "Full-Stack Development",
      "Cloud Technologies",
      "Data Science & AI",
      "Cybersecurity"
    ],
    image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
    reverse: true
  }
];

const ServiceShowcase: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {showcaseItems.map((item, index) => (
          <div
            key={item.id}
            className={`flex flex-col ${item.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-16 mb-24 last:mb-0`}
          >
            {/* Content */}
            <div className="flex-1 space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl text-white shadow-lg">
                  {item.icon}
                </div>
                <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wide">
                  {item.subtitle}
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                {item.title}
              </h3>

              <p className="text-lg text-slate-600 leading-relaxed">
                {item.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {item.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-slate-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:from-cyan-400 hover:to-blue-500 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-400/25">
                Learn More
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>

            {/* Image */}
            <div className="flex-1 relative">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>
                <div className="relative bg-white p-4 rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 md:h-80 object-cover rounded-xl"
                  />
                  <div className="absolute inset-4 bg-gradient-to-t from-slate-900/50 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceShowcase;