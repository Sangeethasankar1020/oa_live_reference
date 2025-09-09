import React, { useState } from 'react';
import { GraduationCap, Code, Users, Building, User, Video, CheckCircle, ArrowRight, Sparkles, Zap } from 'lucide-react';

const services = [
  {
    icon: GraduationCap,
    title: "On Campus Training",
    subtitle: "Hone your skills with Corporate Training",
    description: "Comprehensive hands-on learning programs designed to bridge the gap between academic theory and industry practice.",
    features: ["Expert Faculty", "Industry-Standard Labs", "Practical Projects", "Certification"],
    benefits: "Professional development aligned with business objectives, enhancing productivity and leadership skills.",
    gradient: "from-blue-500 via-blue-600 to-indigo-600",
    glowColor: "blue",
    pattern: "academic",
    stats: { number: "500+", label: "Students Trained" }
  },
  {
    icon: Code,
    title: "Software Development",
    subtitle: "Experience latest technologies",
    description: "Custom software solutions tailored to meet your business needs with cutting-edge technologies and best practices.",
    features: ["Web Development", "Mobile Apps", "Enterprise Solutions", "DevOps"],
    benefits: "Custom software solutions using cutting-edge technologies and industry best practices.",
    gradient: "from-purple-500 via-purple-600 to-pink-600",
    glowColor: "purple",
    pattern: "tech",
    stats: { number: "200+", label: "Projects Delivered" }
  },
  {
    icon: Users,
    title: "Technical Workshops",
    subtitle: "Experience latest technologies through Workshops & Value-added Courses",
    description: "Intensive training programs focusing on specific technologies and industry-relevant skills for professionals.",
    features: ["Implant Training", "Skill Enhancement", "Industry Experts", "Hands-on Learning"],
    benefits: "Intensive hands-on training with industry experts on latest technologies and frameworks.",
    gradient: "from-teal-500 via-emerald-500 to-green-600",
    glowColor: "teal",
    pattern: "workshop",
    stats: { number: "50+", label: "Workshops Conducted" }
  },
  {
    icon: Building,
    title: "IT Consulting",
    subtitle: "Professional IT guidance",
    description: "Strategic technology guidance to help organizations optimize their IT infrastructure and digital transformation.",
    features: ["Strategy Planning", "Digital Transformation", "Process Optimization", "Technology Audit"],
    benefits: "Strategic technology guidance for digital transformation and IT infrastructure optimization.",
    gradient: "from-orange-500 via-red-500 to-pink-600",
    glowColor: "orange",
    pattern: "consulting",
    stats: { number: "100+", label: "Companies Consulted" }
  },
  {
    icon: User,
    title: "Placement Support",
    subtitle: "Start a new career with Career-oriented courses",
    description: "Comprehensive career assistance including interview preparation, resume building, and job placement opportunities.",
    features: ["Interview Prep", "Resume Building", "Job Matching", "Career Counseling"],
    benefits: "Complete career assistance from interview preparation to successful job placement.",
    gradient: "from-indigo-500 via-blue-600 to-cyan-600",
    glowColor: "indigo",
    pattern: "career",
    stats: { number: "85%", label: "Placement Rate" }
  },
  {
    icon: Video,
    title: "Free Webinars",
    subtitle: "Stay updated with industry trends",
    description: "Regular online sessions covering trending technologies, industry insights, and career guidance for tech enthusiasts.",
    features: ["Industry Trends", "Expert Speakers", "Interactive Sessions", "Free Access"],
    benefits: "Stay updated with industry trends through expert-led interactive online sessions.",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    glowColor: "emerald",
    pattern: "webinar",
    stats: { number: "10K+", label: "Attendees" }
  }
];

const PatternBackground = ({ pattern, className }: { pattern: string; className: string }) => {
  const patterns = {
    academic: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <defs>
          <pattern id="academic" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1" fill="currentColor" opacity="0.1"/>
            <circle cx="5" cy="5" r="0.5" fill="currentColor" opacity="0.05"/>
            <circle cx="15" cy="15" r="0.5" fill="currentColor" opacity="0.05"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#academic)"/>
      </svg>
    ),
    tech: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <defs>
          <pattern id="tech" x="0" y="0" width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M12.5 5L20 12.5L12.5 20L5 12.5Z" fill="currentColor" opacity="0.08"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#tech)"/>
      </svg>
    ),
    workshop: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <defs>
          <pattern id="workshop" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
            <rect x="10" y="10" width="10" height="10" fill="currentColor" opacity="0.06"/>
            <rect x="5" y="5" width="5" height="5" fill="currentColor" opacity="0.03"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#workshop)"/>
      </svg>
    ),
    consulting: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <defs>
          <pattern id="consulting" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <polygon points="20,5 35,20 20,35 5,20" fill="currentColor" opacity="0.05"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#consulting)"/>
      </svg>
    ),
    career: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <defs>
          <pattern id="career" x="0" y="0" width="35" height="35" patternUnits="userSpaceOnUse">
            <path d="M17.5 8.75L26.25 17.5L17.5 26.25L8.75 17.5Z" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.1"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#career)"/>
      </svg>
    ),
    webinar: (
      <svg className={className} viewBox="0 0 100 100" fill="none">
        <defs>
          <pattern id="webinar" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.08"/>
            <circle cx="10" cy="10" r="0.5" fill="currentColor" opacity="0.1"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#webinar)"/>
      </svg>
    )
  };
  
  return patterns[pattern as keyof typeof patterns] || patterns.academic;
};

