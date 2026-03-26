import { motion } from 'framer-motion';
import { Star, Users, BookOpen } from 'lucide-react';

interface Instructor {
  name: string;
  title: string;
  avatar: string;
  rating: number;
  students: number;
  courses: number;
}

const InstructorCard = ({ instructor, index = 0 }: { instructor: Instructor; index?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass gradient-border card-3d rounded-xl p-6 text-center"
    >
      <div
        className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold"
        style={{ background: 'var(--gradient-hero)' }}
      >
        {instructor.avatar}
      </div>
      <h3 className="font-montserrat font-semibold mb-1">{instructor.name}</h3>
      <p className="text-sm text-muted-foreground mb-4">{instructor.title}</p>

      <div className="flex items-center justify-center gap-1 mb-4">
        <Star className="w-4 h-4 star-filled fill-current" />
        <span className="text-sm font-semibold">{instructor.rating}</span>
      </div>

      <div className="flex items-center justify-around text-xs text-muted-foreground border-t border-border pt-4">
        <span className="flex items-center gap-1">
          <Users className="w-3 h-3" /> {instructor.students.toLocaleString()} students
        </span>
        <span className="flex items-center gap-1">
          <BookOpen className="w-3 h-3" /> {instructor.courses} courses
        </span>
      </div>
    </motion.div>
  );
};

export default InstructorCard;
