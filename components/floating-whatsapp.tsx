'use client';

import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingWhatsApp() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed bottom-20 md:bottom-6 right-6 z-40"
    >
      <Link
        href="https://wa.me/1234567890?text=Hi%20SolarShine!%20I%27d%20like%20to%20learn%20more%20about%20your%20services"
        className="flex items-center justify-center w-16 h-16 bg-accent text-primary rounded-full shadow-lg hover:shadow-xl md:hover:scale-110 active:scale-95 transition-all glow-border group"
        aria-label="Chat with us on WhatsApp"
        onTouchStart={(e) => {
          e.currentTarget.style.transform = 'scale(0.95)';
        }}
        onTouchEnd={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <MessageCircle size={28} />
        </motion.div>
      </Link>

      {/* Floating Label */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-20 right-0 glass-effect px-4 py-2 rounded-lg whitespace-nowrap text-sm font-semibold pointer-events-none"
      >
        Message us!
      </motion.div>
    </motion.div>
  );
}
