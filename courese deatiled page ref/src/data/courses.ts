import { Course } from '../types/Course';

export const courses: Course[] = [
  {
    id: 'mern-stack',
    title: 'MERN STACK',
    subtitle: 'Certification Training',
    description: 'The MERN stack is a popular technology stack used for building web applications. It consists of four key technologies: MongoDB, Express.js, React, and Node.js.',
    detailedDescription: 'Master the complete MERN stack development with our comprehensive certification program. This course covers everything from database design with MongoDB to building dynamic user interfaces with React, creating robust APIs with Express.js, and server-side development with Node.js. You\'ll work on real-world projects and build a complete full-stack application from scratch.',
    duration: '180 HRS',
    category: 'mern',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    prerequisites: [
      'Basic understanding of HTML, CSS, and JavaScript',
      'Familiarity with programming concepts',
      'Basic knowledge of web development principles'
    ],
    learningOutcomes: [
      'Build complete full-stack web applications using MERN stack',
      'Design and implement RESTful APIs with Express.js',
      'Create dynamic user interfaces with React and modern JavaScript',
      'Work with MongoDB for database operations and data modeling',
      'Deploy applications to cloud platforms',
      'Implement authentication and authorization systems',
      'Follow industry best practices for code organization and testing'
    ],
    curriculum: [
      {
        id: 'module-1',
        title: 'JavaScript Fundamentals & ES6+',
        duration: '25 HRS',
        topics: [
          'Modern JavaScript features (ES6+)',
          'Asynchronous JavaScript (Promises, Async/Await)',
          'DOM manipulation and event handling',
          'JavaScript modules and bundling'
        ],
        projects: ['Interactive JavaScript Calculator', 'DOM Manipulation Project']
      },
      {
        id: 'module-2',
        title: 'React Development',
        duration: '45 HRS',
        topics: [
          'React components and JSX',
          'State management with hooks',
          'React Router for navigation',
          'Context API and state management',
          'Testing React applications'
        ],
        projects: ['Todo Application', 'E-commerce Product Catalog', 'Social Media Dashboard']
      },
      {
        id: 'module-3',
        title: 'Node.js & Express.js',
        duration: '40 HRS',
        topics: [
          'Node.js fundamentals and npm',
          'Express.js framework and middleware',
          'RESTful API design and implementation',
          'Authentication and authorization',
          'Error handling and validation'
        ],
        projects: ['REST API for Blog System', 'Authentication Service']
      },
      {
        id: 'module-4',
        title: 'MongoDB & Database Design',
        duration: '30 HRS',
        topics: [
          'MongoDB fundamentals and queries',
          'Mongoose ODM and schema design',
          'Database relationships and aggregation',
          'Performance optimization and indexing'
        ],
        projects: ['Database Design for E-commerce', 'Data Analytics Dashboard']
      },
      {
        id: 'module-5',
        title: 'Full-Stack Integration & Deployment',
        duration: '40 HRS',
        topics: [
          'Connecting React frontend with Node.js backend',
          'State management in full-stack applications',
          'Deployment strategies and cloud platforms',
          'Performance optimization and security',
          'Testing full-stack applications'
        ],
        projects: ['Complete MERN Stack Application', 'Portfolio Website with CMS']
      }
    ],
    instructor: {
      name: 'Sarah Johnson',
      experience: '8+ years in Full-Stack Development',
      expertise: ['React', 'Node.js', 'MongoDB', 'System Architecture']
    },
    pricing: {
      original: 25000,
      discounted: 18000,
      installments: 3
    },
    features: [
      'Live interactive sessions',
      'Hands-on projects and assignments',
      'Industry-relevant curriculum',
      'Career guidance and placement support',
      'Lifetime access to course materials',
      'Certificate of completion',
      'Community access and networking'
    ],
    certification: 'MERN Stack Developer Certification'
  },
  {
    id: 'mean-stack',
    title: 'MEAN STACK',
    subtitle: 'Certification Training',
    description: 'The MEAN stack is a collection of JavaScript-based technologies used for building dynamic web applications. It includes MongoDB, Express.js, Angular, and Node.js.',
    detailedDescription: 'Become proficient in MEAN stack development with our comprehensive certification program. Learn to build scalable web applications using MongoDB for data storage, Express.js for server-side logic, Angular for dynamic front-end interfaces, and Node.js for server-side JavaScript execution.',
    duration: '180 HRS',
    category: 'mean',
    technologies: ['MongoDB', 'Express.js', 'Angular', 'Node.js'],
    prerequisites: [
      'Basic understanding of HTML, CSS, and JavaScript',
      'Familiarity with TypeScript concepts',
      'Basic knowledge of web development principles'
    ],
    learningOutcomes: [
      'Develop complete web applications using MEAN stack',
      'Create dynamic SPAs with Angular framework',
      'Build robust APIs with Express.js and Node.js',
      'Implement real-time features with WebSockets',
      'Deploy applications to production environments',
      'Follow Angular best practices and design patterns'
    ],
    curriculum: [
      {
        id: 'module-1',
        title: 'TypeScript & Modern JavaScript',
        duration: '25 HRS',
        topics: [
          'TypeScript fundamentals and advanced features',
          'ES6+ JavaScript features',
          'Asynchronous programming patterns',
          'Module systems and build tools'
        ]
      },
      {
        id: 'module-2',
        title: 'Angular Development',
        duration: '50 HRS',
        topics: [
          'Angular architecture and components',
          'Services, dependency injection, and RxJS',
          'Routing and navigation',
          'Forms and validation',
          'HTTP client and state management'
        ]
      },
      {
        id: 'module-3',
        title: 'Node.js & Express.js Backend',
        duration: '40 HRS',
        topics: [
          'Node.js server development',
          'Express.js framework and middleware',
          'RESTful API development',
          'Authentication and security',
          'Real-time communication with Socket.io'
        ]
      },
      {
        id: 'module-4',
        title: 'MongoDB Integration',
        duration: '25 HRS',
        topics: [
          'MongoDB operations and queries',
          'Mongoose ODM integration',
          'Database design and optimization',
          'Data validation and relationships'
        ]
      },
      {
        id: 'module-5',
        title: 'Full-Stack Development & Deployment',
        duration: '40 HRS',
        topics: [
          'Integrating Angular with Node.js backend',
          'Testing strategies for MEAN applications',
          'Performance optimization techniques',
          'Deployment and DevOps practices'
        ]
      }
    ],
    instructor: {
      name: 'Michael Chen',
      experience: '10+ years in Enterprise Development',
      expertise: ['Angular', 'Node.js', 'MongoDB', 'Enterprise Architecture']
    },
    pricing: {
      original: 25000,
      discounted: 18000,
      installments: 3
    },
    features: [
      'Live interactive sessions',
      'Real-world project development',
      'Industry-standard practices',
      'Career mentorship program',
      'Lifetime course access',
      'Professional certification',
      'Alumni network access'
    ],
    certification: 'MEAN Stack Developer Certification'
  },
  {
    id: 'python-fullstack',
    title: 'PYTHON FULLSTACK',
    subtitle: 'Certification Training',
    description: 'This course is designed to teach web application development with Python. Through hands-on practical experience, learn Django framework and modern Python development.',
    detailedDescription: 'Master full-stack web development with Python and Django in this comprehensive certification program. Learn to build scalable web applications, work with databases, create RESTful APIs, and deploy production-ready applications using industry best practices.',
    duration: '180 HRS',
    category: 'python',
    technologies: ['Python', 'Django', 'HTML/CSS', 'JavaScript'],
    prerequisites: [
      'Basic programming knowledge',
      'Understanding of HTML and CSS',
      'Familiarity with database concepts'
    ],
    learningOutcomes: [
      'Build full-stack web applications with Python and Django',
      'Create RESTful APIs and web services',
      'Implement user authentication and authorization',
      'Work with databases using Django ORM',
      'Deploy applications to cloud platforms',
      'Follow Python and Django best practices'
    ],
    curriculum: [
      {
        id: 'module-1',
        title: 'Python Programming Fundamentals',
        duration: '35 HRS',
        topics: [
          'Python syntax and data structures',
          'Object-oriented programming in Python',
          'File handling and exception management',
          'Python libraries and package management'
        ]
      },
      {
        id: 'module-2',
        title: 'Django Framework',
        duration: '50 HRS',
        topics: [
          'Django architecture and MVT pattern',
          'Models, views, and templates',
          'URL routing and middleware',
          'Forms and user input handling',
          'Django admin interface'
        ]
      },
      {
        id: 'module-3',
        title: 'Database Integration & ORM',
        duration: '30 HRS',
        topics: [
          'Django ORM and database operations',
          'Model relationships and queries',
          'Database migrations and schema design',
          'Performance optimization techniques'
        ]
      },
      {
        id: 'module-4',
        title: 'Frontend Integration',
        duration: '35 HRS',
        topics: [
          'HTML, CSS, and JavaScript integration',
          'Django templates and template inheritance',
          'Static files management',
          'AJAX and dynamic content loading'
        ]
      },
      {
        id: 'module-5',
        title: 'Advanced Topics & Deployment',
        duration: '30 HRS',
        topics: [
          'Django REST Framework',
          'User authentication and permissions',
          'Testing Django applications',
          'Deployment strategies and production setup'
        ]
      }
    ],
    instructor: {
      name: 'Dr. Emily Rodriguez',
      experience: '12+ years in Python Development',
      expertise: ['Python', 'Django', 'Data Science', 'Web Architecture']
    },
    pricing: {
      original: 22000,
      discounted: 16000,
      installments: 3
    },
    features: [
      'Comprehensive Python training',
      'Real-world Django projects',
      'Industry best practices',
      'Career transition support',
      'Lifetime material access',
      'Python developer certification',
      'Open source contribution guidance'
    ],
    certification: 'Python Full-Stack Developer Certification'
  },
  {
    id: 'java-fullstack',
    title: 'JAVA FULLSTACK',
    subtitle: 'Certification Training',
    description: 'The full stack developer definition is someone who can work on both the back-end and front-end of systems. Comprehensive Java development training.',
    detailedDescription: 'Become a proficient Java full-stack developer with our comprehensive certification program. Master Java backend development with Spring Boot, create dynamic frontends with React, and learn to build enterprise-grade applications with industry-standard practices.',
    duration: '180 HRS',
    category: 'java',
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
    prerequisites: [
      'Basic programming concepts',
      'Understanding of object-oriented programming',
      'Familiarity with databases and SQL'
    ],
    learningOutcomes: [
      'Develop enterprise Java applications with Spring Boot',
      'Create responsive frontends with React',
      'Design and implement RESTful web services',
      'Work with relational databases and JPA',
      'Implement security and authentication systems',
      'Deploy Java applications to production environments'
    ],
    curriculum: [
      {
        id: 'module-1',
        title: 'Core Java Programming',
        duration: '40 HRS',
        topics: [
          'Java fundamentals and OOP concepts',
          'Collections framework and generics',
          'Exception handling and multithreading',
          'Java 8+ features and functional programming'
        ]
      },
      {
        id: 'module-2',
        title: 'Spring Boot Development',
        duration: '45 HRS',
        topics: [
          'Spring Boot framework and auto-configuration',
          'Dependency injection and IoC container',
          'Spring MVC and RESTful web services',
          'Spring Data JPA and database integration',
          'Spring Security implementation'
        ]
      },
      {
        id: 'module-3',
        title: 'Database Design & Integration',
        duration: '25 HRS',
        topics: [
          'Relational database design principles',
          'MySQL operations and optimization',
          'JPA and Hibernate ORM',
          'Database transactions and connection pooling'
        ]
      },
      {
        id: 'module-4',
        title: 'Frontend Development with React',
        duration: '40 HRS',
        topics: [
          'React components and state management',
          'Integration with Java backend APIs',
          'Modern JavaScript and TypeScript',
          'Responsive design and UI frameworks'
        ]
      },
      {
        id: 'module-5',
        title: 'Enterprise Development & Deployment',
        duration: '30 HRS',
        topics: [
          'Microservices architecture patterns',
          'Testing strategies for Java applications',
          'CI/CD pipelines and DevOps practices',
          'Production deployment and monitoring'
        ]
      }
    ],
    instructor: {
      name: 'James Wilson',
      experience: '15+ years in Enterprise Java Development',
      expertise: ['Java', 'Spring Framework', 'Microservices', 'Enterprise Architecture']
    },
    pricing: {
      original: 28000,
      discounted: 20000,
      installments: 4
    },
    features: [
      'Enterprise-level Java training',
      'Spring Boot mastery program',
      'Industry project experience',
      'Corporate placement assistance',
      'Lifetime learning resources',
      'Java developer certification',
      'Enterprise development mentorship'
    ],
    certification: 'Java Full-Stack Developer Certification'
  }
];