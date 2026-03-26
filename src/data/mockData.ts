import { Course } from '@/components/CourseCard';

export const courses: Course[] = [
  {
    id: 1,
    title: 'Complete Web Development Bootcamp 2026',
    instructor: 'Dr. Angela Yu',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
    rating: 4.9,
    students: 45200,
    lessons: 62,
    duration: '48h',
    price: 89,
    category: 'Development',
    level: 'Beginner',
  },
  {
    id: 2,
    title: 'Machine Learning & AI Masterclass',
    instructor: 'Prof. Andrew Ng',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop',
    rating: 4.8,
    students: 32100,
    lessons: 45,
    duration: '36h',
    price: 129,
    category: 'AI & ML',
    level: 'Advanced',
  },
  {
    id: 3,
    title: 'UI/UX Design: Create Premium Interfaces',
    instructor: 'Sarah Williams',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
    rating: 4.7,
    students: 18500,
    lessons: 38,
    duration: '28h',
    price: 79,
    category: 'Design',
    level: 'Intermediate',
  },
  {
    id: 4,
    title: 'React & Next.js: Full-Stack Development',
    instructor: 'Maximilian Schwarzmüller',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop',
    rating: 4.9,
    students: 28900,
    lessons: 55,
    duration: '42h',
    price: 99,
    category: 'Development',
    level: 'Intermediate',
  },
  {
    id: 5,
    title: 'Data Science with Python & Pandas',
    instructor: 'Jose Portilla',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    rating: 4.6,
    students: 22300,
    lessons: 40,
    duration: '32h',
    price: 69,
    category: 'Data Science',
    level: 'Beginner',
  },
  {
    id: 6,
    title: 'Advanced Cybersecurity & Ethical Hacking',
    instructor: 'Nathan House',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop',
    rating: 4.8,
    students: 15600,
    lessons: 48,
    duration: '38h',
    price: 109,
    category: 'Security',
    level: 'Advanced',
  },
];

export const instructors = [
  { name: 'Dr. Angela Yu', title: 'Full-Stack Developer', avatar: 'AY', rating: 4.9, students: 45200, courses: 12 },
  { name: 'Prof. Andrew Ng', title: 'AI Researcher', avatar: 'AN', rating: 4.8, students: 32100, courses: 8 },
  { name: 'Sarah Williams', title: 'UX Design Lead', avatar: 'SW', rating: 4.7, students: 18500, courses: 6 },
  { name: 'Max Schwarzmüller', title: 'React Expert', avatar: 'MS', rating: 4.9, students: 28900, courses: 15 },
];

export const categories = ['All', 'Development', 'AI & ML', 'Design', 'Data Science', 'Security', 'Business'];
export const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

export const stats = [
  { label: 'Active Students', value: 150000, suffix: '+' },
  { label: 'Expert Instructors', value: 500, suffix: '+' },
  { label: 'Premium Courses', value: 2000, suffix: '+' },
  { label: 'Completion Rate', value: 94, suffix: '%' },
];

export const dashboardCourses = [
  { ...courses[0], progress: 72, completedLessons: 45, totalLessons: 62 },
  { ...courses[3], progress: 35, completedLessons: 19, totalLessons: 55 },
  { ...courses[2], progress: 100, completedLessons: 38, totalLessons: 38 },
];

export const lessons = [
  { id: 1, title: 'Introduction to Web Development', duration: '12:30', completed: true },
  { id: 2, title: 'Setting Up Your Environment', duration: '8:45', completed: true },
  { id: 3, title: 'HTML Fundamentals', duration: '22:10', completed: true },
  { id: 4, title: 'CSS Box Model & Layout', duration: '18:30', completed: false, active: true },
  { id: 5, title: 'Flexbox & Grid Mastery', duration: '25:00', completed: false },
  { id: 6, title: 'Responsive Design Patterns', duration: '20:15', completed: false },
  { id: 7, title: 'JavaScript Basics', duration: '30:00', completed: false },
  { id: 8, title: 'DOM Manipulation', duration: '22:45', completed: false },
  { id: 9, title: 'Async JavaScript & APIs', duration: '28:30', completed: false },
  { id: 10, title: 'React Introduction', duration: '35:00', completed: false },
];
