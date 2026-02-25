'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasShown = typeof window !== 'undefined' && sessionStorage.getItem('loaderShown');
    
    if (!hasShown) {
      setIsVisible(true);
      sessionStorage.setItem('loaderShown', 'true');
      const timer = setTimeout(() => setIsVisible(false), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-background z-50 flex items-center justify-center"
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 mx-auto mb-6 flex items-center justify-center"
            >
              <span className="text-5xl">☀️</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-bold text-foreground"
            >
              SolarShine
            </motion.h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
