import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Phone, Mail, MapPin, Calendar, Edit3, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function AccountDetails({ user }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.full_name || user?.name || 'Student Name',
    email: user?.email || 'student@email.com',
    mobile: user?.mobile || '+91 98765 43210',
    location: user?.location || 'Mumbai, India',
    dob: user?.dob || '2000-01-15',
  });

  const fields = [
    { key: 'name', label: 'Full Name', Icon: User },
    { key: 'email', label: 'Email Address', Icon: Mail },
    { key: 'mobile', label: 'Mobile Number', Icon: Phone },
    { key: 'location', label: 'Location', Icon: MapPin },
    { key: 'dob', label: 'Date of Birth', Icon: Calendar, type: 'date' },
  ];

  const activity = [
    { label: 'Last Login', value: 'Today at 9:30 AM' },
    { label: 'Member Since', value: 'January 2026' },
    { label: 'Courses Enrolled', value: '3 Courses' },
    { label: 'Account Status', value: 'Active (PRO)', highlight: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight">Account Details</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage your profile and account settings</p>
        </div>
        <Button
          variant={editing ? 'outline' : 'default'}
          size="sm"
          onClick={() => setEditing(!editing)}
          className="gap-2 rounded-xl font-semibold"
        >
          {editing ? <><X className="w-4 h-4" />Cancel</> : <><Edit3 className="w-4 h-4" />Edit Profile</>}
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Profile Info */}
        <div className="glass rounded-2xl border border-white/80 p-6 space-y-4">
          <h3 className="font-heading font-bold text-base border-b border-black/6 pb-3">Profile Information</h3>
          {fields.map(({ key, label, Icon, type }, i) => (
            <motion.div key={key} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
              className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground font-medium">{label}</p>
                {editing ? (
                  <Input
                    type={type || 'text'}
                    value={form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    className="mt-1 h-8 text-sm rounded-lg border-black/15"
                  />
                ) : (
                  <p className="text-sm font-semibold text-foreground mt-0.5 truncate">{form[key]}</p>
                )}
              </div>
            </motion.div>
          ))}
          {editing && (
            <Button onClick={() => setEditing(false)} className="w-full gap-2 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/25">
              <Save className="w-4 h-4" /> Save Changes
            </Button>
          )}
        </div>

        {/* Account Activity */}
        <div className="space-y-4">
          <div className="glass rounded-2xl border border-white/80 p-6">
            <h3 className="font-heading font-bold text-base border-b border-black/6 pb-3 mb-4">Account Activity</h3>
            <div className="space-y-3">
              {activity.map(({ label, value, highlight }, i) => (
                <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                  className="flex justify-between items-center p-3 rounded-xl bg-white/50 border border-white/80">
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <span className={`text-sm font-bold ${highlight ? 'text-primary' : 'text-foreground'}`}>{value}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl border border-white/80 p-5 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center flex-shrink-0">
              <span className="font-heading font-black text-2xl text-primary">
                {(user?.full_name || user?.name || 'S')[0].toUpperCase()}
              </span>
            </div>
            <div>
              <p className="font-heading font-bold text-base">{user?.full_name || user?.name || 'Student'}</p>
              <p className="text-xs text-muted-foreground">{user?.email || 'student@email.com'}</p>
              <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/15 text-primary">
                PRO Member
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}