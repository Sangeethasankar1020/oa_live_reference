import { Course } from '../types/course';

export const courses: Course[] = [
  {
    id: 'mern-stack',
    title: 'MERN Stack Certification Training',
    description: 'The MERN stack is a popular technology stack used for building web applications. It consists of four key technologies: MongoDB, Express.js, React.js, and Node.js.',
    fullDescription: 'Master the complete MERN stack development with hands-on projects. Learn to build modern, scalable web applications using MongoDB, Express.js, React.js, and Node.js. This comprehensive course covers everything from database design to deployment.',
    duration: '180 HRS',
    level: 'Intermediate',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Complete Full-Stack Development',
      'Real-world Projects',
      'Industry Best Practices',
      'Deployment Strategies',
      'API Development'
    ],
    curriculum: [
      'MongoDB Database Design',
      'Express.js Server Development',
      'React.js Frontend Development',
      'Node.js Backend Development',
      'Authentication & Security',
      'Deployment & DevOps'
    ],
    price: 15999,
    originalPrice: 25999,
    rating: 4.8,
    students: 2847,
    instructor: 'Sarah Johnson'
  },
  {
    id: 'mean-stack',
    title: 'MEAN Stack Certification Training',
    description: 'The MEAN stack is a collection of JavaScript-based technologies used for building dynamic web applications. It consists of MongoDB, Express.js, Angular, and Node.js.',
    fullDescription: 'Become proficient in MEAN stack development with our comprehensive certification program. Build dynamic, responsive web applications using MongoDB, Express.js, Angular, and Node.js with real-world project experience.',
    duration: '180 HRS',
    level: 'Intermediate',
    technologies: ['MongoDB', 'Express.js', 'Angular', 'Node.js'],
    image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Angular Framework Mastery',
      'TypeScript Development',
      'RESTful API Design',
      'Database Integration',
      'Testing & Optimization'
    ],
    curriculum: [
      'MongoDB Fundamentals',
      'Express.js Framework',
      'Angular Development',
      'Node.js Backend',
      'Full-Stack Integration',
      'Testing & Deployment'
    ],
    price: 15999,
    originalPrice: 25999,
    rating: 4.7,
    students: 1923,
    instructor: 'Michael Chen'
  },
  {
    id: 'python-django',
    title: 'Python & Django Framework Certification',
    description: 'This course is designed to teach web application development with Python. Through hands-on practical experience, master Django framework for robust web development.',
    fullDescription: 'Comprehensive Python and Django certification program that takes you from basics to advanced web development. Learn to build scalable, secure web applications with Python and Django framework.',
    duration: '180 HRS',
    level: 'Beginner',
    technologies: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS'],
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Python Programming Fundamentals',
      'Django Framework Mastery',
      'Database Integration',
      'Web Security Implementation',
      'RESTful API Development'
    ],
    curriculum: [
      'Python Fundamentals',
      'Django Framework',
      'Models & Databases',
      'Views & Templates',
      'Authentication & Security',
      'API Development'
    ],
    price: 14999,
    originalPrice: 22999,
    rating: 4.9,
    students: 3456,
    instructor: 'Emma Rodriguez'
  },
  {
    id: 'java-fullstack',
    title: 'Java Fullstack Certification Training',
    description: 'The full stack developer definition is someone who can work on both the back-end and front-end of systems. Master comprehensive Java development from frontend to backend.',
    fullDescription: 'Complete Java Full Stack certification covering both frontend and backend development. Learn Spring Boot, React, databases, and modern development practices to become a versatile Java developer.',
    duration: '200 HRS',
    level: 'Intermediate',
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL', 'Maven'],
    image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Core Java Programming',
      'Spring Boot Framework',
      'React Frontend Development',
      'Database Design',
      'Microservices Architecture'
    ],
    curriculum: [
      'Core Java Concepts',
      'Spring Boot Development',
      'React.js Frontend',
      'Database Management',
      'Microservices Design',
      'Testing & Deployment'
    ],
    price: 17999,
    originalPrice: 28999,
    rating: 4.8,
    students: 2134,
    instructor: 'David Kumar'
  },
  {
    id: 'react-native',
    title: 'React Native Mobile Development',
    description: 'Learn to build cross-platform mobile applications using React Native. Master mobile development with JavaScript and create apps for both iOS and Android platforms.',
    fullDescription: 'Comprehensive React Native course for mobile app development. Build cross-platform mobile applications with JavaScript, covering navigation, state management, and native device features.',
    duration: '150 HRS',
    level: 'Intermediate',
    technologies: ['React Native', 'JavaScript', 'Redux', 'Firebase'],
    image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'Cross-Platform Development',
      'Native Device Features',
      'State Management',
      'Push Notifications',
      'App Store Deployment'
    ],
    curriculum: [
      'React Native Fundamentals',
      'Navigation & Routing',
      'State Management',
      'Native APIs',
      'Performance Optimization',
      'Publishing Apps'
    ],
    price: 16999,
    originalPrice: 24999,
    rating: 4.6,
    students: 1567,
    instructor: 'Lisa Park'
  },
  {
    id: 'devops-aws',
    title: 'DevOps & AWS Cloud Certification',
    description: 'Master DevOps practices and AWS cloud services. Learn CI/CD, containerization, infrastructure as code, and cloud deployment strategies for modern applications.',
    fullDescription: 'Complete DevOps and AWS certification program covering automation, cloud infrastructure, containerization, and deployment strategies. Master tools like Docker, Kubernetes, and AWS services.',
    duration: '160 HRS',
    level: 'Advanced',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
    image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: [
      'AWS Cloud Services',
      'Docker Containerization',
      'Kubernetes Orchestration',
      'CI/CD Pipelines',
      'Infrastructure as Code'
    ],
    curriculum: [
      'AWS Fundamentals',
      'Docker & Containers',
      'Kubernetes Management',
      'CI/CD with Jenkins',
      'Infrastructure Automation',
      'Monitoring & Logging'
    ],
    price: 18999,
    originalPrice: 29999,
    rating: 4.7,
    students: 987,
    instructor: 'Alex Thompson'
  }
];

export const technologies = [
  'JavaScript', 'Python', 'Java', 'React', 'Angular', 'Node.js', 
  'MongoDB', 'MySQL', 'AWS', 'Docker', 'Django', 'Spring Boot'
];

export const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];