import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CourseCatalog } from './components/CourseCatalog';
import { CourseDetail } from './components/CourseDetail';
import { courses } from './data/courses';

function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const handleCourseSelect = (courseId: string) => {
    setSelectedCourseId(courseId);
  };

  const handleBackToCatalog = () => {
    setSelectedCourseId(null);
  };

  const selectedCourse = selectedCourseId ? courses.find(course => course.id === selectedCourseId) : null;

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            selectedCourse ? (
              <CourseDetail 
                course={selectedCourse} 
                onBack={handleBackToCatalog} 
              />
            ) : (
              <CourseCatalog 
                courses={courses} 
                onCourseSelect={handleCourseSelect} 
              />
            )
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;