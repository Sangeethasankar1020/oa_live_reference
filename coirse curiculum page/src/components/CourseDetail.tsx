import React from 'react';
import { ArrowLeft, Clock, Users, Star, Trophy, CheckCircle, User, Calendar } from 'lucide-react';
import { Course } from '../types/course';

interface CourseDetailProps {
  course: Course;
  onBack: () => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ course, onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-[#00AEFF] hover:text-[#0084CC] font-medium mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Courses</span>
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="relative rounded-xl overflow-hidden mb-6">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                    course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {course.level} Level
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mb-4">
                <Trophy className="w-6 h-6 text-[#00AEFF]" />
                <span className="text-[#00AEFF] font-semibold">Professional Certification Training</span>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
              
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-gray-600">rating</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">{course.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-600">{course.duration}</span>
                </div>
              </div>
              
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                {course.fullDescription}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">What You'll Learn</h3>
                  <ul className="space-y-3">
                    {course.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Technologies Covered</h3>
                  <div className="flex flex-wrap gap-3">
                    {course.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className="px-4 py-2 bg-[#00AEFF]/10 text-[#00AEFF] rounded-lg font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Course Curriculum</h3>
                <div className="space-y-3">
                  {course.curriculum.map((topic, index) => (
                    <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-[#00AEFF] text-white rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <span className="text-gray-800 font-medium">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 sticky top-6">
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900">
                      ₹{course.price.toLocaleString()}
                    </span>
                    {course.originalPrice && (
                      <span className="text-xl text-gray-500 line-through">
                        ₹{course.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  {course.originalPrice && (
                    <div className="text-green-600 font-medium">
                      Save ₹{(course.originalPrice - course.price).toLocaleString()}
                    </div>
                  )}
                </div>
                
                <button className="w-full bg-[#00AEFF] text-white py-4 rounded-lg font-semibold text-lg hover:bg-[#0084CC] transition-colors mb-4">
                  Enroll Now
                </button>
                
                <button className="w-full border-2 border-[#00AEFF] text-[#00AEFF] py-3 rounded-lg font-semibold hover:bg-[#00AEFF] hover:text-white transition-colors mb-6">
                  Download Brochure
                </button>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-gray-400" />
                    <div>
                      <span className="text-sm text-gray-600">Instructor:</span>
                      <div className="font-medium text-gray-900">{course.instructor}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <span className="text-sm text-gray-600">Duration:</span>
                      <div className="font-medium text-gray-900">{course.duration}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Trophy className="w-5 h-5 text-gray-400" />
                    <div>
                      <span className="text-sm text-gray-600">Certification:</span>
                      <div className="font-medium text-gray-900">Industry Recognized</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;