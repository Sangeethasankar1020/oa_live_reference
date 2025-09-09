import React, { useState } from 'react';
import { CourseList } from './components/CourseList';
import { CourseDetail } from './components/CourseDetail';
import { Header } from './components/Header';

export type Course = {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  duration: string;
  level: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  students: number;
  instructor: {
    name: string;
    avatar: string;
    rating: number;
    courses: number;
  };
  modules: Array<{
    id: string;
    title: string;
    lessons: number;
    duration: string;
    topics: string[];
  }>;
  whatYouLearn: string[];
  prerequisites: string[];
  tags: string[];
};

const sampleCourses: Course[] = [
  {
    id: '1',
    title: 'MERN Stack Certification Training',
    description: 'Four key technologies MongoDB, Express.js, React, and Node.js allows to be expert in front-end technology, back-end development, and their integration.',
    price: 36000,
    originalPrice: 40000,
    duration: '185 HRS',
    level: 'Intermediate',
    category: 'Full Stack',
    image: 'https://images.pexels.com/photos/177598/pexels-photo-177598.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    reviews: 2847,
    students: 12500,
    instructor: {
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      rating: 4.9,
      courses: 12
    },
    modules: [
      {
        id: '1',
        title: 'JavaScript Fundamentals & ES6+',
        lessons: 15,
        duration: '45 hrs',
        topics: ['Variables and Data Types', 'Functions and Arrow Functions', 'Async/await and Promises', 'ES6+ Features']
      },
      {
        id: '2',
        title: 'React.js Development',
        lessons: 20,
        duration: '60 hrs',
        topics: ['Components and JSX', 'State Management', 'React Hooks', 'Context API']
      },
      {
        id: '3',
        title: 'Node.js & Express Backend',
        lessons: 18,
        duration: '50 hrs',
        topics: ['Server Setup', 'REST APIs', 'Database Integration', 'Authentication']
      },
      {
        id: '4',
        title: 'MongoDB & Database Design',
        lessons: 12,
        duration: '30 hrs',
        topics: ['Database Modeling', 'CRUD Operations', 'Aggregation', 'Performance Optimization']
      }
    ],
    whatYouLearn: [
      'Build full-stack web applications using MERN stack',
      'Create RESTful APIs with Node.js and Express',
      'Design and implement MongoDB databases',
      'Develop responsive user interfaces with React',
      'Implement user authentication and authorization',
      'Deploy applications to cloud platforms',
      'Use Git for version control and collaboration',
      'Apply best practices for code organization'
    ],
    prerequisites: [
      'Basic understanding of HTML, CSS, and JavaScript',
      'Familiarity with programming concepts',
      'Basic knowledge of web development principles'
    ],
    tags: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express']
  },
  {
    id: '2',
    title: 'Advanced React Development',
    description: 'Master advanced React concepts including performance optimization, testing, and modern development patterns.',
    price: 28000,
    originalPrice: 32000,
    duration: '120 HRS',
    level: 'Advanced',
    category: 'Frontend',
    image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.7,
    reviews: 1923,
    students: 8200,
    instructor: {
      name: 'Mike Chen',
      avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      rating: 4.8,
      courses: 8
    },
    modules: [
      {
        id: '1',
        title: 'Advanced React Patterns',
        lessons: 12,
        duration: '30 hrs',
        topics: ['Higher-Order Components', 'Render Props', 'Compound Components', 'Custom Hooks']
      },
      {
        id: '2',
        title: 'State Management',
        lessons: 15,
        duration: '40 hrs',
        topics: ['Redux Toolkit', 'Zustand', 'Context Optimization', 'State Machines']
      },
      {
        id: '3',
        title: 'Performance Optimization',
        lessons: 10,
        duration: '25 hrs',
        topics: ['React.memo', 'useMemo & useCallback', 'Code Splitting', 'Bundle Optimization']
      },
      {
        id: '4',
        title: 'Testing & Quality Assurance',
        lessons: 8,
        duration: '25 hrs',
        topics: ['Jest & React Testing Library', 'Component Testing', 'Integration Tests', 'E2E Testing']
      }
    ],
    whatYouLearn: [
      'Implement advanced React design patterns',
      'Optimize React application performance',
      'Master state management with modern tools',
      'Write comprehensive tests for React applications',
      'Build scalable and maintainable codebases',
      'Deploy and monitor production applications'
    ],
    prerequisites: [
      'Solid understanding of React fundamentals',
      'Experience with JavaScript ES6+',
      'Basic knowledge of testing concepts'
    ],
    tags: ['React', 'JavaScript', 'Performance', 'Testing', 'Redux']
  },
  {
    id: '3',
    title: 'Node.js Backend Mastery',
    description: 'Comprehensive backend development with Node.js, Express, and modern database technologies.',
    price: 32000,
    originalPrice: 36000,
    duration: '150 HRS',
    level: 'Intermediate',
    category: 'Backend',
    image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.6,
    reviews: 1567,
    students: 6800,
    instructor: {
      name: 'Alex Rivera',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      rating: 4.7,
      courses: 15
    },
    modules: [
      {
        id: '1',
        title: 'Node.js Fundamentals',
        lessons: 14,
        duration: '35 hrs',
        topics: ['Event Loop', 'Modules & NPM', 'File System', 'Streams & Buffers']
      },
      {
        id: '2',
        title: 'Express.js Framework',
        lessons: 16,
        duration: '40 hrs',
        topics: ['Routing & Middleware', 'Error Handling', 'Security Best Practices', 'API Design']
      },
      {
        id: '3',
        title: 'Database Integration',
        lessons: 18,
        duration: '45 hrs',
        topics: ['MongoDB & Mongoose', 'PostgreSQL & Prisma', 'Database Migrations', 'Query Optimization']
      },
      {
        id: '4',
        title: 'Advanced Backend Concepts',
        lessons: 12,
        duration: '30 hrs',
        topics: ['Microservices', 'Message Queues', 'Caching Strategies', 'Load Balancing']
      }
    ],
    whatYouLearn: [
      'Build robust REST APIs with Node.js and Express',
      'Implement authentication and authorization systems',
      'Design and optimize database schemas',
      'Handle file uploads and processing',
      'Implement real-time features with WebSockets',
      'Deploy and scale backend applications'
    ],
    prerequisites: [
      'Basic JavaScript knowledge',
      'Understanding of HTTP protocols',
      'Basic command line usage'
    ],
    tags: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'API']
  }
];

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  if (selectedCourse) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <CourseDetail 
          course={selectedCourse} 
          onBack={() => setSelectedCourse(null)} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <CourseList 
        courses={sampleCourses} 
        onCourseSelect={setSelectedCourse} 
      />
    </div>
  );
}

export default App;