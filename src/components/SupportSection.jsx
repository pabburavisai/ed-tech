import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {  MessageCircle, Mail, Phone, Send, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const faqs = [
  { q: 'How do I access class recordings?', a: 'Class recordings are available in the "Class Recordings" section within 24 hours of the live session.' },
  { q: 'Can I download the notes and resources?', a: 'Yes! All notes and resources are available for download from the Notes and Resources sections.' },
  { q: 'How do I submit an assignment?', a: 'Go to the Assignments section, find the assignment, and click the "Submit" button to upload your work.' },
  { q: 'What is the placement support process?', a: 'Our placement team will assist you with resume reviews, mock interviews, and direct referrals to our 120+ hiring partners.' },
  { q: 'How do I upgrade or renew my subscription?', a: 'Contact us via email or call our support line. Our team will assist you with upgrades and renewals.' },
];

export default function SupportSection() {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    setSent(true);
    setForm({ subject: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold tracking-tight">Support</h2>
        <p className="text-muted-foreground text-sm mt-1">We're here to help you succeed</p>
      </div>

      {/* Contact Options */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: MessageCircle, title: 'Live Chat', subtitle: 'Available 9AM – 9PM IST', color: 'bg-blue-100 text-blue-600', action: 'Chat Now' },
          { icon: Mail, title: 'Email Support', subtitle: 'support@xceedge.com', color: 'bg-green-100 text-green-600', action: 'Send Email' },
          { icon: Phone, title: 'Call Us', subtitle: '+91 98765 43210', color: 'bg-primary/15 text-primary', action: 'Call Now' },
        ].map((opt, i) => (
          <motion.div key={opt.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="glass rounded-2xl border border-white/80 p-5 text-center hover:border-primary/20 transition-colors group cursor-pointer">
            <div className={`w-12 h-12 rounded-2xl ${opt.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
              <opt.icon className="w-6 h-6" />
            </div>
            <p className="font-heading font-bold text-sm">{opt.title}</p>
            <p className="text-xs text-muted-foreground mt-1">{opt.subtitle}</p>
            <Button size="sm" variant="outline" className="mt-3 rounded-xl text-xs font-semibold border-black/15 hover:bg-primary/10 w-full">
              {opt.action}
            </Button>
          </motion.div>
        ))}
      </div>

      {/* Message Form */}
      <div className="glass rounded-2xl border border-white/80 p-6 space-y-4">
        <h3 className="font-heading font-bold text-base">Send a Message</h3>
        {sent ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="py-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mx-auto mb-3">
              <Send className="w-7 h-7 text-green-500" />
            </div>
            <p className="font-heading font-bold text-base text-green-600">Message Sent!</p>
            <p className="text-sm text-muted-foreground mt-1">We'll get back to you within 24 hours.</p>
          </motion.div>
        ) : (
          <>
            <Input placeholder="Subject" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
              className="rounded-xl border-black/15 text-sm" />
            <Textarea placeholder="Describe your issue or question..." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              className="rounded-xl border-black/15 text-sm h-28 resize-none" />
            <Button onClick={handleSend} disabled={!form.subject || !form.message}
              className="w-full gap-2 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/25 hover:bg-primary/90">
              <Send className="w-4 h-4" /> Send Message
            </Button>
          </>
        )}
      </div>

      {/* FAQs */}
      <div className="glass rounded-2xl border border-white/80 p-6">
        <h3 className="font-heading font-bold text-base mb-4">Frequently Asked Questions</h3>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 + 0.3 }}
              className="border border-black/8 rounded-xl overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-primary/5 transition-colors">
                <span className="font-heading font-semibold text-sm">{faq.q}</span>
                {openFaq === i ? <ChevronUp className="w-4 h-4 text-primary flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />}
              </button>
              {openFaq === i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                  className="px-4 pb-4 text-sm text-muted-foreground">
                  {faq.a}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}