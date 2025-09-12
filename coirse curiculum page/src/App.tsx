import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CoursesPage from './components/CoursesPage';
import CourseDetail from './components/CourseDetail';
import { courses } from './data/courses';
import { Course } from './types/course';

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleViewDetails = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (course) {
      setSelectedCourse(course);
    }
  };

  const handleBack = () => {
    setSelectedCourse(null);
  };

  if (selectedCourse) {
    return (
      <div>
        <Header />
        <CourseDetail course={selectedCourse} onBack={handleBack} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CoursesPage onViewDetails={handleViewDetails} />
    </div>
  );
}

export default App;