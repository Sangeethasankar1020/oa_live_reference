export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  enrolled: number;
  maxStudents: number;
  rating: number;
  price: number;
  originalPrice?: number;
  instructor: string;
  image: string;
  tags: string[];
  progress?: number;
  isEnrolled?: boolean;
  certification: boolean;
}

export type CourseCategory = 'development' | 'design' | 'business' | 'marketing' | 'data-science' | 'certification';