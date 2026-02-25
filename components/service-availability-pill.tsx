'use client';

import { motion } from 'framer-motion';

export default function ServiceAvailabilityPill() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="flex items-center justify-center gap-3 px-6 py-3 bg-background/50 backdrop-blur-md border border-muted rounded-full mx-auto w-fit"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-3 h-3 rounded-full bg-green-500"
      />
      <span className="text-sm font-medium text-foreground">
        Accepting bookings in Mumbai · Thane · Pune
      </span>
    </motion.div>
  );
}
