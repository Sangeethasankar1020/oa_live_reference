import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Calendar, Clock, Users, Star, ArrowRight, Zap, TrendingUp } from 'lucide-react';
import WebinarCard from '../components/WebinarCard';

const MultipleWebinars: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const webinars = [
    {
      id: '1',
      title: 'AI in App Building: The Hack Every College Student Needs to Know',
      description: 'Master the art of building intelligent applications using cutting-edge AI technologies and frameworks.',
      date: '2024-12-31',
      time: '10:00 AM',
      duration: '2 hours',
      instructors: [
        {
          name: 'Dr. Sarah Johnson',
          image: 'https://images.pexels.com/photos/3182796/pexels-photo-3182796.jpeg?auto=compress&cs=tinysrgb&w=300',
          title: 'Senior AI Developer & Tech Educator',
          experience: '10+ Years Experience',
          expertise: 'AI/ML, Mobile Development'
        },
        {
          name: 'Prof. Michael Chen',
          image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300',
          title: 'Full-Stack Developer & Startup Mentor',
          experience: '8+ Years Experience',
          expertise: 'React Native, Node.js'
        }
      ],
      rating: 4.9,
      attendees: 1247,
      price: 'Free',
      category: 'ai',
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=500',
      isFeatured: true,
      isLive: false
    },
    {
      id: '2',
      title: 'Full-Stack Web Development Mastery',
      description: 'Learn to build complete web applications from frontend to backend with modern technologies.',
      date: '2025-01-15',
      time: '2:00 PM',
      duration: '3 hours',
      instructors: [
        {
          name: 'Mark Thompson',
          image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300',
          title: 'Full-Stack Developer',
          experience: '12+ Years Experience',
          expertise: 'React, Node.js, MongoDB'
        }
      ],
      rating: 4.8,
      attendees: 892,
      price: 'Free',
      category: 'web-dev',
      image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=500',
      isFeatured: false,
      isLive: true
    },
    {
      id: '3',
      title: 'Data Science & Analytics Bootcamp',
      description: 'Dive deep into data analysis, machine learning, and visualization techniques.',
      date: '2025-01-22',
      time: '11:00 AM',
      duration: '2.5 hours',
      instructors: [
        {
          name: 'Dr. Emily Chen',
          image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300',
          title: 'Data Scientist & ML Engineer',
          experience: '9+ Years Experience',
          expertise: 'Python, TensorFlow, Analytics'
        },
        {
          name: 'Dr. Robert Kim',
          image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=300',
          title: 'Statistics Professor',
          experience: '15+ Years Experience',
          expertise: 'Statistics, R, Data Visualization'
        }
      ],
      rating: 4.7,
      attendees: 654,
      price: 'Free',
      category: 'data-science',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=500',
      isFeatured: true,
      isLive: false
    },
    {
      id: '4',
      title: 'Mobile App Development with React Native',
      description: 'Build cross-platform mobile applications that run on both iOS and Android.',
      date: '2025-02-05',
      time: '4:00 PM',
      duration: '2 hours',
      instructors: [
        {
          name: 'Alex Rodriguez',
          image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=300',
          title: 'Mobile App Developer',
          experience: '7+ Years Experience',
          expertise: 'React Native, Flutter, iOS'
        }
      ],
      rating: 4.6,
      attendees: 423,
      price: 'Free',
      category: 'mobile',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=500',
      isFeatured: false,
      isLive: false
    },
    {
      id: '5',
      title: 'Cybersecurity Essentials for Developers',
      description: 'Learn essential security practices to protect your applications and data.',
      date: '2025-02-12',
      time: '1:00 PM',
      duration: '2.5 hours',
      instructors: [
        {
          name: 'James Wilson',
          image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=300',
          title: 'Cybersecurity Expert',
          experience: '11+ Years Experience',
          expertise: 'Ethical Hacking, Security Audits'
        }
      ],
      rating: 4.8,
      attendees: 789,
      price: 'Free',
      category: 'security',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=500',
      isFeatured: false,
      isLive: false
    },
    {
      id: '6',
      title: 'Cloud Computing with AWS',
      description: 'Master Amazon Web Services and learn to build scalable cloud applications.',
      date: '2025-02-20',
      time: '3:00 PM',
      duration: '3 hours',
      instructors: [
        {
          name: 'Lisa Parker',
          image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=300',
          title: 'Cloud Solutions Architect',
          experience: '13+ Years Experience',
          expertise: 'AWS, Azure, DevOps'
        },
        {
          name: 'David Kumar',
          image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300',
          title: 'Senior DevOps Engineer',
          experience: '8+ Years Experience',
          expertise: 'Docker, Kubernetes, CI/CD'
        }
      ],
      rating: 4.9,
      attendees: 1156,
      price: 'Free',
      category: 'cloud',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=500',
      isFeatured: true,
      isLive: false
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'ai', label: 'AI & Machine Learning' },
    { value: 'web-dev', label: 'Web Development' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'mobile', label: 'Mobile Development' },
    { value: 'security', label: 'Cybersecurity' },
    { value: 'cloud', label: 'Cloud Computing' }
  ];

  const filteredWebinars = webinars.filter(webinar => {
    const matchesSearch = webinar.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         webinar.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || webinar.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredWebinars = filteredWebinars.filter(w => w.isFeatured);
  const regularWebinars = filteredWebinars.filter(w => !w.isFeatured);

  const totalAttendees = webinars.reduce((sum, webinar) => sum + webinar.attendees, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-teal-600 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-10 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-teal-300 opacity-20 rounded-full animate-bounce delay-300"></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-blue-300 opacity-15 rounded-full animate-pulse delay-700"></div>
          <div className="absolute bottom-40 right-1/3 w-16 h-16 bg-yellow-300 opacity-25 rounded-full animate-bounce delay-1000"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
              <Zap className="w-6 h-6 text-yellow-300 mr-2" />
              <span className="font-semibold">Free Professional Training</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Transform Your
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Tech Career
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              Join our expert-led masterclasses and gain the skills that top companies are looking for. 
              <br className="hidden md:block" />
              <span className="font-semibold">100% Free. 100% Practical. 100% Career-Focused.</span>
            </p>

            <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-4 text-center">
                <div className="text-3xl font-bold">{webinars.length}</div>
                <div className="text-blue-100 text-sm">Live Webinars</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-4 text-center">
                <div className="text-3xl font-bold">{totalAttendees.toLocaleString()}+</div>
                <div className="text-blue-100 text-sm">Students Trained</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-4 text-center">
                <div className="text-3xl font-bold">4.8★</div>
                <div className="text-blue-100 text-sm">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 -mt-16 relative z-10 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search webinars by title or topic..."
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-4">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                className="px-6 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-medium"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Webinars */}
      {featuredWebinars.length > 0 && (
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 flex items-center">
                <TrendingUp className="w-10 h-10 text-blue-600 mr-4" />
                Featured Masterclasses
              </h2>
              <p className="text-gray-600 mt-2 text-lg">Most popular and highly-rated sessions</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
            {featuredWebinars.map((webinar) => (
              <WebinarCard key={webinar.id} webinar={webinar} featured={true} />
            ))}
          </div>
        </div>
      )}

      {/* Regular Webinars */}
      <div className="container mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold text-gray-800">All Webinars</h2>
            <p className="text-gray-600 mt-2 text-lg">Choose from {regularWebinars.length} available sessions</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {regularWebinars.map((webinar) => (
            <WebinarCard key={webinar.id} webinar={webinar} featured={false} />
          ))}
        </div>

        {filteredWebinars.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">No webinars found</h3>
            <p className="text-gray-600 text-lg">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultipleWebinars;