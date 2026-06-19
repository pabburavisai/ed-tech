import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Shield, Phone, Hash, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import html2canvas from 'html2canvas';

export default function StudentIDCard({ course, user }) {
  const cardRef = useRef(null);
  const studentName = user?.full_name || user?.name || 'Student Name';
  const studentId = 'XE-' + (user?.id || '2024').toString().slice(-6).toUpperCase().padStart(6, '0');
  const mobile = user?.mobile || '+91 98765 43210';

  const downloadCard = async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { scale: 3, backgroundColor: null, useCORS: true });
    const link = document.createElement('a');
    link.download = `${studentName.replace(/\s+/g, '_')}_ID_Card.jpg`;
    link.href = canvas.toDataURL('image/jpeg', 0.95);
    link.click();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">Student ID Card</h2>
        <p className="text-muted-foreground text-sm mt-1">Your official XceedEdge student identification</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* The actual ID card */}
        <div
          ref={cardRef}
          className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl shadow-black/25"
          style={{ background: 'linear-gradient(135deg, #0B0B0B 0%, #1a1a1a 50%, #0B0B0B 100%)' }}
        >
          {/* Top accent */}
          <div className="h-2 w-full" style={{ background: 'linear-gradient(90deg, #FED202, #f5a623, #FED202)' }} />

          {/* Header */}
          <div className="px-6 pt-5 pb-4 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <p className="font-heading font-black text-white text-sm tracking-wide">XceedEdge</p>
                <p className="text-[9px] text-white/50 tracking-widest uppercase">Student ID</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-primary/20 border border-primary/40 rounded-full px-2.5 py-1">
              <Shield className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-bold text-primary">PRO</span>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 py-5 flex gap-5 items-start">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-primary/40 flex items-center justify-center overflow-hidden">
                <span className="font-heading font-black text-3xl text-primary">
                  {studentName[0]?.toUpperCase()}
                </span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-[#0B0B0B]" />
            </div>
            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-heading font-black text-white text-lg leading-tight">{studentName}</p>
              <p className="text-primary text-xs font-semibold mt-0.5">{course.title}</p>
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center gap-2">
                  <Hash className="w-3 h-3 text-white/40 flex-shrink-0" />
                  <span className="text-white/70 text-xs font-mono">{studentId}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3 h-3 text-white/40 flex-shrink-0" />
                  <span className="text-white/70 text-xs">{mobile}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-5">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 flex items-center justify-between">
              <div>
                <p className="text-[9px] text-white/40 uppercase tracking-wider">Valid Through</p>
                <p className="text-white text-xs font-semibold mt-0.5">December 2026</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-white/40 uppercase tracking-wider">Batch</p>
                <p className="text-white text-xs font-semibold mt-0.5">2026 A</p>
              </div>
            </div>
          </div>
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        </div>

        {/* Info & Download */}
        <div className="space-y-4 flex-1">
          <div className="glass rounded-2xl border border-white/80 p-5 space-y-4">
            <h3 className="font-heading font-bold text-base">Card Details</h3>
            {[
              { label: 'Full Name', value: studentName },
              { label: 'Student ID', value: studentId },
              { label: 'Course', value: course.title },
              { label: 'Mobile', value: mobile },
              { label: 'Status', value: 'PRO Member', highlight: true },
            ].map(({ label, value, highlight }) => (
              <div key={label} className="flex justify-between items-center border-b border-black/5 pb-3 last:border-0 last:pb-0">
                <span className="text-sm text-muted-foreground font-medium">{label}</span>
                <span className={`text-sm font-semibold ${highlight ? 'text-primary' : 'text-foreground'}`}>{value}</span>
              </div>
            ))}
          </div>

          <Button onClick={downloadCard} className="w-full gap-2 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/30 hover:bg-primary/90">
            <Download className="w-4 h-4" />
            Download ID Card (JPG)
          </Button>
        </div>
      </div>
    </div>
  );
}