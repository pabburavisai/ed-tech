import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Award, Users, ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../effects/ScrollReveal';

const outcomes = [
  {
    icon: Briefcase, title: 'Job Placement', stat: '94%',
    desc: 'Our graduates land tech roles within 6 months of completion.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80',
  },
  {
    icon: TrendingUp, title: 'Salary Growth', stat: '65%',
    desc: 'Average salary increase after completing our programs.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80',
  },
  {
    icon: Award, title: 'Industry Certified', stat: '100+',
    desc: 'Earn certificates recognized by top tech companies worldwide.',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&q=80',
  },
  {
    icon: Users, title: 'Alumni Network', stat: '50K+',
    desc: 'Join professionals in our global alumni community.',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&q=80',
  },
];

export default function CareerOutcomes() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden xl:block">
        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
          alt="career" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <ScrollReveal variant="fadeUp" className="text-center mb-14">
          <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-3">Why XceedEdge</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold">
            Career <span className="text-primary">Outcomes</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto text-lg">
            Real results from real students. Our track record speaks for itself.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {outcomes.map((item, i) => (
            <ScrollReveal key={item.title} variant="flip" delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 280 }}
                className="bg-primary/10 border border-primary/20 rounded-2xl overflow-hidden group cursor-default"
              >
                <div className="relative h-28 overflow-hidden">
                  <img src={item.image} alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-2 left-3">
                    <motion.p whileHover={{ scale: 1.1 }} className="font-heading text-3xl font-bold text-primary">
                      {item.stat}
                    </motion.p>
                  </div>
                  <div className="absolute top-2 right-2">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: -10 }}
                      className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md"
                    >
                      <item.icon className="w-4 h-4 text-primary-foreground" />
                    </motion.div>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-heading font-bold text-sm mb-1 flex items-center gap-1">
                    {item.title}
                    <motion.div
                      whileHover={{ x: 2, y: -2 }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ArrowUpRight className="w-3 h-3 text-primary" />
                    </motion.div>
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}