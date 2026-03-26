import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Clock, Users, BookOpen } from 'lucide-react';

export interface Course {
  id: number;
  title: string;
  instructor: string;
  image: string;
  rating: number;
  students: number;
  lessons: number;
  duration: string;
  price: number;
  category: string;
  level: string;
}

const CourseCard = ({ course, index = 0 }: { course: Course; index?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link to={`/course/${course.id}`} className="block group">
        <div className="glass gradient-border card-3d rounded-xl overflow-hidden">
          {/* Image */}
          <div className="relative h-44 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${course.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 rounded-full text-xs font-medium glass text-foreground">
                {course.category}
              </span>
            </div>
            <div className="absolute top-3 right-3">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary">
                {course.level}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="font-montserrat font-semibold text-sm leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {course.title}
            </h3>
            <p className="text-xs text-muted-foreground mb-3">{course.instructor}</p>

            {/* Stats */}
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> {course.duration}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" /> {course.lessons} lessons
              </span>
            </div>

            {/* Rating & Price */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 star-filled fill-current" />
                <span className="text-sm font-semibold">{course.rating}</span>
                <span className="text-xs text-muted-foreground">({course.students.toLocaleString()})</span>
              </div>
              <span className="text-lg font-montserrat font-bold gradient-text">${course.price}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CourseCard;
