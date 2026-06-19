import React from 'react';
import { motion } from 'framer-motion';
import { Search, Hammer, BadgeCheck, Rocket, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../effects/ScrollReveal';

const steps = [
  {
    step: '01', title: 'Choose Your Path', icon: Search,
    desc: 'Explore courses and pick the perfect learning track for your career goals.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80',
  },
  {
    step: '02', title: 'Learn by Building', icon: Hammer,
    desc: 'Work on real-world projects with expert-guided curriculum and hands-on exercises.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80',
  },
  {
    step: '03', title: 'Get Certified', icon: BadgeCheck,
    desc: 'Complete assessments and earn industry-recognized certificates to showcase your skills.',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&q=80',
  },
  {
    step: '04', title: 'Land Your Dream Job', icon: Rocket,
    desc: 'Leverage our placement support, resume reviews, and interview prep to get hired.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80',
  },
];

export default function RoadmapSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-3">Your Journey</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold">
            Your Learning <span className="text-primary">Roadmap</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto text-lg">
            A clear path from where you are to where you want to be.
          </p>
        </ScrollReveal>

        <div className="relative">
          {/* Connector line desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
              className="h-full bg-primary origin-left"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <ScrollReveal key={step.step} variant="fadeUp" delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 280 }}
                  className="bg-primary/10 border border-primary/20 rounded-2xl overflow-hidden group cursor-default"
                >
                  <div className="relative h-32 overflow-hidden">
                    <img src={step.image} alt={step.title}
                      className="w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: -8 }}
                        className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg"
                      >
                        <step.icon className="w-5 h-5 text-primary-foreground" />
                      </motion.div>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="font-heading font-black text-2xl text-primary">
                        {step.step}
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-heading font-bold text-sm mb-1.5">{step.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* CTA */}
        <ScrollReveal variant="zoomIn" className="text-center mt-12">
          <Link to="/auth?mode=signup">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-base shadow-lg hover:bg-primary/90 transition-colors"
            >
              Start Your Journey <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}