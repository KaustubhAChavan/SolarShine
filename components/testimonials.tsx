'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Homeowner, Los Angeles',
      content:
        'SolarShine transformed our solar experience. Our panel efficiency improved by 18% after their first cleaning. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Business Owner, San Diego',
      content:
        'Professional, punctual, and thorough. They handle my commercial panels monthly. Best investment for maintaining peak performance.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Homeowner, Phoenix',
      content:
        'Amazing customer service! They went above and beyond. My electricity output increased noticeably. Worth every penny!',
      rating: 5,
    },
    {
      name: 'David Martinez',
      role: 'Tech Entrepreneur, Scottsdale',
      content:
        'I was skeptical at first, but the results speak for themselves. 15% efficiency gain. Now I recommend them to all my friends.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">What Our Customers Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of satisfied customers who have maximized their solar efficiency
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-xl hover:border-accent/50 transition-all"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6">{`"${testimonial.content}"`}</p>

              {/* Author */}
              <div>
                <p className="font-bold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="glass-effect inline-block px-8 py-4 rounded-lg">
            <p className="text-muted-foreground text-sm mb-2">Trusted by homeowners and businesses</p>
            <div className="flex items-center justify-center gap-2">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <span className="font-bold">4.9/5 Average Rating</span>
              <span className="text-muted-foreground text-sm">(500+ reviews)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
