import React, { useState } from 'react';
import HomePage from './components/HomePage';
import WebinarSelection from './components/WebinarSelection';
import SingleWebinar from './components/SingleWebinar';
import { WebinarData } from './types/webinar';

const mockWebinars: WebinarData[] = [
  {
    id: '1',
    title: 'AI in App Building: The Hack Every College Student Needs to Know',
    date: '2025-01-25',
    time: '10:00 AM IST',
    duration: '2 hours',
    instructor: 'Priya Sharma',
    instructorImage: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    thumbnail: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    description: 'Master the latest AI tools and techniques to build next-generation applications.',
    tags: ['AI', 'App Development', 'Career Growth'],
    registeredCount: 1247,
    maxCapacity: 2000,
    isLive: false,
    featured: true
  },
  {
    id: '2',
    title: 'Full Stack Development Roadmap 2025',
    date: '2025-01-28',
    time: '2:00 PM IST',
    duration: '1.5 hours',
    instructor: 'Arjun Kumar',
    instructorImage: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    thumbnail: 'https://images.pexels.com/photos/574077/pexels-photo-574077.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    description: 'Complete roadmap to become a full stack developer in 2025 with industry insights.',
    tags: ['Full Stack', 'Web Development', 'Career'],
    registeredCount: 892,
    maxCapacity: 1500,
    isLive: false,
    featured: false
  },
  {
    id: '3',
    title: 'Data Science Career Blueprint',
    date: '2025-02-01',
    time: '11:00 AM IST',
    duration: '2.5 hours',
    instructor: 'Dr. Sneha Reddy',
    instructorImage: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    thumbnail: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    description: 'From beginner to data scientist - learn the complete journey and skills required.',
    tags: ['Data Science', 'Analytics', 'Career Switch'],
    registeredCount: 675,
    maxCapacity: 1200,
    isLive: false,
    featured: false
  },
  {
    id: '4',
    title: 'Cloud Computing Essentials',
    date: '2025-02-05',
    time: '4:00 PM IST',
    duration: '2 hours',
    instructor: 'Rahul Menon',
    instructorImage: 'https://images.pexels.com/photos/3778966/pexels-photo-3778966.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    thumbnail: 'https://images.pexels.com/photos/451844/pexels-photo-451844.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    description: 'Master AWS, Azure, and Google Cloud platforms for modern development.',
    tags: ['Cloud Computing', 'AWS', 'DevOps'],
    registeredCount: 523,
    maxCapacity: 1000,
    isLive: false,
    featured: false
  }
];

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'selection' | 'single'>('home');
  const [selectedWebinar, setSelectedWebinar] = useState<WebinarData | null>(null);

  const handleSingleWebinar = () => {
    // For single webinar flow, we'll use the featured webinar
    const featuredWebinar = mockWebinars.find(w => w.featured);
    if (featuredWebinar) {
      setSelectedWebinar(featuredWebinar);
      setCurrentView('single');
    }
  };

  const handleMultipleWebinars = () => {
    setCurrentView('selection');
  };

  const handleWebinarSelect = (webinar: WebinarData) => {
    setSelectedWebinar(webinar);
    setCurrentView('single');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedWebinar(null);
  };

  const handleBackToSelection = () => {
    setCurrentView('selection');
    setSelectedWebinar(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {currentView === 'home' && (
        <HomePage
          onSingleWebinar={handleSingleWebinar}
          onMultipleWebinars={handleMultipleWebinars}
          featuredWebinar={mockWebinars.find(w => w.featured)}
        />
      )}
      
      {currentView === 'selection' && (
        <WebinarSelection
          webinars={mockWebinars}
          onWebinarSelect={handleWebinarSelect}
          onBackToHome={handleBackToHome}
        />
      )}
      
      {currentView === 'single' && selectedWebinar && (
        <SingleWebinar
          webinar={selectedWebinar}
          onBack={currentView === 'selection' ? handleBackToSelection : handleBackToHome}
        />
      )}
    </div>
  );
}

export default App;