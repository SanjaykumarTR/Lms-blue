import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Sparkles, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer at Google',
    text: 'LearnPro completely transformed my career. The courses are world-class and the instructors are incredibly engaging. I went from a complete beginner to landing my dream job in just 6 months!',
    avatar: 'SC',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Product Designer at Meta',
    text: 'The quality of content on LearnPro is unmatched. The hands-on projects and real-world applications helped me build a portfolio that actually got me hired.',
    avatar: 'MJ',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Data Scientist at Netflix',
    text: 'What sets LearnPro apart is the supportive community and the cutting-edge curriculum. Best investment I ever made in my education.',
    avatar: 'ER',
    rating: 5,
  },
  {
    name: 'James Wilson',
    role: 'Full Stack Developer',
    text: 'The flexible learning pace allowed me to balance work and study. The certifications are recognized globally and helped me negotiate a 50% salary increase.',
    avatar: 'JW',
    rating: 5,
  },
];

const TestimonialSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideDirection = useState<'left' | 'right'>('right');

  return (
    <div className="relative">
      {/* Decorative sparkles */}
      <div className="absolute -top-4 left-10 animate-sparkle">
        <Sparkles className="w-6 h-6 text-neon-purple opacity-50" />
      </div>
      <div className="absolute top-1/2 -right-4 animate-sparkle" style={{ animationDelay: '0.5s' }}>
        <Sparkles className="w-5 h-5 text-neon-gold opacity-40" />
      </div>

      <div className="relative max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="glass rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Background gradient */}
            <div 
              className="absolute inset-0 opacity-5"
              style={{
                background: 'linear-gradient(135deg, hsl(262, 83%, 58%), hsl(210, 100%, 56%))',
              }}
            />

            {/* Quote icon with glow */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative z-10 mb-6"
            >
              <div className="w-16 h-16 mx-auto rounded-full gradient-border flex items-center justify-center glow-purple">
                <Quote className="w-8 h-8 text-primary" />
              </div>
            </motion.div>

            {/* Stars */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center justify-center gap-1 mb-6"
            >
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-current text-neon-gold animate-star-twinkle"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative z-10 text-lg md:text-xl leading-relaxed text-foreground/90 mb-8 font-poppins"
            >
              "{testimonials[current].text}"
            </motion.p>

            {/* Author */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center justify-center gap-4"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg glow-blue"
                style={{
                  background: 'linear-gradient(135deg, hsl(262, 83%, 58%), hsl(210, 100%, 56%))',
                }}
              >
                {testimonials[current].avatar}
              </div>
              <div className="text-left">
                <p className="font-montserrat font-semibold">{testimonials[current].name}</p>
                <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
              </div>
            </motion.div>

            {/* Decorative corner elements */}
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/20 rounded-tr-xl" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/20 rounded-bl-xl" />
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
            className="w-12 h-12 rounded-full glass border border-primary/30 flex items-center justify-center hover:border-primary transition-all hover:glow-purple"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
          
          <div className="flex gap-3">
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setCurrent(i)}
                className={`relative h-3 rounded-full transition-all ${
                  i === current ? 'w-10 bg-primary' : 'w-3 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                {i === current && (
                  <motion.div
                    layoutId="activeDot"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
            className="w-12 h-12 rounded-full glass border border-primary/30 flex items-center justify-center hover:border-primary transition-all hover:glow-purple"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;
