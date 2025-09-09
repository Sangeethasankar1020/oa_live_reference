import React from 'react';
import { 
  Code, 
  Users, 
  TrendingUp, 
  Target, 
  Award, 
  Monitor,
  ArrowRight,
  Star,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  gradient: string;
  bgColor: string;
  iconColor: string;
  popular?: boolean;
}

const services: Service[] = [
  {
    id: 1,
    title: "Software Development",
    description: "Transform your ideas into powerful digital solutions with our expert development team.",
    icon: <Code className="w-7 h-7" />,
    features: ["Custom Web Apps", "Mobile Development", "API Integration", "Cloud Solutions"],
    gradient: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    iconColor: "bg-blue-500",
    popular: true
  },
  {
    id: 2,
    title: "Training Programs",
    description: "Accelerate your career with industry-leading training programs and expert mentorship.",
    icon: <Users className="w-7 h-7" />,
    features: ["Live Workshops", "Certification", "1-on-1 Mentoring", "Career Support"],
    gradient: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50",
    iconColor: "bg-emerald-500"
  },
  {
    id: 3,
    title: "Technology Consulting",
    description: "Strategic technology guidance to drive innovation and digital transformation.",
    icon: <TrendingUp className="w-7 h-7" />,
    features: ["Digital Strategy", "Tech Architecture", "Process Optimization", "Innovation Labs"],
    gradient: "from-purple-500 to-indigo-500",
    bgColor: "bg-purple-50",
    iconColor: "bg-purple-500"
  },
  {
    id: 4,
    title: "IT Solutions",
    description: "Comprehensive IT infrastructure and security solutions for modern businesses.",
    icon: <Target className="w-7 h-7" />,
    features: ["Infrastructure Setup", "Security Audits", "System Integration", "24/7 Support"],
    gradient: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50",
    iconColor: "bg-orange-500"
  },
  {
    id: 5,
    title: "Placement Support",
    description: "Bridge the gap between learning and career success with our placement assistance.",
    icon: <Award className="w-7 h-7" />,
    features: ["Resume Building", "Interview Prep", "Job Matching", "Salary Negotiation"],
    gradient: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
    iconColor: "bg-pink-500"
  },
  {
    id: 6,
    title: "Online Learning",
    description: "Flexible, interactive online courses designed for the modern learner's lifestyle.",
    icon: <Monitor className="w-7 h-7" />,
    features: ["Self-Paced Learning", "Interactive Content", "Progress Tracking", "Community Access"],
    gradient: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-50",
    iconColor: "bg-cyan-500"
  }
];

const ServicesGrid: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-cyan-100/30 to-blue-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-tr from-blue-100/30 to-cyan-100/30 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm border border-cyan-200/50 rounded-full font-semibold mb-8 text-cyan-700">
            <Sparkles className="w-5 h-5 mr-2 text-cyan-500" />
            OUR SERVICES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Professional
            <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 bg-clip-text text-transparent"> Excellence</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive suite of services designed to elevate your skills and accelerate your professional growth.
          </p>
        </div>

        {/* Enhanced services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative transform hover:-translate-y-2 transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Popular badge */}
              {service.popular && (
                <div className="absolute -top-3 -right-3 z-20">
                  <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center animate-pulse">
                    <Star className="w-3 h-3 mr-1" />
                    Popular
                  </div>
                </div>
              )}

              {/* Main card */}
              <div className={`relative h-full ${service.bgColor} rounded-3xl p-8 border border-white/60 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:border-white/80 backdrop-blur-sm overflow-hidden`}>
                
                {/* Subtle gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`}></div>
                
                {/* Decorative corner gradient */}
                <div className="absolute top-0 right-0 w-24 h-24 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                  <div className={`w-full h-full bg-gradient-to-bl ${service.gradient} rounded-bl-full`}></div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Enhanced icon */}
                  <div className={`w-16 h-16 ${service.iconColor} rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                    <div className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-slate-800 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Enhanced features list */}
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center group/feature">
                        <CheckCircle2 className={`w-5 h-5 ${service.iconColor.replace('bg-', 'text-')} mr-3 group-hover/feature:scale-110 transition-transform duration-300`} />
                        <span className="text-slate-700 font-medium group-hover/feature:text-slate-900 transition-colors duration-300">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Enhanced CTA button */}
                  <button className={`w-full py-4 px-6 bg-gradient-to-r ${service.gradient} text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center group/btn relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                    <span className="relative z-10 mr-2">Explore Service</span>
                    <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
                  </button>
                </div>

                {/* Floating decorative elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-white/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                <div className="absolute bottom-8 left-4 w-2 h-2 bg-white/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced call-to-action section */}
        <div className="mt-20 text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl p-12 border border-white/50 shadow-2xl">
              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                Join thousands of professionals who have transformed their careers with our expert guidance and comprehensive training programs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold text-lg hover:from-cyan-400 hover:to-blue-500 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-400/25 flex items-center justify-center">
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
                <button className="px-8 py-4 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold text-lg hover:bg-slate-50 hover:border-slate-400 transition-all duration-300">
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;