'use client';

import { motion } from 'framer-motion';

export default function BookingStatusBadge() {
  return (
    <motion.div
      animate={{ opacity: [1, 0.7, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="flex items-center gap-2 ml-4"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-2.5 h-2.5 rounded-full bg-green-500"
      />
      <span className="text-xs font-semibold text-green-500">Booking Open</span>
    </motion.div>
  );
}
