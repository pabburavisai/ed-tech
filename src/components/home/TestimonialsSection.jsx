import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, BadgeCheck } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/data';
import ScrollReveal from '../effects/ScrollReveal';

const avatarImages = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80',
];

const companyLogos = ['Stripe', 'Netflix', 'Uber', 'DeepMind', 'Figma'];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);

  const next = () => { setDir(1); setCurrent((current + 1) % TESTIMONIALS.length); };
  const prev = () => { setDir(-1); setCurrent((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length); };

  const t = TESTIMONIALS[current];

  const slideVariants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 100 : -100, scale: 0.95 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -100 : 100, scale: 0.95 }),
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1920&q=80"
          alt="bg" className="w-full h-full object-cover opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/40 to-background" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <ScrollReveal variant="fadeUp" className="text-center mb-14">
          <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-3">Student Stories</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold">
            What Our <span className="text-primary">Students</span> Say
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Thumbnail strip */}
          <div className="hidden lg:flex flex-col gap-3 col-span-1">
            {TESTIMONIALS.map((t2, i) => (
              <motion.button
                key={i}
                onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i); }}
                whileHover={{ scale: 1.05, x: 4 }}
                className={`flex items-center gap-3 p-2 rounded-xl transition-all text-left ${i === current ? 'bg-primary/10 border border-primary/30' : 'hover:bg-muted'}`}
              >
                <img src={avatarImages[i]} alt={t2.name}
                  className={`w-10 h-10 rounded-full object-cover border-2 transition-all ${i === current ? 'border-primary' : 'border-transparent'}`} />
                <div>
                  <p className="text-xs font-semibold line-clamp-1">{t2.name}</p>
                  <p className="text-[10px] text-muted-foreground">{companyLogos[i]}</p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Main card */}
          <div className="col-span-1 lg:col-span-3" style={{ perspective: 1200 }}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={current}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="bg-card border rounded-3xl p-8 relative overflow-hidden shadow-xl"
              >
                {/* Decorative orbs */}
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/8 rounded-full blur-2xl" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-accent/8 rounded-full blur-2xl" />

                <motion.div
                  animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="inline-block mb-5"
                >
                  <Quote className="w-10 h-10 text-primary/25" />
                </motion.div>

                <p className="text-lg leading-relaxed text-foreground/80 italic font-medium">
                  "{t.text}"
                </p>

                <div className="flex items-center gap-1 mt-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <motion.div key={i} initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: i * 0.07 }}>
                      <Star className="w-4 h-4 fill-primary text-primary" />
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-5 pt-5 border-t">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    src={avatarImages[current]}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-heading font-bold text-sm">{t.name}</p>
                      <BadgeCheck className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                    <p className="text-xs text-primary mt-0.5 font-medium">{t.course}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3 mt-5">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={prev}
                className="w-9 h-9 rounded-full border bg-card flex items-center justify-center hover:bg-muted transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              {TESTIMONIALS.map((_, i) => (
                <motion.button key={i} onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i); }}
                  animate={{ width: i === current ? 24 : 8, backgroundColor: i === current ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground)/0.3)' }}
                  className="h-2 rounded-full" />
              ))}
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={next}
                className="w-9 h-9 rounded-full border bg-card flex items-center justify-center hover:bg-muted transition-colors">
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Stats sidebar */}
          <div className="hidden lg:flex flex-col gap-4 col-span-1">
            {[
              { label: 'Success Stories', val: '50K+', icon: '🎓' },
              { label: 'Avg Rating', val: '4.9★', icon: '⭐' },
              { label: 'Hired in 6mo', val: '94%', icon: '💼' },
            ].map((s, i) => (
              <ScrollReveal key={s.label} variant="fadeRight" delay={i * 0.15}>
                <motion.div whileHover={{ x: -4 }}
                  className="bg-muted/60 border rounded-xl p-3 text-center">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <p className="font-heading font-bold text-primary">{s.val}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}