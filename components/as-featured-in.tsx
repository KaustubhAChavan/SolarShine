'use client';

import { motion } from 'framer-motion';

export default function AsFeaturedIn() {
  const logos = [
    'Times of India',
    'YourStory',
    'Inc42',
    'Economic Times',
    'Startup India',
  ];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-muted-foreground text-sm uppercase tracking-wider mb-4">As Seen In</p>
          <h2 className="text-2xl md:text-3xl font-bold">Featured In Top Media</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
        >
          {logos.map((logo, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.1 }}
              className="grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
            >
              <div className="px-6 py-3 rounded-lg border-2 border-muted text-muted-foreground font-semibold text-center hover:border-accent hover:text-accent transition-all">
                {logo}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
