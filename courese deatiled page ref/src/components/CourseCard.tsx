import React from 'react';
import { Clock, Play, Download, Code, Database, Server, Globe } from 'lucide-react';
import { Course } from '../types/Course';

interface CourseCardProps {
  course: Course;
  onViewDetails: (courseId: string) => void;
}

const categoryColors = {
  mern: {
    primary: 'bg-emerald-500',
    secondary: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    hover: 'hover:bg-emerald-500'
  },
  mean: {
    primary: 'bg-blue-500',
    secondary: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    hover: 'hover:bg-blue-500'
  },
  python: {
    primary: 'bg-yellow-500',
    secondary: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-700',
    hover: 'hover:bg-yellow-500'
  },
  java: {
    primary: 'bg-orange-500',
    secondary: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
    hover: 'hover:bg-orange-500'
  }
};

const getTechIcon = (tech: string) => {
  const iconProps = { size: 20, className: "text-gray-600" };
  switch (tech.toLowerCase()) {
    case 'mongodb':
      return <Database {...iconProps} />;
    case 'express.js':
    case 'node.js':
      return <Server {...iconProps} />;
    case 'react':
    case 'angular':
      return <Globe {...iconProps} />;
    default:
      return <Code {...iconProps} />;
  }
};

export const CourseCard: React.FC<CourseCardProps> = ({ course, onViewDetails }) => {
  const colors = categoryColors[course.category];
  
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group">
      {/* Course Header */}
      <div className={`${colors.primary} px-6 py-8 text-white relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white bg-opacity-20 text-white">
              Certification Program
            </span>
            <div className="flex items-center gap-1 text-white text-opacity-90">
              <Clock size={16} />
              <span className="text-sm font-medium">{course.duration}</span>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold mb-2">{course.title}</h3>
          <p className="text-white text-opacity-90 font-medium">{course.subtitle}</p>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        <p className="text-gray-600 leading-relaxed mb-6 text-sm line-clamp-3">
          {course.description}
        </p>

        {/* Technologies */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Technologies Covered</h4>
          <div className="flex flex-wrap gap-2">
            {course.technologies.map((tech, index) => (
              <div
                key={index}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg ${colors.secondary} ${colors.border} border`}
              >
                {getTechIcon(tech)}
                <span className={`text-xs font-medium ${colors.text}`}>{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button 
            onClick={() => onViewDetails(course.id)}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold text-white ${colors.primary} ${colors.hover} transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-lg`}
          >
            <Play size={16} />
            View Details
          </button>
          <button className={`flex-1 py-3 px-4 rounded-lg font-semibold ${colors.text} border-2 ${colors.border} ${colors.secondary} hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-2`}>
            <Download size={16} />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
};