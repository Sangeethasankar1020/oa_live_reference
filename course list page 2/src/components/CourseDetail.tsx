import React from 'react';
import { Clock, Users, CheckCircle, Download } from 'lucide-react';
import { Course } from '../types/course';

interface CourseDetailProps {
  course: Course;
  onEnroll?: (courseId: string) => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ course, onEnroll }) => {
  const discountPercentage = course.originalPrice 
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0;

  const getTechIcon = (tech: string) => {
    const iconMap: { [key: string]: string } = {
      'MongoDB': '🍃',
      'Express': '⚡',
      'React': '⚛️',
      'Node.js': '🟢',
      'JavaScript': '📜',
      'TypeScript': '📘',
      'Python': '🐍',
      'SQL': '🗄️',
    };
    return iconMap[tech] || '💻';
  };

  const learningOutcomes = [
    'Build full-stack web applications using MERN stack',
    'Master MongoDB database design and operations',
    'Create REST APIs with Express.js and Node.js',
    'Develop responsive UIs with React.js',
    'Implement authentication and authorization',
    'Deploy applications to cloud platforms'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
              <div className="relative h-64 bg-gradient-to-br from-[#00AEFF] to-[#034E72] p-8">
                {/* Certification Badge */}
                <div className="absolute top-6 left-6">
                  <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-4 py-2">
                    <span className="text-white text-sm font-medium">Professional Certification Training</span>
                  </div>
                </div>

                {/* Tech Stack Icons */}
                <div className="absolute bottom-16 left-8 flex items-center gap-4">
                  {course.tags.slice(0, 4).map((tech, index) => (
                    <div key={index} className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                      <span className="text-2xl">{getTechIcon(tech)}</span>
                    </div>
                  ))}
                </div>

                {/* Course Title */}
                <div className="absolute bottom-8 left-8 right-8">
                  <h1 className="text-white text-3xl font-bold leading-tight">
                    {course.title}
                  </h1>
                </div>
              </div>

              <div className="p-8">
                <p className="text-gray-600 leading-relaxed mb-6">
                  {course.description}
                </p>

                {/* Technologies You'll Learn */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Technologies You'll Learn</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {course.tags.map((tech, index) => (
                      <div key={index} className="bg-[#00AEFF] bg-opacity-10 border border-[#00AEFF] border-opacity-20 rounded-lg p-3 text-center">
                        <span className="text-[#00AEFF] font-medium text-sm">{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Course Duration Info */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-600 mb-2">Course Duration</h4>
                      <p className="text-lg font-bold text-gray-900">5-6 Months</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-600 mb-2">Total Hours</h4>
                      <p className="text-lg font-bold text-gray-900">180 Hours</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Pricing Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-3xl font-bold text-gray-900">
                    ₹{course.price.toLocaleString()}
                  </span>
                  {course.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">
                      ₹{course.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                {discountPercentage > 0 && (
                  <span className="inline-block bg-[#00AEFF] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {discountPercentage}% OFF
                  </span>
                )}
              </div>

              <button
                onClick={() => onEnroll?.(course.id)}
                className="w-full py-4 bg-[#00AEFF] hover:bg-[#034E72] text-white font-bold rounded-lg transition-all duration-200 mb-4 text-lg"
              >
                Enroll Now
              </button>

              <button className="w-full py-3 bg-[#00AEFF] bg-opacity-10 text-[#00AEFF] font-semibold rounded-lg hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>

            {/* What You'll Learn */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">What you'll learn</h3>
              <div className="space-y-3">
                {learningOutcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm leading-relaxed">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;