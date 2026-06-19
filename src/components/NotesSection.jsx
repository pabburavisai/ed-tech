import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye, BookOpen, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const notes = [
  { id: 1, title: 'Introduction to Generative AI - Complete Notes', module: 'Module 1', pages: 24, date: '2026-04-01', size: '2.4 MB', type: 'PDF', color: 'from-blue-500/20 to-blue-600/10' },
  { id: 2, title: 'LLM Architecture & Transformers Explained', module: 'Module 2', pages: 38, date: '2026-04-05', size: '4.1 MB', type: 'PDF', color: 'from-purple-500/20 to-purple-600/10' },
  { id: 3, title: 'Prompt Engineering Cheat Sheet', module: 'Module 2', pages: 10, date: '2026-04-10', size: '1.2 MB', type: 'PDF', color: 'from-primary/20 to-primary/10' },
  { id: 4, title: 'OpenAI API Reference & Examples', module: 'Module 3', pages: 18, date: '2026-04-15', size: '1.8 MB', type: 'PDF', color: 'from-green-500/20 to-green-600/10' },
  { id: 5, title: 'RAG & Vector Database Implementation Guide', module: 'Module 4', pages: 32, date: '2026-04-20', size: '3.6 MB', type: 'PDF', color: 'from-orange-500/20 to-orange-600/10' },
];

export default function NotesSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">Study Notes</h2>
        <p className="text-muted-foreground text-sm mt-1">{notes.length} documents available for download</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {notes.map((note, i) => (
          <motion.div key={note.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="glass rounded-2xl border border-white/80 p-5 group hover:border-primary/30 transition-colors shadow-sm">
            {/* Icon area */}
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${note.color} flex items-center justify-center mb-4`}>
              <FileText className="w-6 h-6 text-foreground" />
            </div>

            <h3 className="font-heading font-bold text-sm leading-snug group-hover:text-primary transition-colors mb-1">{note.title}</h3>
            <p className="text-xs text-muted-foreground mb-3">{note.module}</p>

            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
              <span className="flex items-center gap-1"><BookOpen className="w-3 h-3 text-primary" />{note.pages} pages</span>
              <span>{note.size}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-primary" />{new Date(note.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1 gap-1.5 rounded-xl text-xs font-semibold border-black/15 hover:bg-primary/10 hover:border-primary/30">
                <Eye className="w-3.5 h-3.5" /> View
              </Button>
              <Button size="sm" className="flex-1 gap-1.5 rounded-xl text-xs font-semibold bg-primary text-primary-foreground shadow-md shadow-primary/25 hover:bg-primary/90">
                <Download className="w-3.5 h-3.5" /> Download
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}