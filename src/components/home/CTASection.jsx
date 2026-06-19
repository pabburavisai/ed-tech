import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Zap, CheckCircle } from 'lucide-react';
import ScrollReveal from '../effects/ScrollReveal';

const perks = ['No prior experience needed', 'Industry-recognized certificates', 'Live doubt support', 'Job placement assistance'];

export default function CTASection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollReveal variant="zoomIn">
          <div className="relative rounded-3xl overflow-hidden min-h-[400px] flex items-center">
            {/* Background image with parallax */}
            <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80"
                alt="cta"
                className="w-full h-full object-cover"
              />
            </motion.div>
            {/* Overlays */}
            <div className="absolute inset-0 bg-foreground/95" />

            {/* Animated particles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-white/30"
                style={{ left: `${10 + i * 12}%`, top: `${15 + (i % 3) * 30}%` }}
                animate={{ y: [-12, 12, -12], opacity: [0.15, 0.5, 0.15], scale: [1, 1.3, 1] }}
                transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.25 }}
              />
            ))}

            {/* Grid texture */}
            <div className="absolute inset-0 opacity-10"
              style={{ backgroundImage: 'linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="relative z-10 px-8 sm:px-14 py-14 grid lg:grid-cols-2 gap-10 items-center w-full">
              {/* Left */}
              <div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-5 border border-white/20"
                >
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                    <Zap className="w-4 h-4" />
                  </motion.div>
                  Limited Time — 40% Off All Courses
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1]"
                >
                  Start Your<br />Tech Journey<br />
                  <span className="text-primary">Today</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 }}
                  className="text-white/70 mt-4 max-w-md text-base leading-relaxed"
                >
                  Join thousands of students building their dream tech careers. First lesson is completely free.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 }}
                  className="flex flex-wrap gap-3 mt-7"
                >
                  <Link to="/auth?mode=signup">
                    <motion.button
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-primary font-bold text-base shadow-xl hover:shadow-white/25 transition-shadow"
                    >
                      Get Started Free <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                  <Link to="/courses">
                    <motion.button
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-colors"
                    >
                      Browse Courses
                    </motion.button>
                  </Link>
                </motion.div>
              </div>

              {/* Right — perk checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {perks.map((perk, i) => (
                  <motion.div
                    key={perk}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    whileHover={{ x: 4, scale: 1.02 }}
                    className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/15"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    >
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    </motion.div>
                    <span className="text-white text-sm font-medium">{perk}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}