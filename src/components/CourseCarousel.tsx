import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Course } from './CourseCard';

interface CourseCarouselProps {
  courses: Course[];
}

const CourseCarousel = ({ courses }: CourseCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative group">
      {/* Navigation Buttons */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary/20"
        style={{
          boxShadow: '0 0 20px hsla(262, 83%, 58%, 0.3)',
        }}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary/20"
        style={{
          boxShadow: '0 0 20px hsla(262, 83%, 58%, 0.3)',
        }}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Carousel Container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex-shrink-0 w-[350px]"
          >
            <Link to={`/course/${course.id}`}>
              <div className="premium-card group cursor-pointer">
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{
                      backgroundImage: `linear-gradient(to bottom, transparent 50%, hsl(var(--background))), url(${course.image || '/placeholder.svg'})`,
                    }}
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  
                  {/* Premium badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 glass"
                      style={{
                        background: 'linear-gradient(135deg, hsla(262, 83%, 58%, 0.8), hsla(210, 100%, 56%, 0.8))',
                      }}
                    >
                      <Sparkles className="w-3 h-3" /> Premium
                    </span>
                  </div>

                  {/* Rating badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-1 rounded-full text-xs font-semibold glass">
                      ⭐ {course.rating}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/20 text-primary">
                      {course.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {course.duration}
                    </span>
                  </div>
                  
                  <h3 className="font-montserrat font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-4">
                    By {course.instructor}
                  </p>

                  {/* Rating & Students */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-semibold">⭐ {course.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {course.students.toLocaleString()} students
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {course.lessons} lessons
                    </span>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <span className="text-2xl font-bold gradient-text">${course.price}</span>
                    </div>
                    <span className="text-sm font-semibold text-primary group-hover:underline">
                      View Course →
                    </span>
                  </div>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    boxShadow: 'inset 0 0 30px hsla(262, 83%, 58%, 0.1)',
                  }}
                />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CourseCarousel;
