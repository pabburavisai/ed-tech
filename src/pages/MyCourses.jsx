import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlayCircle, Clock, BarChart3, Sparkles, Loader2 } from 'lucide-react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { UserContext } from '@/lib/User';

export default function MyCourses() {
  const { user } = useContext(UserContext);

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMyCourses = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: result } = await axios.post(
        'https://xceededge.com/get-user-details.php',
        { session: user?.session },
        { headers: { "Content-Type": "application/json" } }
      );

      if (result.success) {
        setCourses(result.enrolled_courses || []);
      } else {
        setError(result.message || "Failed to fetch courses");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load your courses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.session) {
      fetchMyCourses();
    }
  }, [user]);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold tracking-tight">My Courses</h1>
          <p className="text-muted-foreground text-sm mt-1 font-body">
            {courses.length} course{courses.length !== 1 ? 's' : ''} enrolled
          </p>
        </div>
        {courses.length > 0 && (
          <Link to="/courses">
            <Button variant="outline" size="sm" className="glass rounded-xl text-sm font-medium border-black/10">
              Browse More
            </Button>
          </Link>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : error ? (
        <div className="text-center py-16 text-red-500">{error}</div>
      ) : courses.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.course_id || course.enrollment_id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl border border-white/80 overflow-hidden shadow-sm shadow-black/5 group"
            >
              {/* Course Banner */}
              <div className="relative h-32 bg-gradient-to-br from-primary/20 to-transparent overflow-hidden">
                {course.image_url ? (
                  <img
                    src={course.image_url}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-transparent">
                    <span className="font-heading text-6xl font-black text-primary/20 select-none">
                      {course.title?.[0] || 'C'}
                    </span>
                  </div>
                )}

                <div className="absolute top-3 right-3">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/90 text-black">
                    {course.level}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <h3 className="font-heading font-bold text-base leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5" />
                    {course.level}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold">{course.progress || 0}%</span>
                  </div>
                  <Progress value={course.progress || 0} className="h-1.5" />
                </div>

                <Link to={`/dashboard/${course?.course_url}`}>
                  <Button className="w-full gap-2 rounded-xl bg-primary hover:bg-primary/90 font-semibold mt-2">
                    <PlayCircle className="w-4 h-4" />
                    {course.progress > 0 ? 'Resume Learning' : 'Start Course'}
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-24 glass rounded-3xl border border-white/80"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6"
          >
            <Sparkles className="w-10 h-10 text-primary" />
          </motion.div>
          <h3 className="font-heading font-bold text-2xl">No courses yet</h3>
          <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
            You haven't enrolled in any courses. Start your learning journey today!
          </p>
          <Link to="/courses">
            <Button className="mt-8 rounded-xl px-10" size="lg">
              Browse All Courses
            </Button>
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}