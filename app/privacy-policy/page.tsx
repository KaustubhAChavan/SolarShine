'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('introduction');

  const sections = [
    {
      id: 'introduction',
      title: 'Introduction',
      content:
        'SolarShine ("we", "us", "our") operates the SolarShine website. This page informs you of our policies regarding collection and use of personal data when you use our service and the choices you have associated with that data.',
    },
    {
      id: 'information-collected',
      title: 'Information We Collect',
      content:
        'We collect information that you provide directly to us through contact forms on our website and Google Forms. This includes: name, phone number, email address, and service location. We do not store payment information directly — payments are processed through secure third-party payment gateways.',
    },
    {
      id: 'how-we-use',
      title: 'How We Use Your Information',
      content:
        'We use the information we collect for the following purposes: to provide you with service quotes and bookings, to follow up on your inquiries, to send service reminders and updates, and to improve our services based on your feedback.',
    },
    {
      id: 'third-party',
      title: 'Google Forms & Third Party Services',
      content:
        'Form data is collected via Google Forms and stored in Google Sheets. Your data is subject to Google\'s Privacy Policy. We do not share your personal information with third parties except as necessary to provide our services.',
    },
    {
      id: 'cookies',
      title: 'Cookies',
      content:
        'We use session cookies for dark/light mode preferences on our website. We also use Google Analytics 4 (GA4) to understand how users interact with our site. You can opt out of analytics tracking through your browser settings or by using Google\'s opt-out browser extension.',
    },
    {
      id: 'data-retention',
      title: 'Data Retention',
      content:
        'We retain your contact information for up to 12 months after your last interaction with us unless you request deletion. You can request deletion of your data at any time by contacting us.',
    },
    {
      id: 'your-rights',
      title: 'Your Rights',
      content:
        'You have the right to access, correct, or delete your personal data. To exercise these rights or have questions about our data practices, please contact us at hello@solarshine.in with your request.',
    },
    {
      id: 'childrens-privacy',
      title: "Children's Privacy",
      content:
        'Our services are not directed to anyone under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that a child under 13 has provided us with personal information, we take steps to delete such information.',
    },
    {
      id: 'changes',
      title: 'Changes to This Policy',
      content:
        'We may update this privacy policy from time to time. We will notify you of any changes by updating the "Last updated" date at the top of this page.',
    },
    {
      id: 'contact',
      title: 'Contact Us',
      content:
        'If you have questions about this privacy policy or our privacy practices, please contact us at hello@solarshine.in or call +91-XXXXXXXXXX.',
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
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

              {/* CTA Banner */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-effect p-8 rounded-lg border-2 border-accent mt-12"
              >
                <h3 className="text-xl font-bold mb-4">Have questions about your data?</h3>
                <p className="text-muted-foreground mb-6">
                  We're here to help. Get in touch with our team about your privacy concerns.
                </p>
                <Link
                  href="/contact"
                  className="inline-block bg-accent text-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all"
                >
                  Contact Us
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
