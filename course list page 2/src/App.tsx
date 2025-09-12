import React, { useState } from 'react';
import Header from './components/Header';
import CourseCatalog from './components/CourseCatalog';
import CourseDetail from './components/CourseDetail';
import { sampleCourses } from './data/sampleCourses';

function App() {
  const [currentView, setCurrentView] = useState<'catalog' | 'detail'>('catalog');
  const [selectedCourse, setSelectedCourse] = useState(sampleCourses[0]);

  const handleViewDetails = (courseId: string) => {
    const course = sampleCourses.find(c => c.id === courseId);
    if (course) {
      setSelectedCourse(course);
      setCurrentView('detail');
    }
  };

  const handleBackToCourses = () => {
    setCurrentView('catalog');
  };

  const handleEnroll = (courseId: string) => {
    console.log('Enrolling in course:', courseId);
    alert(`Successfully enrolled in ${selectedCourse.title}!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        showBackButton={currentView === 'detail'}
        onBackClick={handleBackToCourses}
      />
      
      {currentView === 'catalog' ? (
        <CourseCatalog
          courses={sampleCourses}
          onViewDetails={handleViewDetails}
        />
      ) : (
        <CourseDetail
          course={selectedCourse}
          onEnroll={handleEnroll}
        />
      )}
    </div>
  );
}

export default App;