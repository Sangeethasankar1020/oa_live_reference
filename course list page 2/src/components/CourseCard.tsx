import React from "react";
import { Clock, Users, Award } from "lucide-react";
import { Course } from "../types/course";

interface CourseCardProps {
  course: Course;
  onViewDetails?: (courseId: string) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onViewDetails }) => {
  const discountPercentage = course.originalPrice
    ? Math.round(
        ((course.originalPrice - course.price) / course.originalPrice) * 100
      )
    : 0;

  const getTechIcon = (tech: string) => {
    const iconMap: { [key: string]: string } = {
      MongoDB: "🍃",
      Express: "⚡",
      React: "⚛️",
      "Node.js": "🟢",
      JavaScript: "📜",
      TypeScript: "📘",
      Python: "🐍",
      SQL: "🗄️",
    };
    return iconMap[tech] || "💻";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden max-w-sm mx-auto group hover:-translate-y-1">
      {/* Course Header */}
      <div className="relative h-48 bg-gradient-to-br from-[#00AEFF] to-[#034E72] p-6">
        {/* Certification Badge */}
        <div className="absolute top-4 left-4">
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-3 py-1">
            <span className="text-white text-xs font-medium">
              Certification Program
            </span>
          </div>
        </div>

        {/* Certified Badge */}
        {course.certification && (
          <div className="absolute top-4 right-4">
            <div className="bg-orange-400 rounded-full px-3 py-1 flex items-center gap-1">
              <Award className="w-3 h-3 text-white" />
              <span className="text-white text-xs font-bold">Certified</span>
            </div>
          </div>
        )}

        {/* Tech Stack Icons */}
        <div className="absolute bottom-16 left-6 flex items-center gap-3">
          {course.tags.slice(0, 4).map((tech, index) => (
            <div
              key={index}
              className="w-10 h-10 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg flex items-center justify-center"
            >
              <span className="text-lg">{getTechIcon(tech)}</span>
            </div>
          ))}
        </div>

        {/* Course Title */}
        <div className="absolute bottom-6 left-6 right-6">
          <h3 className="text-white text-xl font-bold leading-tight">
            {course.title}
          </h3>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {course.description}
        </p>

        {/* Technologies Covered */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-800 mb-3">
            Technologies Covered
          </h4>
          <div className="flex flex-wrap gap-2">
            {course.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#00AEFF] bg-opacity-10 text-[#00AEFF] rounded-full text-xs font-medium border border-[#00AEFF] border-opacity-20"
              >
                {tag}
              </span>
            ))}
            {course.tags.length > 3 && (
              <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                +{course.tags.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Course Stats */}
        <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{course.enrolled.toLocaleString()}</span>
          </div>
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              ₹{course.price.toLocaleString()}
            </span>
            {course.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ₹{course.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          {discountPercentage > 0 && (
            <span className="text-[#00AEFF] text-sm font-semibold">
              {discountPercentage}% OFF
            </span>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={() => onViewDetails?.(course.id)}
          className="w-full py-3 bg-[#00AEFF] hover:bg-[#034E72] text-white font-semibold rounded-lg transition-all duration-200"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
