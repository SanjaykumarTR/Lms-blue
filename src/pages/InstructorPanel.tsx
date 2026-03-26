import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Plus, Users, BookOpen, BarChart3, Trash2, Edit, Eye } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';

const InstructorPanel = () => {
  const [activeTab, setActiveTab] = useState('courses');

  const myCourses = [
    { id: 1, title: 'Complete Web Development Bootcamp 2026', students: 45200, rating: 4.9, revenue: '$402,280', status: 'Published' },
    { id: 2, title: 'Advanced CSS Masterclass', students: 12300, rating: 4.7, revenue: '$86,100', status: 'Draft' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <FloatingElements />
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <h1 className="text-3xl font-montserrat font-bold mb-2">
              Instructor <span className="gradient-text">Panel</span>
            </h1>
            <p className="text-muted-foreground">Manage your courses and track performance</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { icon: BookOpen, label: 'Total Courses', value: '2' },
              { icon: Users, label: 'Total Students', value: '57,500' },
              { icon: BarChart3, label: 'Total Revenue', value: '$488,380' },
              { icon: Eye, label: 'Avg Rating', value: '4.8' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass gradient-border rounded-xl p-5"
              >
                <stat.icon className="w-5 h-5 text-primary mb-3" />
                <p className="text-2xl font-montserrat font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-8 glass rounded-xl p-1 w-fit">
            {['courses', 'upload', 'students'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium capitalize transition-all ${
                  activeTab === tab ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* My Courses Tab */}
          {activeTab === 'courses' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {myCourses.map((course) => (
                <div key={course.id} className="glass gradient-border rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-montserrat font-semibold text-sm">{course.title}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        course.status === 'Published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {course.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{course.students.toLocaleString()} students</span>
                      <span>⭐ {course.rating}</span>
                      <span>{course.revenue} earned</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg hover:bg-muted transition-colors"><Edit className="w-4 h-4" /></button>
                    <button className="p-2 rounded-lg hover:bg-destructive/20 text-destructive transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Upload Tab */}
          {activeTab === 'upload' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass gradient-border rounded-xl p-8">
              <h3 className="font-montserrat font-semibold text-lg mb-6">Create New Course</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium mb-2">Course Title</label>
                  <input className="w-full h-12 px-4 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground" placeholder="Enter course title" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea className="w-full h-32 px-4 py-3 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground resize-none" placeholder="Describe your course" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select className="w-full h-12 px-4 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground">
                      <option>Development</option>
                      <option>Design</option>
                      <option>AI & ML</option>
                      <option>Data Science</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Price ($)</label>
                    <input type="number" className="w-full h-12 px-4 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground" placeholder="99" />
                  </div>
                </div>
                <div className="border-2 border-dashed border-border rounded-xl p-10 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">Drop thumbnail image or click to upload</p>
                </div>
                <button type="submit" className="btn-neon flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Create Course
                </button>
              </form>
            </motion.div>
          )}

          {/* Students Tab */}
          {activeTab === 'students' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass gradient-border rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-medium text-muted-foreground">Student</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Course</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Progress</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Enrolled</th>
                  </tr>
                </thead>
                <tbody>
                  {['Alex Johnson', 'Maria Garcia', 'James Lee'].map((name, i) => (
                    <tr key={name} className="border-b border-border/50 hover:bg-muted/20">
                      <td className="p-4 font-medium">{name}</td>
                      <td className="p-4 text-muted-foreground">Web Development Bootcamp</td>
                      <td className="p-4">
                        <div className="w-24">
                          <div className="progress-animated">
                            <div className="progress-fill" style={{ width: `${[72, 45, 100][i]}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground">Jan {10 + i}, 2026</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default InstructorPanel;
