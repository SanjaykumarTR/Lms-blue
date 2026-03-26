import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, CheckCircle, Circle, ChevronLeft, ChevronRight, Clock, Lock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { lessons } from '@/data/mockData';

const CoursePlayer = () => {
  const [activeLesson, setActiveLesson] = useState(3);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const completedCount = lessons.filter((l) => l.completed).length;
  const progress = Math.round((completedCount / lessons.length) * 100);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-16 flex h-[calc(100vh-64px)]">
        {/* Video Area */}
        <div className={`flex-1 flex flex-col ${sidebarOpen ? '' : ''}`}>
          {/* Video Player */}
          <div className="relative bg-card aspect-video max-h-[65vh] w-full flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(230, 25%, 8%), hsl(230, 25%, 14%))' }}>
              <button className="w-20 h-20 rounded-full flex items-center justify-center animate-pulse-glow transition-transform hover:scale-110" style={{ background: 'var(--gradient-hero)' }}>
                <Play className="w-8 h-8 ml-1" />
              </button>
            </div>
            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted">
              <div className="h-full w-1/3 rounded-r-full" style={{ background: 'var(--gradient-hero)' }} />
            </div>
          </div>

          {/* Lesson Info */}
          <div className="p-6 flex-1 overflow-y-auto">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-muted-foreground">Lesson {activeLesson + 1} of {lessons.length}</span>
            </div>
            <h1 className="text-xl md:text-2xl font-montserrat font-bold mb-3">
              {lessons[activeLesson].title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {lessons[activeLesson].duration}</span>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setActiveLesson(Math.max(0, activeLesson - 1))}
                disabled={activeLesson === 0}
                className="btn-neon-outline text-sm py-2 px-4 flex items-center gap-2 disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <button
                onClick={() => setActiveLesson(Math.min(lessons.length - 1, activeLesson + 1))}
                disabled={activeLesson === lessons.length - 1}
                className="btn-neon text-sm py-2 px-4 flex items-center gap-2 disabled:opacity-30"
              >
                Next Lesson <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <motion.aside
          initial={{ width: sidebarOpen ? 360 : 0 }}
          animate={{ width: sidebarOpen ? 360 : 0 }}
          className="hidden md:block border-l border-border bg-card/50 overflow-hidden flex-shrink-0"
        >
          <div className="w-[360px] h-full flex flex-col">
            <div className="p-5 border-b border-border">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-montserrat font-semibold">Course Content</h3>
                <span className="text-xs text-muted-foreground">{progress}% complete</span>
              </div>
              <div className="progress-animated">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {lessons.map((lesson, i) => (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLesson(i)}
                  className={`w-full text-left px-5 py-3.5 flex items-center gap-3 border-b border-border/50 transition-colors hover:bg-muted/30 ${
                    i === activeLesson ? 'bg-primary/10 border-l-2 border-l-primary' : ''
                  }`}
                >
                  {lesson.completed ? (
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : i <= completedCount ? (
                    <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <Lock className="w-5 h-5 text-muted-foreground/40 flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm truncate ${i === activeLesson ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>
                      {lesson.title}
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-0.5">{lesson.duration}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.aside>

        {/* Sidebar toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-10 w-6 h-12 items-center justify-center glass-strong rounded-l-lg"
        >
          {sidebarOpen ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </button>
      </div>
    </div>
  );
};

export default CoursePlayer;
