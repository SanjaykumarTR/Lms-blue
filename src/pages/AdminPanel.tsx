import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, DollarSign, TrendingUp, Trash2, Shield, Edit, BarChart3 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-background">
      <FloatingElements />
      <Navbar />

      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <h1 className="text-3xl font-montserrat font-bold mb-2">
              Admin <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-muted-foreground">Platform overview and management</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { icon: Users, label: 'Total Users', value: '150,420', change: '+12%' },
              { icon: BookOpen, label: 'Total Courses', value: '2,048', change: '+8%' },
              { icon: DollarSign, label: 'Revenue', value: '$2.4M', change: '+24%' },
              { icon: TrendingUp, label: 'Growth', value: '34%', change: '+5%' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass gradient-border rounded-xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className="w-5 h-5 text-primary" />
                  <span className="text-xs text-green-400">{stat.change}</span>
                </div>
                <p className="text-2xl font-montserrat font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-8 glass rounded-xl p-1 w-fit flex-wrap">
            {['overview', 'users', 'courses', 'instructors'].map((tab) => (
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

          {/* Overview */}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Revenue Chart Placeholder */}
              <div className="glass gradient-border rounded-xl p-6">
                <h3 className="font-montserrat font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" /> Revenue Overview
                </h3>
                <div className="space-y-3">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May'].map((month, i) => {
                    const widths = [65, 80, 72, 90, 95];
                    return (
                      <div key={month} className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground w-8">{month}</span>
                        <div className="flex-1 progress-animated">
                          <div className="progress-fill" style={{ width: `${widths[i]}%` }} />
                        </div>
                        <span className="text-xs font-medium w-16 text-right">${(widths[i] * 2.8).toFixed(0)}K</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent signups */}
              <div className="glass gradient-border rounded-xl p-6">
                <h3 className="font-montserrat font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-neon-blue" /> Recent Sign-ups
                </h3>
                <div className="space-y-3">
                  {['Emma Wilson', 'Liam Park', 'Sofia Martinez', 'Noah Kim', 'Ava Brown'].map((name, i) => (
                    <div key={name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'var(--gradient-hero)' }}>
                        {name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{name}</p>
                        <p className="text-xs text-muted-foreground">Student</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{i + 1}h ago</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass gradient-border rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-medium text-muted-foreground">User</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Email</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Role</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Alex Johnson', email: 'alex@email.com', role: 'Student' },
                    { name: 'Dr. Angela Yu', email: 'angela@email.com', role: 'Instructor' },
                    { name: 'System Admin', email: 'admin@learnpro.com', role: 'Admin' },
                  ].map((user) => (
                    <tr key={user.email} className="border-b border-border/50 hover:bg-muted/20">
                      <td className="p-4 font-medium">{user.name}</td>
                      <td className="p-4 text-muted-foreground">{user.email}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs ${
                          user.role === 'Admin' ? 'bg-neon-purple/20 text-neon-purple' :
                          user.role === 'Instructor' ? 'bg-neon-blue/20 text-neon-blue' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4 flex gap-1">
                        <button className="p-1.5 rounded hover:bg-muted"><Edit className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded hover:bg-destructive/20 text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}

          {/* Courses Tab */}
          {activeTab === 'courses' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass gradient-border rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-medium text-muted-foreground">Course</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Instructor</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Students</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { title: 'Web Development Bootcamp', instructor: 'Dr. Angela Yu', students: '45.2K' },
                    { title: 'ML & AI Masterclass', instructor: 'Prof. Andrew Ng', students: '32.1K' },
                    { title: 'UI/UX Design', instructor: 'Sarah Williams', students: '18.5K' },
                  ].map((c) => (
                    <tr key={c.title} className="border-b border-border/50 hover:bg-muted/20">
                      <td className="p-4 font-medium">{c.title}</td>
                      <td className="p-4 text-muted-foreground">{c.instructor}</td>
                      <td className="p-4 text-muted-foreground">{c.students}</td>
                      <td className="p-4 flex gap-1">
                        <button className="p-1.5 rounded hover:bg-muted"><Edit className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded hover:bg-destructive/20 text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}

          {/* Instructors Tab */}
          {activeTab === 'instructors' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass gradient-border rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-medium text-muted-foreground">Instructor</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Courses</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Rating</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Dr. Angela Yu', courses: 12, rating: 4.9, status: 'Active' },
                    { name: 'Prof. Andrew Ng', courses: 8, rating: 4.8, status: 'Active' },
                    { name: 'Sarah Williams', courses: 6, rating: 4.7, status: 'Active' },
                  ].map((inst) => (
                    <tr key={inst.name} className="border-b border-border/50 hover:bg-muted/20">
                      <td className="p-4 font-medium">{inst.name}</td>
                      <td className="p-4 text-muted-foreground">{inst.courses}</td>
                      <td className="p-4 text-neon-gold">⭐ {inst.rating}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-full text-xs bg-green-500/20 text-green-400">{inst.status}</span>
                      </td>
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

export default AdminPanel;
