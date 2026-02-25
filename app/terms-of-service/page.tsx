'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';

export default function TermsOfService() {
  const [activeSection, setActiveSection] = useState('acceptance');

  const sections = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      content:
        'By accessing and using the SolarShine website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our services.',
    },
    {
      id: 'services-provided',
      title: 'Services Provided',
      content:
        'SolarShine provides residential and commercial solar panel cleaning services. We also operate a professional cleaner network platform that connects customers with trained cleaning professionals for solar panel maintenance and optimization.',
    },
    {
      id: 'booking-scheduling',
      title: 'Booking & Scheduling',
      content:
        'Bookings are confirmed via WhatsApp or email. We offer a 24-hour cancellation policy. If you need to reschedule, your first rescheduling is free of charge. Cancellations made less than 24 hours before the scheduled service may incur a fee.',
    },
    {
      id: 'pricing-payment',
      title: 'Pricing & Payment',
      content:
        'Prices provided are estimates. The final price will be confirmed on-site based on the actual condition and scope of work. We accept payment in cash and UPI after service completion. Payment is due within 24 hours of service.',
    },
    {
      id: 'cleaner-registration',
      title: 'Cleaner Registration',
      content:
        'Cleaners joining our network must pass background verification and complete our training program. By registering, cleaners agree to our platform commission terms, professional conduct standards, and customer satisfaction requirements.',
    },
    {
      id: 'liability',
      title: 'Liability Disclaimer',
      content:
        'SolarShine is not liable for pre-existing damage to solar panels. Our technicians are trained professionals, but accidents can occur. Any accidental damage claims must be reported within 24 hours of service with photographic evidence for investigation and resolution.',
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property',
      content:
        'All content on the SolarShine website, including text, images, logos, and graphics, is owned by SolarShine or licensed to us. You may not reproduce, distribute, or use this content without our written permission.',
    },
    {
      id: 'termination',
      title: 'Termination',
      content:
        'We reserve the right to terminate or suspend service to any user who violates these terms, engages in abusive behavior, or violates our community standards. Termination will be communicated via email.',
    },
    {
      id: 'governing-law',
      title: 'Governing Law',
      content:
        'These Terms of Service are governed by and construed in accordance with the laws of Maharashtra, India, and you irrevocably submit to the exclusive jurisdiction of the courts in Maharashtra.',
    },
    {
      id: 'contact',
      title: 'Contact',
      content:
        'For questions about these terms, please contact us at hello@solarshine.in or call +91-XXXXXXXXXX.',
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <Link href="/" className="text-accent hover:underline mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
            <p className="text-muted-foreground">
              Last updated: February 2026
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sticky TOC Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-32 glass-effect p-6 rounded-lg h-fit">
                <h3 className="font-bold mb-4 text-accent">Table of Contents</h3>
                <ul className="space-y-3 text-sm">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <button
                        onClick={() => setActiveSection(section.id)}
                        className={`text-left w-full transition-colors hover:text-accent ${
                          activeSection === section.id
                            ? 'text-accent font-semibold'
                            : 'text-muted-foreground'
                        }`}
                      >
                        {section.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-3 space-y-8"
            >
              {sections.map((section) => (
                <motion.section
                  key={section.id}
                  id={section.id}
                  initial={activeSection === section.id ? { opacity: 1 } : { opacity: 0.5 }}
                  animate={activeSection === section.id ? { opacity: 1 } : { opacity: 0.5 }}
                  transition={{ duration: 0.3 }}
                  className={`scroll-mt-32 ${activeSection === section.id ? 'border-l-4 border-accent pl-6' : ''}`}
                >
                  <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                </motion.section>
              ))}
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
