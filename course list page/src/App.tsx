import React, { useState } from 'react';
import { Search, Filter, Clock, Users, Star, ChevronRight, Play, BookOpen, Award, Globe, Heart, ShoppingCart } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  students: number;
  rating: number;
  reviews: number;
  price: number;
  originalPrice: number;
  instructor: string;
  level: string;
  category: string;
  technologies: string[];
  featured: boolean;
}

const courses: Course[] = [
  {
    id: '1',
    title: 'MERN Stack Certification Training',
    description: 'The MERN stack is a popular technology stack used for building modern web applications. It consists of four key technologies: MongoDB, Express.js, React, and Node.js.',
    image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=500',
    duration: '180 HRS',
    students: 2567,
    rating: 4.8,
    reviews: 324,
    price: 36000,
    originalPrice: 40000,
    instructor: 'Sarah Johnson',
    level: 'Intermediate',
    category: 'Full stack',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    featured: true
  },
  {
    id: '2',
    title: 'Frontend Development Mastery',
    description: 'Master modern frontend development with HTML5, CSS3, JavaScript ES6+, and React. Build responsive, interactive web applications from scratch.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=500',
    duration: '120 HRS',
    students: 1890,
    rating: 4.7,
    reviews: 245,
    price: 28000,
    originalPrice: 32000,
    instructor: 'Mike Chen',
    level: 'Beginner',
    category: 'Frontend',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    featured: false
  },
  {
    id: '3',
    title: 'Backend API Development',
    description: 'Learn to build robust backend APIs using Node.js, Express.js, and various databases. Master authentication, security, and deployment.',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=500',
    duration: '150 HRS',
    students: 1456,
    rating: 4.9,
    reviews: 189,
    price: 32000,
    originalPrice: 36000,
    instructor: 'Alex Rodriguez',
    level: 'Intermediate',
    category: 'Backend',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL'],
    featured: true
  },
  {
    id: '4',
    title: 'Mobile App Development',
    description: 'Build cross-platform mobile applications using React Native. Learn to create apps for both iOS and Android with a single codebase.',
    image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=500',
    duration: '140 HRS',
    students: 987,
    rating: 4.6,
    reviews: 156,
    price: 34000,
    originalPrice: 38000,
    instructor: 'Lisa Wang',
    level: 'Intermediate',
    category: 'Mobile',
    technologies: ['React Native', 'JavaScript', 'Redux', 'Firebase'],
    featured: false
  },
  {
    id: '5',
    title: 'UI/UX Design Fundamentals',
    description: 'Master the principles of user interface and user experience design. Learn design thinking, prototyping, and modern design tools.',
    image: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=500',
    duration: '100 HRS',
    students: 1234,
    rating: 4.8,
    reviews: 201,
    price: 25000,
    originalPrice: 29000,
    instructor: 'Emma Thompson',
    level: 'Beginner',
    category: 'Design',
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision'],
    featured: true
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Most popular');
  const [viewMode, setViewMode] = useState<'courses' | 'course-detail'>('courses');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [wishlist, setWishlist] = useState<string[]>([]);

  const categories = ['Most popular', 'Full stack', 'Frontend', 'Backend', 'Mobile', 'Design'];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'Most popular' 
      ? course.featured 
      : course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const toggleWishlist = (courseId: string) => {
    setWishlist(prev => 
      prev.includes(courseId) 
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const viewCourseDetails = (course: Course) => {
    setSelectedCourse(course);
    setViewMode('course-detail');
  };

  const backToCourses = () => {
    setViewMode('courses');
    setSelectedCourse(null);
  };

  if (viewMode === 'course-detail' && selectedCourse) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <Globe className="h-8 w-8 text-blue-500" />
                  <span className="text-xl font-bold text-gray-900">Ocean Academy</span>
                </div>
                <nav className="hidden md:flex space-x-8">
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Home</a>
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">About us</a>
                  <a href="#" className="text-blue-600 font-medium">Courses</a>
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Services</a>
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Gallery</a>
                  <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Contact us</a>
                </nav>
              </div>
              <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                Login
              </button>
            </div>
          </div>
        </header>

        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <button onClick={backToCourses} className="hover:text-blue-600 transition-colors">Courses</button>
              <ChevronRight className="h-4 w-4" />
              <span className="font-medium text-gray-900">{selectedCourse.title}</span>
            </div>
          </div>
        </div>

        {/* Course Detail Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Course Hero */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <img 
                  src={selectedCourse.image} 
                  alt={selectedCourse.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">{selectedCourse.title}</h1>
                  <p className="text-gray-600 text-lg mb-6">{selectedCourse.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div className="flex items-center space-x-1">
                      <Star className="h-5 w-5 text-yellow-400 fill-current" />
                      <span className="font-medium">{selectedCourse.rating}</span>
                      <span className="text-gray-600">({selectedCourse.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Users className="h-5 w-5" />
                      <span>{selectedCourse.students.toLocaleString()} students</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Clock className="h-5 w-5" />
                      <span>{selectedCourse.duration}</span>
                    </div>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {selectedCourse.level}
                    </span>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3">Technologies You'll Learn</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCourse.technologies.map((tech) => (
                        <span key={tech} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Course Curriculum */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Curriculum</h2>
                <div className="space-y-4">
                  {[
                    { title: 'Introduction to MERN Stack', duration: '2 hours', lessons: 8 },
                    { title: 'MongoDB Fundamentals', duration: '15 hours', lessons: 12 },
                    { title: 'Express.js Backend Development', duration: '25 hours', lessons: 18 },
                    { title: 'React.js Frontend Development', duration: '35 hours', lessons: 24 },
                    { title: 'Node.js Advanced Concepts', duration: '20 hours', lessons: 16 },
                    { title: 'Full Stack Integration', duration: '15 hours', lessons: 10 },
                    { title: 'Deployment & Production', duration: '8 hours', lessons: 6 }
                  ].map((module, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{module.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                              <span className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span>{module.duration}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <BookOpen className="h-4 w-4" />
                                <span>{module.lessons} lessons</span>
                              </span>
                            </div>
                          </div>
                        </div>
                        <Play className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructor */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Meet Your Instructor</h2>
                <div className="flex items-start space-x-4">
                  <img 
                    src="https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=200" 
                    alt={selectedCourse.instructor}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">{selectedCourse.instructor}</h3>
                    <p className="text-blue-600 mb-2">Senior Full Stack Developer</p>
                    <p className="text-gray-600 mb-3">
                      With over 8 years of experience in full-stack development, Sarah has worked with leading tech companies 
                      and has trained over 5,000 students in modern web technologies. She specializes in MERN stack development 
                      and has a passion for teaching complex concepts in simple ways.
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span>4.9 instructor rating</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Award className="h-4 w-4" />
                        <span>15 courses</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>5,234 students</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Enrollment Card */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="text-center mb-6">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className="text-3xl font-bold text-gray-900">₹{selectedCourse.price.toLocaleString()}</span>
                      <span className="text-lg text-gray-500 line-through">₹{selectedCourse.originalPrice.toLocaleString()}</span>
                    </div>
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium inline-block">
                      {Math.round((1 - selectedCourse.price / selectedCourse.originalPrice) * 100)}% OFF
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                      <ShoppingCart className="h-5 w-5" />
                      <span>Enroll Now</span>
                    </button>
                    <button 
                      onClick={() => toggleWishlist(selectedCourse.id)}
                      className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Heart className={`h-5 w-5 ${wishlist.includes(selectedCourse.id) ? 'text-red-500 fill-current' : ''}`} />
                      <span>{wishlist.includes(selectedCourse.id) ? 'Added to Wishlist' : 'Add to Wishlist'}</span>
                    </button>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration</span>
                      <span className="font-medium">{selectedCourse.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Level</span>
                      <span className="font-medium">{selectedCourse.level}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Students</span>
                      <span className="font-medium">{selectedCourse.students.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Certificate</span>
                      <span className="font-medium">Yes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Access</span>
                      <span className="font-medium">Lifetime</span>
                    </div>
                  </div>
                </div>

                {/* What You'll Learn */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">What You'll Learn</h3>
                  <div className="space-y-3">
                    {[
                      'Build full-stack web applications using MERN stack',
                      'Master MongoDB database design and operations',
                      'Create REST APIs with Express.js and Node.js',
                      'Develop responsive UIs with React.js',
                      'Implement authentication and authorization',
                      'Deploy applications to cloud platforms'
                    ].map((item, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="bg-green-100 text-green-600 rounded-full p-1 mt-0.5">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-sm text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <Globe className="h-8 w-8 text-blue-500" />
                <span className="text-xl font-bold text-gray-900">Ocean Academy</span>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Home</a>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">About us</a>
                <a href="#" className="text-blue-600 font-medium">Courses</a>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Services</a>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Gallery</a>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Contact us</a>
              </nav>
            </div>
            <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
              Login
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Master Your Skills with Expert-Led Courses
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Join thousands of students learning cutting-edge technologies from industry experts. 
              Build real projects and advance your career.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for courses, technologies, or topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'Most popular' ? 'Most Popular Courses' : `${selectedCategory} Courses`}
            </h2>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">{filteredCourses.length} courses</span>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Filter className="h-5 w-5" />
                <span>Filter</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div key={course.id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
                <div className="relative overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {course.featured && (
                    <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  )}
                  <button 
                    onClick={() => toggleWishlist(course.id)}
                    className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all"
                  >
                    <Heart className={`h-5 w-5 ${wishlist.includes(course.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {course.level}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{course.rating}</span>
                      <span className="text-sm text-gray-500">({course.reviews})</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {course.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {course.description}
                  </p>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-2">Technologies Covered</p>
                    <div className="flex flex-wrap gap-2">
                      {course.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                      {course.technologies.length > 3 && (
                        <span className="text-blue-600 text-xs font-medium">
                          +{course.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-gray-900">₹{course.price.toLocaleString()}</span>
                      <span className="text-lg text-gray-500 line-through">₹{course.originalPrice.toLocaleString()}</span>
                    </div>
                    <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                      {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => viewCourseDetails(course)}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors group-hover:shadow-lg group-hover:shadow-blue-500/25"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                <Search className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-600">Try adjusting your search or category filter</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">10,000+</div>
              <div className="text-blue-200">Students Enrolled</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-200">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">100+</div>
              <div className="text-blue-200">Courses Available</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">95%</div>
              <div className="text-blue-200">Success Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;