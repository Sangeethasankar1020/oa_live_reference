export interface Course {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  technologies: string[];
  image: string;
  features: string[];
  curriculum: string[];
  price: number;
  originalPrice?: number;
  rating: number;
  students: number;
  instructor: string;
}

export interface CourseFilters {
  search: string;
  level: string;
  technology: string;
}