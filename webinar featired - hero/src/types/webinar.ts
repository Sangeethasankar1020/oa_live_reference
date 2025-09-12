export interface WebinarData {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  instructor: string;
  instructorImage: string;
  thumbnail: string;
  description: string;
  tags: string[];
  registeredCount: number;
  maxCapacity: number;
  isLive: boolean;
  featured: boolean;
}

export interface RegistrationForm {
  name: string;
  email: string;
  phone: string;
  experience: string;
}