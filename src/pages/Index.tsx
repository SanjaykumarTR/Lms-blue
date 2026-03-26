import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, TrendingUp, Award, Zap, Star, Wand2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';
import CourseCard from '@/components/CourseCard';
import CourseCarousel from '@/components/CourseCarousel';
import InstructorCard from '@/components/InstructorCard';
import TestimonialSlider from '@/components/TestimonialSlider';
import HorizontalMarquee from '@/components/HorizontalMarquee';
import { courses, instructors, stats } from '@/data/mockData';

const AnimatedCounter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-3xl md:text-4xl font-montserrat font-bold gradient-text">
      {count.toLocaleString()}{suffix}
    </div>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <FloatingElements />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-4 overflow-hidden">
        {/* Decorative magic wand */}
        <motion.div
          className="absolute top-1/4 right-10 opacity-20 hidden lg:block"
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Wand2 className="w-16 h-16 text-neon-purple" />
        </motion.div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm">
              <Sparkles className="w-4 h-4 text-neon-gold animate-sparkle" />
              <span className="text-muted-foreground">Trusted by 150,000+ learners worldwide</span>
              <Star className="w-3 h-3 text-neon-gold animate-star-twinkle" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-montserrat font-bold leading-tight mb-6"
          >
            Master New Skills with{' '}
            <span className="gradient-text">Premium Learning</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Join the world's most advanced learning platform. Expert-led courses, hands-on projects, 
            and a community that propels your career forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/courses" className="btn-neon flex items-center gap-2 animate-pulse-glow">
              Start Learning Today <ArrowRight className="w-4 h-4" />
            </Link>
            <button className="btn-neon-outline flex items-center gap-2">
              <Play className="w-4 h-4" /> Watch Demo
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-2xl p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Marquee */}
      <HorizontalMarquee />

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-montserrat font-bold mb-4">
              Why Choose <span className="gradient-text">LearnPro</span>?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Everything you need to accelerate your learning journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: TrendingUp, title: 'Career Growth', desc: 'Courses designed with industry leaders to boost your career trajectory.' },
              { icon: Award, title: 'Certified Learning', desc: 'Earn recognized certificates that validate your expertise.' },
              { icon: Zap, title: 'Learn at Your Pace', desc: 'Flexible, self-paced learning that fits your schedule.' },
            ].map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass gradient-border card-3d rounded-xl p-8 text-center"
              >
                <div
                  className="w-14 h-14 rounded-xl mx-auto mb-5 flex items-center justify-center"
                  style={{ background: 'var(--gradient-hero)' }}
                >
                  <feat.icon className="w-6 h-6" />
                </div>
                <h3 className="font-montserrat font-semibold text-lg mb-3">{feat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-montserrat font-bold mb-2">
                Featured <span className="gradient-text">Courses</span>
              </h2>
              <p className="text-muted-foreground">Handpicked by our education team</p>
            </div>
            <Link to="/courses" className="btn-neon-outline text-sm py-2 px-5 hidden sm:flex items-center gap-2">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </motion.div>

          {/* Horizontal Sliding Carousel */}
          <CourseCarousel courses={courses} />
        </div>
      </section>

      {/* Premium Unlimited Learning Banner */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            {/* Animated background */}
            <div className="absolute inset-0 animate-gradient opacity-30" 
              style={{
                background: 'linear-gradient(135deg, hsl(262, 83%, 58%) 0%, hsl(210, 100%, 56%) 50%, hsl(330, 85%, 60%) 100%)',
              }} 
            />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-montserrat font-bold mb-3">
                  Get <span className="gradient-text">Unlimited Access</span> to All Courses
                </h2>
                <p className="text-muted-foreground max-w-lg">
                  Unlock your full potential with our premium membership. Access 2000+ courses, certificates, and exclusive content.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-4xl font-bold gradient-text mb-2">$49<span className="text-lg text-muted-foreground">/month</span></div>
                <Link to="/login" className="btn-neon animate-pulse-glow">
                  Start Free Trial
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Instructors */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-montserrat font-bold mb-4">
              Learn from the <span className="gradient-text">Best</span>
            </h2>
            <p className="text-muted-foreground">World-class instructors from top companies</p>
          </motion.div>

          {/* Horizontal sliding instructors */}
          <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
            <div className="flex gap-6 animate-horizontal-scroll">
              {[...instructors, ...instructors].map((inst, i) => (
                <div key={`${inst.name}-${i}`} className="flex-shrink-0 w-[280px]">
                  <InstructorCard instructor={inst} index={i % instructors.length} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-montserrat font-bold mb-4">
              What Our <span className="gradient-text">Students Say</span>
            </h2>
          </motion.div>
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto glass rounded-3xl p-12 md:p-16 text-center relative overflow-hidden luxury-border"
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{ background: 'var(--gradient-hero)' }}
          />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-montserrat font-bold mb-6">
              Ready to <span className="gradient-text">Transform</span> Your Career?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Join thousands of learners already advancing their skills on LearnPro.
            </p>
            <Link to="/login" className="btn-neon inline-flex items-center gap-2 text-lg px-10 py-4 animate-pulse-glow">
              Get Started Free <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
