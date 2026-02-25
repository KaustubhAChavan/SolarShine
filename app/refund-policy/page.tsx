'use client';

import Link from 'next/link';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function RefundPolicy() {
  const sections = [
    {
      title: 'Service Satisfaction Guarantee',
      content:
        "If you're not satisfied with the quality of the solar panel cleaning service, we will re-clean your panels at no charge within 48 hours of the original service date.",
    },
    {
      title: 'Cancellation Policy',
      content:
        'You may cancel your scheduled service up to 24 hours before the appointment time for a full refund. Cancellations made less than 24 hours before the service are non-refundable.',
    },
    {
      title: 'Payment Disputes',
      content:
        'If you have a dispute regarding your payment or service charges, please raise it within 7 days of the service date by emailing hello@solarshine.in with details and supporting documentation.',
    },
    {
      title: 'Non-Refundable Cases',
      content:
        'Refunds are not applicable if: (1) solar panels were already damaged before our service, (2) access to your property was not provided at the scheduled time, or (3) you requested modifications to the service after completion.',
    },
    {
      title: 'Contact',
      content:
        'For refund requests or payment concerns, contact us at hello@solarshine.in or WhatsApp at +91-XXXXXXXXXX. We will review your request and respond within 2 business days.',
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <Link href="/" className="text-accent hover:underline mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Refund Policy</h1>
            <p className="text-muted-foreground">
              Last updated: February 2026
            </p>
          </motion.div>

          {/* Content Sections */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
            className="space-y-8"
          >
            {sections.map((section, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="glass-effect p-8 rounded-lg"
              >
                <div className="flex items-start gap-4">
                  <Check className="text-accent mt-1 flex-shrink-0" size={24} />
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-effect p-8 rounded-lg border-2 border-accent mt-12"
          >
            <h3 className="text-xl font-bold mb-4">Questions about our refund policy?</h3>
            <p className="text-muted-foreground mb-6">
              We're committed to your satisfaction. If you have any questions, feel free to reach out.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-accent text-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all"
            >
              Contact Support
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
