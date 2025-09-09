import React from 'react';
import { Download, Star, Users, Clock, Award } from 'lucide-react';

interface CourseDetailPageProps {
  onEnroll: () => void;
}

export default function CourseDetailPage({ onEnroll }: CourseDetailPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back to Courses */}
      <div className="mb-6">
        <button className="text-cyan-600 hover:text-cyan-700 flex items-center space-x-2 transition-colors">
          <span>← Back to Courses</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-white mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold">M</span>
                </div>
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold">E</span>
                </div>
                <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold">R</span>
                </div>
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold">N</span>
                </div>
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4">MERN STACK</h1>
            <h2 className="text-2xl mb-4">CERTIFICATION TRAINING</h2>
            <div className="flex items-center space-x-6 text-sm">
              <span className="bg-white/20 px-3 py-1 rounded-full">Professional Certification Training</span>
            </div>
          </div>

          {/* Course Details */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">What you'll learn</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Master MongoDB database design and operations</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Build RESTful APIs with Express.js</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Create dynamic user interfaces with React</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Server-side development with Node.js</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Full-stack application deployment</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2"></div>
                <span className="text-gray-700">Industry best practices and patterns</span>
              </div>
            </div>
          </div>

          {/* Course Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <Users className="w-8 h-8 text-cyan-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">2,500+</div>
              <div className="text-gray-600 text-sm">Students</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <Clock className="w-8 h-8 text-cyan-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">40 Hours</div>
              <div className="text-gray-600 text-sm">Duration</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <Star className="w-8 h-8 text-cyan-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">4.8/5</div>
              <div className="text-gray-600 text-sm">Rating</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <Award className="w-8 h-8 text-cyan-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">Certificate</div>
              <div className="text-gray-600 text-sm">Included</div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl font-bold text-gray-900">₹ 36,000</span>
                <span className="text-lg text-gray-500 line-through">₹40,000</span>
              </div>
              <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium inline-block">
                10% OFF
              </div>
            </div>

            <button
              onClick={onEnroll}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-colors mb-4"
            >
              Enroll Now
            </button>

            <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}