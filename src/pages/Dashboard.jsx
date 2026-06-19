import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Award, TrendingUp, ArrowRight, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import axios from 'axios';
import { UserContext } from '@/lib/User';

export default function Dashboard() {
  const { user } = useContext(UserContext);
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  const getUserDetails = async () => {
    try {
     const res = await axios.get(
  "http://localhost:5000/api/v1/auth/get-user",
  {
    params: { email: user.email },
    withCredentials: true,             
    headers: {
      "Content-Type": "application/json"
    }
  }
);

      if (res?.data?.success) {
        setUserDetails(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch user details:", error);
    } finally {
      setLoading(false);
    }
  };
  console.log(user);

  useEffect(() => {
    if (user?.email) {
      getUserDetails();
    }
  }, [user]);

  const enrolled = userDetails?.enrolled_courses || [];
  const totalEnrolled = userDetails?.total_enrolled || 0;

  // Find course to continue (highest progress or most recent)
  const continueCourse = enrolled
    .sort((a, b) => (b.progress || 0) - (a.progress || 0))[0];

  const stats = [
    { 
      label: 'Enrolled Courses', 
      value: totalEnrolled, 
      icon: BookOpen 
    },
    { 
      label: 'Hours Learned', 
      value: enrolled.length * 12, 
      icon: Clock 
    },
    { 
      label: 'Certificates', 
      value: enrolled.filter(e => e.progress === 100).length, 
      icon: Award 
    },
    { 
      label: 'Avg Progress', 
      value: enrolled.length 
        ? Math.round(enrolled.reduce((sum, e) => sum + (e.progress || 0), 0) / enrolled.length) + '%' 
        : '0%', 
      icon: TrendingUp 
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl border border-white/80 p-7 shadow-sm relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #FED202 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
        
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
          Welcome back, <span className="text-primary">{userDetails?.user?.full_name || user?.name}</span>! 👋
        </h1>
        <p className="text-muted-foreground mt-2 font-body text-base">
          Ready to continue your learning journey?
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3 }}
            className="glass rounded-2xl border border-white/80 p-5 shadow-sm relative overflow-hidden group"
          >
            <motion.div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center mb-3">
              <stat.icon className="w-5 h-5 text-primary" />
            </div>
            
            <p className="font-heading text-2xl font-bold tracking-tight">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-body">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Continue Learning */}
      {continueCourse && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl border border-white/80 p-6 shadow-sm"
        >
          <h2 className="font-heading font-bold text-lg mb-4 tracking-tight">Continue Learning</h2>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center flex-shrink-0"
            >
              <PlayCircle className="w-8 h-8 text-primary" />
            </motion.div>

            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-semibold truncate">{continueCourse.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {continueCourse.instructor_name}
              </p>
              
              <div className="flex items-center gap-3 mt-3">
                <Progress value={continueCourse.progress || 0} className="flex-1 h-1.5" />
                <span className="text-sm font-semibold text-foreground/70 shrink-0">
                  {continueCourse.progress || 0}%
                </span>
              </div>
            </div>

            <Link to={`/dashboard/${continueCourse.course_url}`}>
              <Button className="gap-2 rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/20 font-semibold shrink-0">
                Resume <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      )}

      {/* Recommended Courses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-2xl border border-white/80 p-6 shadow-sm"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-heading font-bold text-lg tracking-tight">Recommended for You</h2>
          <Link to="/courses">
            <Button variant="ghost" size="sm" className="gap-1 text-primary font-medium rounded-xl hover:bg-primary/10">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {/* Add your COURSES data source here or fetch from API */}
          {/* Example placeholder - replace with real recommended courses */}
          {enrolled.length === 0 && (
            <p className="text-muted-foreground col-span-full py-8 text-center">
              Start your first course to get personalized recommendations.
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}