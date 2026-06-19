import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Shield, Code, BarChart3, Cloud, ArrowRight } from 'lucide-react';
import ScrollReveal from '../effects/ScrollReveal';

const categories = [
  {
    id: 'ai-ml', name: 'AI & Machine Learning', count: 3,
    icon: Brain,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80',
    desc: 'GenAI, LLMs, Agents & ML',
  },
  {
    id: 'cybersecurity', name: 'Cybersecurity', count: 2,
    icon: Shield,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80',
    desc: 'VAPT, SOC & Ethical Hacking',
  },
  {
    id: 'web-dev', name: 'Web Development', count: 2,
    icon: Code,
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&q=80',
    desc: 'Full Stack, React & Java',
  },
  {
    id: 'data-science', name: 'Data Science', count: 1,
    icon: BarChart3,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80',
    desc: 'Python, Analytics & Pandas',
  },
  {
    id: 'cloud', name: 'Cloud & Enterprise', count: 1,
    icon: Cloud,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80',
    desc: 'ServiceNow, ITSM & Cloud',
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollReveal variant="fadeUp" className="text-center mb-14">
          <motion.span
            whileInView={{ opacity: [0, 1] }}
            className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-3"
          >
            What You'll Learn
          </motion.span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold">
            Explore <span className="text-primary">Categories</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto text-lg">
            Choose from our diverse range of tech domains curated for the modern job market.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Large featured card */}
          <ScrollReveal variant="fadeLeft" className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
            {(() => { const FeaturedIcon = categories[0].icon; return (
            <Link to={`/courses?category=${categories[0].id}`} className="block group h-full">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative h-full min-h-[340px] rounded-2xl overflow-hidden border border-border shadow-xl cursor-pointer"
              >
                <img src={categories[0].image} alt={categories[0].name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-3 shadow-lg"
                  >
                    <FeaturedIcon className="w-6 h-6 text-primary-foreground" />
                  </motion.div>
                  <h3 className="font-heading text-xl font-bold text-white">{categories[0].name}</h3>
                  <p className="text-white/60 text-sm mt-1">{categories[0].desc}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-white/50 text-xs">{categories[0].count} courses</span>
                    <motion.div whileHover={{ x: 4 }} className="flex items-center gap-1 text-primary text-sm font-medium">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </Link>
            ); })()}
          </ScrollReveal>

          {/* Remaining cards */}
          {categories.slice(1).map((cat, i) => {
            const CatIcon = cat.icon;
            return (
            <ScrollReveal key={cat.id} variant="fadeUp" delay={i * 0.1}>
              <Link to={`/courses?category=${cat.id}`} className="block group">
                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="relative h-40 rounded-2xl overflow-hidden border border-border shadow-lg cursor-pointer"
                >
                  <img src={cat.image} alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute inset-0 p-4 flex flex-col justify-end">
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 8 }}
                        className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-md flex-shrink-0"
                      >
                        <CatIcon className="w-4 h-4 text-primary-foreground" />
                      </motion.div>
                      <div>
                        <h3 className="font-heading font-semibold text-sm text-white leading-tight">{cat.name}</h3>
                        <p className="text-white/50 text-xs">{cat.desc}</p>
                      </div>
                    </div>
                  </div>
                  {/* Hover overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-primary/20 transition-opacity"
                  />
                </motion.div>
              </Link>
            </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}