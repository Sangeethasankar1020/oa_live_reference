import React from 'react';
import { ArrowLeft, Clock, Users, Award, CheckCircle, Play, Download, Star, Globe, Calendar } from 'lucide-react';
import { Course } from '../types/Course';

interface CourseDetailProps {
  course: Course;
  onBack: () => void;
}

const categoryColors = {
  mern: {
    primary: 'bg-emerald-500',
    secondary: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    hover: 'hover:bg-emerald-600'
  },
  mean: {
    primary: 'bg-blue-500',
    secondary: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    hover: 'hover:bg-blue-600'
  },
  python: {
    primary: 'bg-yellow-500',
    secondary: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-700',
    hover: 'hover:bg-yellow-600'
  },
  java: {
    primary: 'bg-orange-500',
    secondary: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
    hover: 'hover:bg-orange-600'
  }
};

export const CourseDetail: React.FC<CourseDetailProps> = ({ course, onBack }) => {
  const colors = categoryColors[course.category];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 mb-4"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back to Courses</span>
          </button>
        </div>
      </div>

      {/* Course Hero Section */}
      <div className={`${colors.primary} text-white relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -ml-32 -mb-32"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-white bg-opacity-20 text-white">
                  {course.certification}
                </span>
                <div className="flex items-center gap-2">
                  <Clock size={18} />
                  <span className="font-medium">{course.duration}</span>
                </div>
              </div>
              
              <h1 className="text-5xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-white text-opacity-90 mb-6 leading-relaxed">
                {course.detailedDescription}
              </p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                {course.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-lg bg-white bg-opacity-20 text-white font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-8 text-gray-900">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-3xl font-bold text-gray-900">₹{course.pricing.discounted.toLocaleString()}</span>
                  <span className="text-lg text-gray-500 line-through">₹{course.pricing.original.toLocaleString()}</span>
                </div>
                <p className="text-sm text-gray-600">or ₹{Math.round(course.pricing.discounted / course.pricing.installments).toLocaleString()}/month for {course.pricing.installments} months</p>
              </div>

              <div className="space-y-4 mb-8">
                <button className={`w-full py-4 px-6 rounded-lg font-semibold text-white ${colors.primary} ${colors.hover} transition-all duration-200 flex items-center justify-center gap-2 shadow-lg`}>
                  <Play size={20} />
                  Enroll Now
                </button>
                <button className="w-full py-4 px-6 rounded-lg font-semibold text-gray-700 border-2 border-gray-300 hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-2">
                  <Download size={20} />
                  Download Brochure
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>Lifetime access to materials</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>Industry certification</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>Career placement support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={16} className="text-green-500" />
                  <span>Live project experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Learning Outcomes */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">What You'll Learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.learningOutcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
                    <CheckCircle size={20} className={`${colors.text} mt-0.5 flex-shrink-0`} />
                    <span className="text-gray-700">{outcome}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Curriculum */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Course Curriculum</h2>
              <div className="space-y-6">
                {course.curriculum.map((module, index) => (
                  <div key={module.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className={`${colors.secondary} ${colors.border} border-l-4 p-6`}>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-gray-900">
                          Module {index + 1}: {module.title}
                        </h3>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock size={16} />
                          <span className="text-sm font-medium">{module.duration}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Topics Covered:</h4>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {module.topics.map((topic, topicIndex) => (
                              <li key={topicIndex} className="flex items-center gap-2 text-gray-700">
                                <div className={`w-2 h-2 rounded-full ${colors.primary}`}></div>
                                <span className="text-sm">{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        {module.projects && (
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2">Hands-on Projects:</h4>
                            <ul className="space-y-1">
                              {module.projects.map((project, projectIndex) => (
                                <li key={projectIndex} className="flex items-center gap-2 text-gray-700">
                                  <Star size={14} className={`${colors.text}`} />
                                  <span className="text-sm font-medium">{project}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Prerequisites */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Prerequisites</h2>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <ul className="space-y-3">
                  {course.prerequisites.map((prerequisite, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{prerequisite}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Instructor */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Instructor</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900">{course.instructor.name}</h4>
                  <p className="text-gray-600 text-sm">{course.instructor.experience}</p>
                </div>
                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Expertise:</h5>
                  <div className="flex flex-wrap gap-2">
                    {course.instructor.expertise.map((skill, index) => (
                      <span
                        key={index}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${colors.secondary} ${colors.text}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Course Features */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Course Features</h3>
              <ul className="space-y-3">
                {course.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Course Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Clock size={20} className="text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{course.duration}</p>
                    <p className="text-sm text-gray-600">Total Duration</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users size={20} className="text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">Live Sessions</p>
                    <p className="text-sm text-gray-600">Interactive Learning</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Award size={20} className="text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">Certification</p>
                    <p className="text-sm text-gray-600">Industry Recognized</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Globe size={20} className="text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">Both Formats</p>
                    <p className="text-sm text-gray-600">Online & Materials</p>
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