import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, Calendar, Download, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const recordings = [
  { id: 1, title: 'Introduction to Generative AI', date: '2026-04-01', duration: '1h 32m', views: 240, module: 'Module 1', thumbnail: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=300&q=70' },
  { id: 2, title: 'Understanding LLMs & Transformers', date: '2026-04-05', duration: '1h 48m', views: 198, module: 'Module 2', thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=300&q=70' },
  { id: 3, title: 'Prompt Engineering Deep Dive', date: '2026-04-10', duration: '2h 05m', views: 175, module: 'Module 2', thumbnail: 'https://images.unsplash.com/photo-1655720033654-a4239dd42d10?w=300&q=70' },
  { id: 4, title: 'OpenAI API Integration Workshop', date: '2026-04-15', duration: '1h 20m', views: 143, module: 'Module 3', thumbnail: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=300&q=70' },
  { id: 5, title: 'RAG Architecture & Vector Databases', date: '2026-04-20', duration: '1h 55m', views: 112, module: 'Module 4', thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&q=70' },
];

export default function ClassRecordings() {
  const [search, setSearch] = useState('');
  const filtered = recordings.filter(r => r.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight">Class Recordings</h2>
          <p className="text-muted-foreground text-sm mt-1">{recordings.length} sessions recorded</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search recordings..." value={search} onChange={e => setSearch(e.target.value)}
            className="pl-9 w-52 rounded-xl border-black/15 text-sm" />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
        {filtered.map((rec, i) => (
          <motion.div key={rec.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="glass rounded-2xl border border-white/80 overflow-hidden group cursor-pointer shadow-sm">
            {/* Thumbnail */}
            <div className="relative h-36 overflow-hidden bg-black">
              <img src={rec.thumbnail} alt={rec.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div whileHover={{ scale: 1.15 }}
                  className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-sm border border-white/50 flex items-center justify-center shadow-xl">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                </motion.div>
              </div>
              <span className="absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary text-primary-foreground">{rec.module}</span>
              <span className="absolute bottom-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/60 text-white flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" />{rec.duration}
              </span>
            </div>

            <div className="p-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-sm leading-tight line-clamp-2 group-hover:text-primary transition-colors">{rec.title}</h3>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(rec.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                  <span>{rec.views} views</span>
                </div>
              </div>
              <Button size="icon" variant="ghost" className="rounded-xl h-8 w-8 flex-shrink-0 hover:bg-primary/10">
                <Download className="w-3.5 h-3.5 text-primary" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}