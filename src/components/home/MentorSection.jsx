import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {  Briefcase, Star, X } from 'lucide-react';
import ScrollReveal from '../effects/ScrollReveal';
import profile from '../../utils/profile.png'

const mentors = [
  {
    name: 'K.Gangadhar',
    role: 'Full Stack JAVA Trainer',
    exp: '7+ years in Full Stack',
    track: 'Full Stack JAVA',
    image: 'https://xceededge.com/data/images/gangadhar.jpeg',
    students: '1.1K',
    rating: 4.9,
    bio: 'Ethical hacker and VAPT specialist who has worked with Fortune 500 companies. Trains students on real-world attack and defense methodologies.',
  },
  {
    name: 'B.R. Babu',
    role: 'Full Stack Python Trainer',
    exp: '6+ years in Full Stack',
    track: 'Full Stack Python',
    image: 'https://xceededge.com/data/images/B.R.Babu.jpeg',
    students: '1.8K',
    rating: 4.8,
    bio: 'Senior SOC analyst with experience at leading MNCs. Specializes in threat detection, incident response, and SIEM tools.',
  },
  {
    name: 'V Praveen kumar',
    role: 'Gen AI & Agentic AI Trainer',
    exp: '9+ years in Gen AI & Agentic AI ',
    track: 'Gen AI & Agentic AI',
    image: profile,
    students: '1.5K',
    rating: 4.9,
    bio: 'Specializes in Generative AI, LLMs, and autonomous AI agents. Trained hundreds of students who landed AI engineering roles.',
  },
  {
    name: 'Ch.Sruthi',
    role: 'AIML Instructor',
    exp: '12+ years in AI & ML',
    track: 'AI & Future Tech',
    image: profile,
    students: '3.2K',
    rating: 5.0,
    bio: 'AI researcher and practitioner who has built production ML systems. Makes complex AI concepts accessible and practical.',
  },
  {
    name: 'Alekhya',
    role: 'SoC',
    exp: '7+ years in SoC',
    track: 'Soc',
    image:'https://xceededge.com/data/images/Alekhya.jpeg',
    students: '2.4K',
    rating: 4.9,
    bio: 'Specializes in Generative AI, LLMs, and autonomous AI agents. Trained hundreds of students who landed AI engineering roles.',
  },
  {
    name: 'Roshan',
    role: 'VAPT Trainer',
    exp: '4+ years in VAPT',
    track: 'VAPT',
    image: profile,
    students: '1.2K',
    rating: 4.9,
    bio: 'Certified ServiceNow architect with deep enterprise implementation experience. Known for making complex workflows simple.',
  },
];

const trackColors = {
  'Cybersecurity': 'bg-blue-50 text-blue-700 border-blue-100',
  'AI & Future Tech': 'bg-purple-50 text-purple-700 border-purple-100',
  'Enterprise Tools': 'bg-green-50 text-green-700 border-green-100',
};

export default function MentorSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="py-24 relative overflow-hidden">
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(254,210,2,0.1) 0%, transparent 65%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <span className="inline-block text-primary text-sm font-bold tracking-widest uppercase mb-3 px-4 py-1.5 rounded-full glass-yellow">Learn From The Best</span>
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mt-4">
            Meet Your <span className="text-primary relative">
              Mentors
              <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-primary rounded-full origin-left" />
            </span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-lg font-body">
            Industry professionals who have been where you want to go  and will guide you there.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {mentors.map((mentor, i) => (
            <ScrollReveal key={mentor.name} variant="fadeUp" delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(mentor)}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                className="glass rounded-2xl border border-white/80 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-black/8 cursor-pointer group transition-all"
              >
                <div className="relative h-40 overflow-hidden">
                  <motion.img
                    src={mentor.image} alt={mentor.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-115"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  {/* Rating */}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-0.5">
                    <Star className="w-2.5 h-2.5 fill-primary text-primary" />
                    <span className="text-white text-[10px] font-bold">{mentor.rating}</span>
                  </div>
                  <div className="absolute bottom-2 left-0 right-0 text-center">
                    <h6 className="font-heading font-bold text-white text-sm">{mentor.name}</h6>
                  </div>
                </div>
                <div className="p-3 space-y-1.5">
                  <p className="text-xs font-bold text-primary font-body text-center">{mentor.role}</p>
                  <div className="flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
                    <Briefcase className="w-2.5 h-2.5" />
                    {mentor.exp}
                  </div>
                  <div className="text-[10px] text-center text-muted-foreground">{mentor.students} students</div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Mentor detail modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 40 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md mx-4"
            >
              <div className="glass rounded-3xl border border-white/80 overflow-hidden shadow-2xl">
                <div className="relative h-64 overflow-hidden">
                  <img src={selected.image} alt={selected.name} className="w-full h-full object-contain" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-4 left-5">
                    <h3 className="font-heading font-bold text-white text-xl">{selected.name}</h3>
                    <p className="text-primary text-sm font-semibold">{selected.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${trackColors[selected.track] || 'bg-primary/10 text-primary border-primary/20'}`}>
                      {selected.track}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                      <span className="text-sm font-bold">{selected.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{selected.students} students</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed font-body">{selected.bio}</p>
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-black/5">
                    <Briefcase className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-semibold">{selected.exp}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}