'use client';

import { motion } from 'framer-motion';

export default function CleaningFactsTicker() {
  const facts = [
    'Dirty panels lose up to 30% efficiency',
    "Mumbai's monsoon deposits heavy dust layer",
    'Regular cleaning pays for itself in 2 months',
    'Clean panels lower electricity bills by 15-25%',
  ];

  return (
    <section className="w-full bg-accent text-primary py-6 overflow-hidden">
      <div className="relative">
        <motion.div
          animate={{ x: [0, -2000] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="flex gap-12 whitespace-nowrap"
        >
          {[...facts, ...facts].map((fact, idx) => (
            <div key={idx} className="flex items-center gap-3 text-lg font-semibold flex-shrink-0">
              <span className="text-2xl">◆</span>
              <span>{fact}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
