import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, TrendingUp, ExternalLink, CheckCircle2, Clock, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';

const opportunities = [
  { id: 1, company: 'Google', role: 'AI Engineer', location: 'Bangalore', type: 'Full-time', salary: '₹28-42 LPA', deadline: '2026-05-20', logo: 'G', color: 'bg-blue-100 text-blue-600', status: 'open' },
  { id: 2, company: 'Microsoft', role: 'ML Developer', location: 'Hyderabad', type: 'Full-time', salary: '₹24-36 LPA', deadline: '2026-05-25', logo: 'M', color: 'bg-blue-100 text-blue-600', status: 'open' },
  { id: 3, company: 'Startups (via XceedEdge)', role: 'AI Product Engineer', location: 'Remote', type: 'Full-time', salary: '₹12-18 LPA', deadline: '2026-05-15', logo: 'X', color: 'bg-primary/20 text-primary', status: 'open' },
  { id: 4, company: 'TCS iON', role: 'Data Analyst', location: 'Mumbai', type: 'Contract', salary: '₹8-12 LPA', deadline: '2026-06-01', logo: 'T', color: 'bg-purple-100 text-purple-600', status: 'open' },
];

const placementStats = [
  { label: 'Job Openings', value: '24+', icon: Briefcase, color: 'text-primary' },
  { label: 'Avg Package', value: '₹8.5L', icon: TrendingUp, color: 'text-green-500' },
  { label: 'Partners', value: '120+', icon: Building, color: 'text-blue-500' },
  { label: 'Placed This Batch', value: '94%', icon: CheckCircle2, color: 'text-emerald-500' },
];

const timeline = [
  { step: 1, title: 'Resume Review', status: 'completed', date: 'April 10' },
  { step: 2, title: 'LinkedIn Optimization', status: 'completed', date: 'April 18' },
  { step: 3, title: 'Mock Interview', status: 'in-progress', date: 'May 5' },
  { step: 4, title: 'Job Applications', status: 'pending', date: 'May 15' },
  { step: 5, title: 'Final Placement', status: 'pending', date: 'June 2026' },
];

export default function PlacementSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">Placement Support</h2>
        <p className="text-muted-foreground text-sm mt-1">Your path to landing your dream job</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {placementStats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            className="glass rounded-2xl border border-white/80 p-4 text-center">
            <s.icon className={`w-6 h-6 mx-auto mb-2 ${s.color}`} />
            <p className="font-heading font-black text-xl">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Placement Journey */}
      <div className="glass rounded-2xl border border-white/80 p-5">
        <h3 className="font-heading font-bold text-base mb-5">Your Placement Journey</h3>
        <div className="relative">
          {timeline.map((t, i) => (
            <div key={t.step} className="flex gap-4 mb-4 last:mb-0">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 flex-shrink-0 z-10 ${
                  t.status === 'completed' ? 'bg-green-500 border-green-500 text-white' :
                  t.status === 'in-progress' ? 'bg-primary border-primary text-primary-foreground' :
                  'bg-background border-muted-foreground/30 text-muted-foreground'
                }`}>
                  {t.status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : t.step}
                </div>
                {i < timeline.length - 1 && (
                  <div className={`w-0.5 h-full mt-1 ${t.status === 'completed' ? 'bg-green-500' : 'bg-border'}`} style={{ minHeight: '16px' }} />
                )}
              </div>
              <div className="flex-1 pb-4 last:pb-0">
                <div className="flex items-center justify-between">
                  <p className={`font-heading font-bold text-sm ${t.status === 'pending' ? 'text-muted-foreground' : 'text-foreground'}`}>{t.title}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    t.status === 'completed' ? 'bg-green-100 text-green-700' :
                    t.status === 'in-progress' ? 'bg-primary/15 text-primary' :
                    'bg-muted text-muted-foreground'
                  }`}>{t.status === 'in-progress' ? 'In Progress' : t.status === 'completed' ? 'Done' : 'Upcoming'}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{t.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Job opportunities */}
      <div>
        <h3 className="font-heading font-bold text-base mb-4">Live Opportunities</h3>
        <div className="grid gap-3">
          {opportunities.map((job, i) => (
            <motion.div key={job.id} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 + 0.3 }}
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
              className="glass rounded-2xl border border-white/80 p-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center hover:border-primary/20 transition-colors">
              <div className={`w-11 h-11 rounded-xl ${job.color} flex items-center justify-center font-heading font-black text-lg flex-shrink-0`}>
                {job.logo}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-heading font-bold text-sm">{job.role} <span className="text-muted-foreground font-medium">at {job.company}</span></p>
                <div className="flex flex-wrap gap-3 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-primary" />{job.location}</span>
                  <span className="flex items-center gap-1"><Briefcase className="w-3 h-3 text-primary" />{job.type}</span>
                  <span className="flex items-center gap-1"><TrendingUp className="w-3 h-3 text-green-500 " /><span className="text-green-600 font-semibold">{job.salary}</span></span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-primary" />Deadline: {new Date(job.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                </div>
              </div>
              <Button size="sm" className="rounded-xl text-xs font-semibold bg-primary text-primary-foreground shadow-sm shadow-primary/25 hover:bg-primary/90 gap-1.5 flex-shrink-0">
                Apply Now <ExternalLink className="w-3 h-3" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}