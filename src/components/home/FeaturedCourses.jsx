import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Users, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { COURSES } from '@/lib/data';
import ScrollReveal from '../effects/ScrollReveal';

const courseImages = {
  'course-1': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
  'course-2': 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80',
  'course-3': 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=80',
  'course-4': 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80',
  'course-6': 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&q=80',
  'course-8': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80',
};

const levelColors = {
  'Beginner': 'bg-primary/20 text-primary-foreground border-primary/30',
  'Intermediate': 'bg-foreground/20 text-white border-foreground/30',
  'Advanced': 'bg-black/30 text-white border-white/20',
};

export default function FeaturedCourses() {
  const featured = COURSES.filter(c => c.featured);

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.015]"
        style={{ backgroundImage: 'linear-gradient(#0B0B0B 1px,transparent 1px),linear-gradient(90deg,#0B0B0B 1px,transparent 1px)', backgroundSize: '50px 50px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <ScrollReveal variant="fadeUp" className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14">
          <div>
            <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-3">Top Picks</span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold">
              Featured <span className="text-primary relative">Courses
              <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full origin-left" />
            </span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg text-lg">
              Handpicked by industry experts to fast-track your career in tech.
            </p>
          </div>
          <Link to="/courses" className="mt-4 sm:mt-0">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" className="gap-2 border-primary/30 text-primary hover:bg-primary/5">
                View All Courses <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          </Link>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((course, i) => (
            <ScrollReveal key={course.id} variant="fadeUp" delay={i * 0.08}>
              <Link to={`/course/${course.id}`} className="block group">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="glass rounded-2xl border border-white/80 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-black/8 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={courseImages[course.id] || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80'}
                      alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${levelColors[course.level]}`}>
                        {course.level}
                      </span>
                      {i < 2 && (
                        <motion.span
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary text-primary-foreground flex items-center gap-1"
                        >
                          <Flame className="w-3 h-3" /> Hot
                        </motion.span>
                      )}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-white text-xs font-medium">by {course.instructor.name}</p>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex gap-2 mb-2 flex-wrap">
                      {course.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-xs text-muted-foreground bg-white/60 border border-black/5 px-2.5 py-0.5 rounded-full font-body">{tag}</span>
                      ))}
                    </div>
                    <h3 className="font-heading font-bold text-base group-hover:text-primary transition-colors line-clamp-2 min-h-[2.5rem]">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2">{course.shortDescription}</p>

                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.4 }}>
                          <Clock className="w-3.5 h-3.5 text-primary/70" />
                        </motion.div>
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-primary/70" />
                        {(course.students / 1000).toFixed(1)}K students
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t">
                      <div className="flex items-center gap-1">
                        <motion.div whileHover={{ scale: 1.3, rotate: 20 }}>
                          <Star className="w-4 h-4 fill-primary text-primary" />
                        </motion.div>
                        <span className="text-sm font-bold">{course.rating}</span>
                        <span className="text-xs text-muted-foreground ml-0.5">({course.reviewCount})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground line-through">₹{course.originalPrice.toLocaleString('en-IN')}</span>
                        <motion.span whileHover={{ scale: 1.1 }} className="font-heading font-bold text-primary text-lg">
                          ₹{course.price.toLocaleString('en-IN')}
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}