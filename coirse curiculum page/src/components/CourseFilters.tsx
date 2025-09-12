import React from 'react';
import { Search, Filter } from 'lucide-react';
import { CourseFilters as Filters } from '../types/course';
import { technologies, levels } from '../data/courses';

interface CourseFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

const CourseFilters: React.FC<CourseFiltersProps> = ({ filters, onFiltersChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
      <div className="flex items-center space-x-2 mb-4">
        <Filter className="w-5 h-5 text-[#00AEFF]" />
        <h3 className="text-lg font-semibold text-gray-900">Filter Courses</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
            value={filters.search}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-transparent transition-colors"
          />
        </div>
        
        <select
          value={filters.level}
          onChange={(e) => onFiltersChange({ ...filters, level: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-transparent transition-colors"
        >
          {levels.map(level => (
            <option key={level} value={level === 'All Levels' ? '' : level}>
              {level}
            </option>
          ))}
        </select>
        
        <select
          value={filters.technology}
          onChange={(e) => onFiltersChange({ ...filters, technology: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00AEFF] focus:border-transparent transition-colors"
        >
          <option value="">All Technologies</option>
          {technologies.map(tech => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default CourseFilters;