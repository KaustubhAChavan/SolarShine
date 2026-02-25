'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

export default function SocietyDealSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Tab */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        initial={{ x: 100 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="hidden lg:fixed right-0 top-1/3 z-40 bg-accent text-primary px-3 py-8 rounded-l-lg font-bold shadow-lg hover:shadow-xl transition-all"
        style={{ writingMode: 'vertical-lr', textOrientation: 'mixed' }}
        aria-label="Toggle society deals"
      >
        <span className="text-sm">Society Deal?</span>
      </motion.button>

      {/* Expandable Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ duration: 0.3 }}
            className="hidden lg:fixed right-0 top-1/3 z-50 bg-card border-l-2 border-accent shadow-2xl rounded-l-lg p-6 w-72"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="mt-8">
              <h3 className="text-lg font-bold mb-3">Special Deal</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Get bulk cleaning for your entire housing society. Special rates for 20+ panels.
              </p>
              <Link
                href="/get-quote"
                onClick={() => setIsOpen(false)}
                className="w-full bg-accent text-primary px-4 py-3 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-accent/50 transition-all block"
              >
                Get Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
