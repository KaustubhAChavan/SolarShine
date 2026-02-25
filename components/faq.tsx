'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'How often should I get my solar panels cleaned?',
      answer:
        'For most areas, we recommend cleaning every 3-6 months. Dusty or sandy areas may need more frequent cleaning. We offer monthly and quarterly maintenance plans tailored to your location and needs.',
    },
    {
      question: 'Will cleaning damage my solar panels?',
      answer:
        'No, our professional cleaning process is completely safe for your panels. We use specialized equipment and eco-friendly solutions that protect your investment while maximizing performance.',
    },
    {
      question: 'What if it rains after cleaning?',
      answer:
        'Rain is actually beneficial after cleaning as it helps rinse away any residue. However, we generally recommend scheduling cleaning during dry periods for optimal results.',
    },
    {
      question: 'Do you offer guarantees?',
      answer:
        'Yes! We guarantee satisfaction with every cleaning. If you\'re not satisfied, we\'ll return at no charge to make it right. We also provide a 30-day performance guarantee.',
    },
    {
      question: 'How much can I expect my efficiency to improve?',
      answer:
        'On average, customers see a 10-18% increase in energy output after professional cleaning. The exact improvement depends on how dirty your panels were and local environmental conditions.',
    },
    {
      question: 'Are you insured and certified?',
      answer:
        'Yes, we are fully insured, licensed, and certified. Our team undergoes continuous training on the latest safety protocols and cleaning techniques.',
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our services
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="glass-effect rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/20 transition-colors text-left"
              >
                <span className="font-semibold">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-accent transition-transform ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-4 border-t border-muted text-muted-foreground"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a
            href="https://wa.me/1234567890?text=Hi%20SolarShine!%20I%20have%20a%20question%20about%20your%20services"
            className="inline-block bg-accent text-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all"
          >
            Chat with Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
