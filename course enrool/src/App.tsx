import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import CourseDetailPage from './components/CourseDetailPage';
import EnrollmentModal from './components/EnrollmentModal';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  enrolledCourses: string[];
}

function App() {
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'course' | 'dashboard'>('course');

  // Check for existing user session
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleEnroll = () => {
    if (user) {
      // User is logged in, proceed with enrollment
      const updatedUser = {
        ...user,
        enrolledCourses: [...user.enrolledCourses, 'mern-stack-certification']
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setCurrentView('dashboard');
    } else {
      // Show enrollment modal for authentication
      setShowEnrollModal(true);
    }
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setShowEnrollModal(false);
    setShowAuthModal(false);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setCurrentView('course');
  };

  const openAuthModal = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  if (currentView === 'dashboard' && user) {
    return (
      <Dashboard 
        user={user} 
        onLogout={handleLogout}
        onBackToCourse={() => setCurrentView('course')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        user={user} 
        onLogin={openAuthModal}
        onLogout={handleLogout}
        onDashboard={() => setCurrentView('dashboard')}
      />
      <CourseDetailPage onEnroll={handleEnroll} />
      
      {showEnrollModal && (
        <EnrollmentModal
          onClose={() => setShowEnrollModal(false)}
          onLogin={handleLogin}
        />
      )}

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
          onModeChange={setAuthMode}
        />
      )}
    </div>
  );
}

export default App;