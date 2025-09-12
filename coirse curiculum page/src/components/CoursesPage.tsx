import React, { useState, useMemo } from 'react';
import { Search, Filter, Clock, Users, Star, Trophy, ArrowRight, BookOpen } from 'lucide-react';
import { Course, CourseFilters } from '../types/course';
import { courses, technologies, levels } from '../data/courses';

interface CoursesPageProps {
  onViewDetails: (courseId: string) => void;
}

const CoursesPage: React.FC<CoursesPageProps> = ({ onViewDetails }) => {
  const [filters, setFilters] = useState<CourseFilters>({
    search: '',
    level: '',
    technology: ''
  });

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                           course.description.toLowerCase().includes(filters.search.toLowerCase());
      const matchesLevel = !filters.level || course.level === filters.level;
      const matchesTechnology = !filters.technology || 
                               course.technologies.some(tech => 
                                 tech.toLowerCase().includes(filters.technology.toLowerCase())
                               );
      
      return matchesSearch && matchesLevel && matchesTechnology;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#00AEFF] via-[#0084CC] to-[#006BB3] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold">
                Professional Certification Courses
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed">
              Master cutting-edge technologies with our comprehensive certification training programs. 
              Build real-world skills and advance your career with industry-recognized certifications.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">{courses.length}+</div>
                <div className="text-blue-100">Expert-Led Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">180</div>
                <div className="text-blue-100">Hours Training</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="text-blue-100">Hands-on Learning</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Filter className="w-6 h-6 text-[#00AEFF]" />
            <h2 className="text-2xl font-bold text-gray-900">Find Your Perfect Course</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses, technologies..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00AEFF] focus:border-transparent transition-all duration-300 text-lg"
              />
            </div>
            
            <select
              value={filters.level}
              onChange={(e) => setFilters({ ...filters, level: e.target.value })}
              className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00AEFF] focus:border-transparent transition-all duration-300 text-lg"
            >
              {levels.map(level => (
                <option key={level} value={level === 'All Levels' ? '' : level}>
                  {level}
                </option>
              ))}
            </select>
            
            <select
              value={filters.technology}
              onChange={(e) => setFilters({ ...filters, technology: e.target.value })}
              className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#00AEFF] focus:border-transparent transition-all duration-300 text-lg"
            >
              <option value="">All Technologies</option>
              {technologies.map(tech => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>
          
          <div className="mt-6 flex items-center justify-between">
            <p className="text-gray-600 text-lg">
              Showing <span className="font-semibold text-[#00AEFF]">{filteredCourses.length}</span> of {courses.length} courses
            </p>
            <button
              onClick={() => setFilters({ search: '', level: '', technology: '' })}
              className="text-[#00AEFF] hover:text-[#0084CC] font-medium transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-16 h-16 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No courses found</h3>
            <p className="text-gray-600 text-lg mb-8">Try adjusting your filters to see more results.</p>
            <button
              onClick={() => setFilters({ search: '', level: '', technology: '' })}
              className="bg-[#00AEFF] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#0084CC] transition-colors"
            >
              Show All Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="absolute top-4 left-4">
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      course.level === 'Beginner' ? 'bg-green-500 text-white' :
                      course.level === 'Intermediate' ? 'bg-yellow-500 text-white' :
                      'bg-red-500 text-white'
                    }`}>
                      {course.level}
                    </span>
                  </div>
                  
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-bold text-gray-900">{course.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center space-x-2 mb-4">
                    <Trophy className="w-5 h-5 text-[#00AEFF]" />
                    <span className="text-[#00AEFF] font-bold text-sm uppercase tracking-wide">
                      Certification Training
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#00AEFF] transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                    {course.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {course.technologies.slice(0, 3).map((tech, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-[#00AEFF]/10 text-[#00AEFF] rounded-full text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                    {course.technologies.length > 3 && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold">
                        +{course.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span className="font-medium">{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span className="font-medium">{course.students.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-gray-900">
                        ₹{course.price.toLocaleString()}
                      </span>
                      {course.originalPrice && (
                        <span className="text-lg text-gray-500 line-through">
                          ₹{course.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    
                    <button
                      onClick={() => onViewDetails(course.id)}
                      className="group bg-[#00AEFF] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#0084CC] transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Call to Action Section */}
        <div className="mt-20 bg-gradient-to-r from-[#00AEFF] to-[#0084CC] rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have advanced their careers with our industry-recognized certification programs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-white text-[#00AEFF] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-lg">
              Start Learning Today
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-[#00AEFF] transition-colors">
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;