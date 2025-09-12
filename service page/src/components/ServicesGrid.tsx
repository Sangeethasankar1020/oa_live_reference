import React from 'react';
import { 
  Code, 
  Users, 
  TrendingUp, 
  Headphones, 
  Monitor, 
  BookOpen,
  Zap,
  Target,
  Award,
  Lightbulb,
  Shield,
  Globe
} from 'lucide-react';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  color: string;
}

const services: Service[] = [
  {
    id: 1,
    title: "Software Development",
    description: "End-to-end software solutions with cutting-edge technologies and agile methodologies.",
    icon: <Code className="w-8 h-8" />,
    features: ["Custom Web Applications", "Mobile App Development", "API Integration", "Quality Assurance"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "Software Development",
    description: "Comprehensive training programs designed to enhance technical skills and career growth.",
    icon: <Users className="w-8 h-8" />,
    features: ["Technical Workshops", "Certification Programs", "Mentorship", "Career Guidance"],
    color: "from-emerald-500 to-teal-500"
  },
  {
    id: 3,
    title: "Technology Development",
    description: "Advanced development services for modern technology solutions and digital transformation.",
    icon: <TrendingUp className="w-8 h-8" />,
    features: ["Digital Transformation", "Cloud Solutions", "DevOps Implementation", "Tech Consulting"],
    color: "from-purple-500 to-indigo-500"
  },
  {
    id: 4,
    title: "IT Consulting",
    description: "Strategic IT guidance to optimize your technology infrastructure and business processes.",
    icon: <Target className="w-8 h-8" />,
    features: ["Infrastructure Planning", "Security Assessment", "Performance Optimization", "Technology Roadmap"],
    color: "from-orange-500 to-red-500"
  },
  {
    id: 5,
    title: "Placement Support",
    description: "Comprehensive career support to help you land your dream job in the tech industry.",
    icon: <Award className="w-8 h-8" />,
    features: ["Resume Building", "Interview Preparation", "Industry Connections", "Job Matching"],
    color: "from-pink-500 to-rose-500"
  },
  {
    id: 6,
    title: "Online Training",
    description: "Flexible online learning programs with interactive content and real-world projects.",
    icon: <Monitor className="w-8 h-8" />,
    features: ["Live Sessions", "Recorded Content", "Project-Based Learning", "24/7 Support"],
    color: "from-cyan-500 to-blue-500"
  }
];

const ServicesGrid: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 right-16 w-32 h-32 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-16 left-16 w-48 h-48 bg-gradient-to-tr from-blue-400/10 to-cyan-500/10 rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium mb-4">
            <Lightbulb className="w-4 h-4 mr-2" />
            Our Expertise
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Comprehensive
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent"> Digital Solutions</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We deliver innovative technology solutions and educational programs designed to accelerate your success in the digital landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 hover:border-cyan-300/50 transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-400/10"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Card gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
              
              {/* Icon container */}
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 text-white shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-cyan-700 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-slate-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-700">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3 group-hover:bg-cyan-500 transition-colors duration-300"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full py-3 px-6 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-xl font-medium hover:from-cyan-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 shadow-lg">
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Stats section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-t border-slate-200">
          {[
            { number: "500+", label: "Students Trained" },
            { number: "50+", label: "Projects Completed" },
            { number: "95%", label: "Success Rate" },
            { number: "24/7", label: "Support Available" }
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 group-hover:text-cyan-600 transition-colors duration-300">
                {stat.number}
              </div>
              <div className="text-slate-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;