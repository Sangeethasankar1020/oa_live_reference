import React, { useState } from 'react';
import { 
  GraduationCap, 
  Code, 
  Users, 
  Briefcase, 
  UserCheck, 
  Video,
  ArrowRight,
  CheckCircle,
  Star,
  Award,
  BookOpen,
  Laptop
} from 'lucide-react';

function App() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const services = [
    {
      icon: <GraduationCap className="w-12 h-12" />,
      title: "On Campus Training",
      description: "Comprehensive hands-on learning programs designed to bridge the gap between academic theory and industry practice.",
      tagline: "Hone your skills with Corporate Training",
      features: ["Expert Faculty", "Industry-Standard Labs", "Practical Projects", "Certification"]
    },
    {
      icon: <Code className="w-12 h-12" />,
      title: "Software Development",
      description: "Custom software solutions tailored to meet your business needs with cutting-edge technologies and best practices.",
      tagline: "Experience latest technologies",
      features: ["Web Development", "Mobile Apps", "Enterprise Solutions", "DevOps"]
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Technical Workshops",
      description: "Intensive training programs focusing on specific technologies and industry-relevant skills for professionals.",
      tagline: "Experience latest technologies through Workshops & Value-added Courses",
      features: ["Implant Training", "Skill Enhancement", "Industry Experts", "Hands-on Learning"]
    },
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: "IT Consulting",
      description: "Strategic technology guidance to help organizations optimize their IT infrastructure and digital transformation.",
      tagline: "Professional IT guidance",
      features: ["Strategy Planning", "Digital Transformation", "Process Optimization", "Technology Audit"]
    },
    {
      icon: <UserCheck className="w-12 h-12" />,
      title: "Placement Support",
      description: "Comprehensive career assistance including interview preparation, resume building, and job placement opportunities.",
      tagline: "Start a new career with Career-oriented courses",
      features: ["Interview Prep", "Resume Building", "Job Matching", "Career Counseling"]
    },
    {
      icon: <Video className="w-12 h-12" />,
      title: "Free Webinars",
      description: "Regular online sessions covering trending technologies, industry insights, and career guidance for tech enthusiasts.",
      tagline: "Stay updated with industry trends",
      features: ["Industry Trends", "Expert Speakers", "Interactive Sessions", "Free Access"]
    }
  ];

  const stats = [
    { number: "500+", label: "Students Trained", icon: <GraduationCap className="w-6 h-6" /> },
    { number: "50+", label: "Industry Partners", icon: <Briefcase className="w-6 h-6" /> },
    { number: "100+", label: "Successful Placements", icon: <Award className="w-6 h-6" /> },
    { number: "25+", label: "Expert Trainers", icon: <Users className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Ocean Academy
              </span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              {['Home', 'About Us', 'Services', 'Courses', 'Programs', 'Job Portal', 'Contact Us'].map((item) => (
                <a key={item} href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  {item}
                </a>
              ))}
              <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                Enroll Now
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-500/10"></div>
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-bold text-gray-800 mb-6">
              OUR <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">SERVICES</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Empowering careers through comprehensive technology education and professional development programs
            </p>
            
            {/* Key Taglines */}
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/40 hover:shadow-xl transition-all duration-300">
                <Briefcase className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Corporate Training</h3>
                <p className="text-gray-600">Hone your skills with Corporate Training</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/40 hover:shadow-xl transition-all duration-300">
                <GraduationCap className="w-8 h-8 text-cyan-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Career Courses</h3>
                <p className="text-gray-600">Start a new career with Career-oriented courses</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/40 hover:shadow-xl transition-all duration-300">
                <Laptop className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Modern Tech</h3>
                <p className="text-gray-600">Experience latest technologies through Workshops</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white/40 backdrop-blur-sm rounded-xl p-6 hover:bg-white/60 transition-all duration-300">
                <div className="text-blue-600 mb-2 flex justify-center">{stat.icon}</div>
                <div className="text-3xl font-bold text-gray-800 mb-1">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">About Ocean Academy</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We are a leading tech education academy dedicated to bridging the gap between traditional education and industry requirements. 
              Our comprehensive programs combine theoretical knowledge with practical experience, ensuring our students are job-ready 
              and equipped with the latest technological skills demanded by today's competitive market.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Excellence in Education</h3>
              <p className="text-gray-600">Committed to providing world-class education with industry-standard curriculum and expert faculty.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Industry Partnerships</h3>
              <p className="text-gray-600">Strong connections with leading tech companies ensuring relevant training and placement opportunities.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Practical Learning</h3>
              <p className="text-gray-600">Hands-on approach with real-world projects, ensuring students gain practical experience alongside theory.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Comprehensive Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our full range of technology education and professional development services designed to accelerate your career
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative">
                  <div className="text-blue-600 mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-blue-600 text-sm font-semibold mb-3 italic">{service.tagline}</p>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <div className="text-sm text-gray-500 font-medium mb-2">Key Benefits:</div>
                    <div className="text-sm text-gray-600">
                      {index === 0 && "Professional development aligned with business objectives, enhancing productivity and leadership skills."}
                      {index === 1 && "Custom software solutions using cutting-edge technologies and industry best practices."}
                      {index === 2 && "Intensive hands-on training with industry experts on latest technologies and frameworks."}
                      {index === 3 && "Strategic technology guidance for digital transformation and IT infrastructure optimization."}
                      {index === 4 && "Complete career assistance from interview preparation to successful job placement."}
                      {index === 5 && "Stay updated with industry trends through expert-led interactive online sessions."}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          {/* Corporate Training */}
          <div className="mb-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Hone your skills with Corporate Training</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Corporate Training provides comprehensive professional development that aligns learning goals with business 
                  objectives. Our programs are designed to enhance productivity, develop leadership skills, and build 
                  technical competencies that drive organizational success.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-500 mr-2" />
                    <span className="text-gray-700">Expert Trainers</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-500 mr-2" />
                    <span className="text-gray-700">Customized Curriculum</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-500 mr-2" />
                    <span className="text-gray-700">Flexible Schedules</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-500 mr-2" />
                    <span className="text-gray-700">Industry Recognition</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl p-8 flex items-center justify-center">
                <div className="text-center">
                  <Briefcase className="w-24 h-24 text-blue-600 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-gray-800">Corporate Excellence</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Career Courses */}
          <div className="mb-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 flex items-center justify-center">
                <div className="text-center">
                  <GraduationCap className="w-24 h-24 text-purple-600 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-gray-800">Career Transformation</h4>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Start a new career with Career-oriented courses</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Give aspiring tech professionals from specific skill, subject, and build a career foundation in emerging digital 
                  technologies. Our comprehensive programs incorporate business understanding and technology competencies 
                  in alignment with real-world market requirements.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Industry-aligned curriculum</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Practical project experience</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Career counseling support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Workshops */}
          <div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Experience latest technologies through Workshops & Value-added Courses</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Participants get a great start as they learn technologies led by highly skilled and competent professional. 
                  Extensive technological know-how is delivered in every personal set time.
                </p>
                <button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  Explore Workshops
                </button>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-3xl p-8 flex items-center justify-center">
                <div className="text-center">
                  <Laptop className="w-24 h-24 text-green-600 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-gray-800">Latest Technology</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-500">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Career?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have accelerated their careers through our comprehensive training programs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1">
              Enroll Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
              Schedule a Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Ocean Academy</span>
              </div>
              <p className="text-gray-400">
                Empowering careers through technology education and professional development.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Corporate Training</li>
                <li>Software Development</li>
                <li>Technical Workshops</li>
                <li>IT Consulting</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Placement Support</li>
                <li>Career Counseling</li>
                <li>Free Webinars</li>
                <li>Job Portal</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>info@oceanacademy.com</li>
                <li>+91 12345 67890</li>
                <li>Hyderabad, India</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Ocean Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;