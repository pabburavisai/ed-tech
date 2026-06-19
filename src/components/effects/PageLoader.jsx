import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-background"
        >
          {/* Animated logo */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotateY: -90 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 14, duration: 0.6 }}
            className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-2xl mb-6"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-heading text-2xl font-bold tracking-tight mb-8"
          >
            Xceed<span className="text-primary">Edge</span>
          </motion.span>

          {/* Progress bar */}
          <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
              className="h-full bg-primary rounded-full"
            />
          </div>

          {/* Orbiting particles */}
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-primary/40"
              animate={{
                rotate: [0, 360],
                x: [0, Math.cos(i * 2.1) * 60, 0],
                y: [0, Math.sin(i * 2.1) * 60, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.3, ease: 'linear' }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}