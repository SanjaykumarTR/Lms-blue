import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Award, Clock, Play, TrendingUp, Calendar, Bell } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';
import { dashboardCourses } from '@/data/mockData';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <FloatingElements />
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <h1 className="text-3xl font-montserrat font-bold mb-2">
              Welcome back, <span className="gradient-text">Alex</span>! 👋
            </h1>
            <p className="text-muted-foreground">Continue where you left off</p>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { icon: BookOpen, label: 'Enrolled', value: '3', color: 'text-neon-blue' },
              { icon: Award, label: 'Certificates', value: '1', color: 'text-neon-gold' },
              { icon: Clock, label: 'Hours Learned', value: '48', color: 'text-neon-purple' },
              { icon: TrendingUp, label: 'Streak', value: '12 days', color: 'text-neon-pink' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass gradient-border rounded-xl p-5"
              >
                <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
                <p className="text-2xl font-montserrat font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* My Courses */}
          <div className="mb-10">
            <h2 className="text-xl font-montserrat font-semibold mb-6">My Courses</h2>
            <div className="space-y-4">
              {dashboardCourses.map((course, i) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link to={`/course/${course.id}`} className="block glass gradient-border rounded-xl p-5 card-3d">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      <div
                        className="w-16 h-16 rounded-xl bg-cover bg-center flex-shrink-0"
                        style={{ backgroundImage: `url(${course.image})` }}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-montserrat font-semibold text-sm mb-1 truncate">{course.title}</h3>
                        <p className="text-xs text-muted-foreground mb-3">
                          {course.completedLessons}/{course.totalLessons} lessons completed
                        </p>
                        <div className="progress-animated">
                          <div className="progress-fill" style={{ width: `${course.progress}%` }} />
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="text-sm font-semibold gradient-text">{course.progress}%</span>
                        {course.progress === 100 ? (
                          <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400">Completed</span>
                        ) : (
                          <button className="btn-neon text-xs py-1.5 px-4 flex items-center gap-1">
                            <Play className="w-3 h-3" /> Continue
                          </button>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certificates & Activity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass gradient-border rounded-xl p-6"
            >
              <h3 className="font-montserrat font-semibold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-neon-gold" /> Certificates
              </h3>
              <div className="glass rounded-lg p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-gold)' }}>
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium">UI/UX Design: Create Premium Interfaces</p>
                  <p className="text-xs text-muted-foreground">Earned on Jan 15, 2026</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass gradient-border rounded-xl p-6"
            >
              <h3 className="font-montserrat font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-neon-blue" /> Recent Activity
              </h3>
              <div className="space-y-3">
                {['Completed "CSS Box Model" lesson', 'Earned UI/UX Certificate', 'Enrolled in React Course'].map((activity, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <p className="text-muted-foreground">{activity}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Dashboard;