function App() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10">
        {/* Header Section */}
        <div className="text-center pt-20 pb-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <span className="text-white/90 font-medium">Premium Services</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Our Comprehensive
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Discover our full range of technology education and professional development 
              services designed to <span className="text-blue-400 font-semibold">accelerate your career</span>
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="max-w-7xl mx-auto px-4 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              const isHovered = hoveredCard === index;
              
              return (
                <div
                  key={index}
                  className="group relative"
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Glow Effect */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${service.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-700`}></div>
                  
                  {/* Main Card */}
                  <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:bg-white/15">
                    {/* Pattern Background */}
                    <div className="absolute inset-0 opacity-30">
                      <PatternBackground pattern={service.pattern} className="w-full h-full text-white" />
                    </div>
                    
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
                    
                    {/* Content */}
                    <div className="relative p-8">
                      {/* Header Section */}
                      <div className="flex items-start justify-between mb-6">
                        <div className={`relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                          <IconComponent className="w-8 h-8 text-white" />
                          {isHovered && (
                            <div className="absolute inset-0 bg-white/20 rounded-2xl animate-ping"></div>
                          )}
                        </div>
                        
                        {/* Stats Badge */}
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/30">
                          <div className="text-white font-bold text-lg leading-none">{service.stats.number}</div>
                          <div className="text-white/70 text-xs font-medium">{service.stats.label}</div>
                        </div>
                      </div>

                      {/* Title Section */}
                      <div className="mb-6">
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="text-blue-300 text-sm font-medium uppercase tracking-wider">
                          {service.subtitle}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 leading-relaxed mb-6 text-base">
                        {service.description}
                      </p>

                      {/* Features Grid */}
                      <div className="mb-6">
                        <div className="grid grid-cols-2 gap-3">
                          {service.features.map((feature, featureIndex) => (
                            <div 
                              key={featureIndex} 
                              className="flex items-center space-x-2 group/feature"
                              style={{ animationDelay: `${featureIndex * 100}ms` }}
                            >
                              <div className="relative">
                                <CheckCircle className="w-4 h-4 text-green-400 transition-all duration-300 group-hover/feature:scale-110" />
                                {isHovered && (
                                  <div className="absolute inset-0 bg-green-400/30 rounded-full animate-ping"></div>
                                )}
                              </div>
                              <span className="text-sm text-gray-300 font-medium group-hover/feature:text-white transition-colors duration-300">
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Benefits Section */}
                      <div className="border-t border-white/20 pt-6 mb-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Zap className="w-4 h-4 text-yellow-400" />
                          <h4 className="text-sm font-semibold text-white uppercase tracking-wide">
                            Key Benefits
                          </h4>
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed">
                          {service.benefits}
                        </p>
                      </div>

                      {/* Action Button */}
                      <button className={`w-full bg-gradient-to-r ${service.gradient} text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2 group/btn`}>
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </button>
                    </div>

                    {/* Animated Border */}
                    <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                         style={{ 
                           background: `linear-gradient(white, white) padding-box, linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent) border-box`,
                           animation: isHovered ? 'borderRotate 3s linear infinite' : 'none'
                         }}>
                    </div>

                    {/* Corner Accent */}
                    <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                      <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${service.gradient} transform rotate-45 translate-x-8 -translate-y-8 opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                    </div>

                    {/* Floating Elements */}
                    {isHovered && (
                      <>
                        <div className="absolute top-4 right-4 w-2 h-2 bg-white/40 rounded-full animate-bounce"></div>
                        <div className="absolute top-8 right-8 w-1 h-1 bg-white/30 rounded-full animate-bounce delay-200"></div>
                        <div className="absolute top-6 right-12 w-1.5 h-1.5 bg-white/35 rounded-full animate-bounce delay-400"></div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Enhanced Call to Action Section */}
        <div className="max-w-5xl mx-auto text-center px-4 pb-20">
          <div className="relative bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-teal-600/20 backdrop-blur-xl rounded-3xl p-12 border border-white/20 shadow-2xl overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-teal-600/10 animate-pulse"></div>
            
            {/* Floating Icons */}
            <div className="absolute top-8 left-8 text-blue-400/30 animate-bounce">
              <Code className="w-6 h-6" />
            </div>
            <div className="absolute top-8 right-8 text-purple-400/30 animate-bounce delay-1000">
              <Users className="w-6 h-6" />
            </div>
            <div className="absolute bottom-8 left-12 text-teal-400/30 animate-bounce delay-2000">
              <GraduationCap className="w-6 h-6" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/20">
                <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                <span className="text-white/90 font-medium">Transform Your Future</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Ready to Transform Your Career?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                Join thousands of professionals who have accelerated their careers with our comprehensive training programs and cutting-edge technology solutions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center gap-2">
                  <span>Get Started Today</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                
                <button className="group bg-white/10 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                  <span>Schedule Consultation</span>
                </button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex justify-center items-center gap-8 mt-12 text-gray-400">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">1000+</div>
                  <div className="text-sm">Happy Students</div>
                </div>
                <div className="w-px h-8 bg-white/20"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">50+</div>
                  <div className="text-sm">Expert Trainers</div>
                </div>
                <div className="w-px h-8 bg-white/20"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">5+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes borderRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default App;