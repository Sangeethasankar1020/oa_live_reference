export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  category: 'mern' | 'mean' | 'python' | 'java';
  technologies: string[];
  detailedDescription: string;
  prerequisites: string[];
  learningOutcomes: string[];
  curriculum: Module[];
  instructor: {
    name: string;
    experience: string;
    expertise: string[];
  };
  pricing: {
    original: number;
    discounted: number;
    installments: number;
  };
  features: string[];
  certification: string;
}

export interface Module {
  id: string;
  title: string;
  duration: string;
  topics: string[];
  projects?: string[];
}