'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Sun, Mail, Phone, Clock, MapPin, Users } from 'lucide-react';

export default function GetQuotePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const contactOptions = [
    {
      icon: <div className="text-green-400 text-3xl">💬</div>,
      title: 'Chat on WhatsApp',
      subtitle: 'Fastest response — usually under 10 mins',
      badge: 'Recommended',
      href: 'https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20want%20to%20get%20a%20quote%20for%20solar%20panel%20cleaning',
      buttonText: 'Open WhatsApp',
      glowColor: 'hover:shadow-green-500/50 hover:border-green-500',
    },
    {
      icon: <Mail className="text-blue-400 text-3xl" />,
      title: 'Send an Email',
      subtitle: "We'll reply within 24 hours with a detailed quote",
      href: 'mailto:hello@solarshine.in?subject=Solar%20Panel%20Cleaning%20Quote&body=Hi%2C%20I%20would%20like%20a%20quote%20for%20solar%20panel%20cleaning.',
      buttonText: 'Send Email',
      glowColor: 'hover:shadow-blue-500/50 hover:border-blue-500',
    },
    {
      icon: <Phone className="text-accent text-3xl" />,
      title: 'Call Us Directly',
      subtitle: 'Speak to our team right now',
      href: 'tel:+91XXXXXXXXXX',
      buttonText: 'Call Now',
      glowColor: 'hover:shadow-accent/50 hover:border-accent',
    },
  ];

  const infoChips = [
    { icon: <Sun className="text-accent" size={20} />, text: 'Service: Solar Panel Cleaning' },
    { icon: <Clock className="text-secondary" size={20} />, text: 'Response Time: Within 2 Hours' },
    { icon: <Users className="text-accent" size={20} />, text: 'Available: Mon–Sat 8AM–7PM | Sun 10AM–4PM' },
    { icon: <MapPin className="text-secondary" size={20} />, text: 'Areas Served: Mumbai, Thane, Navi Mumbai, Pune' },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Link href="/" className="text-accent hover:underline mb-8 inline-block">
              ← Back to Home
            </Link>
          </motion.div>

          {/* Hero Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center mb-12"
          >
            <motion.div variants={itemVariants} className="mb-4">
              <Sun className="w-16 h-16 text-accent mx-auto mb-4 animate-glow" />
            </motion.div>
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-4 text-balance">
              You're One Step Away From Cleaner Panels
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose how you'd like to reach us — we'll get back to you instantly
            </motion.p>
          </motion.div>

          {/* Info Chips */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-4 mb-12"
          >
            {infoChips.map((chip, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-effect p-4 rounded-lg flex items-center gap-3"
              >
                {chip.icon}
                <span className="text-sm font-medium">{chip.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Option Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            {contactOptions.map((option, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`glass-effect p-8 rounded-xl transition-all hover:scale-105 ${option.glowColor} border-2 border-transparent hover:shadow-lg relative`}
              >
                {option.badge && (
                  <div className="absolute -top-3 right-4 bg-secondary text-primary text-xs font-bold px-3 py-1 rounded-full">
                    {option.badge}
                  </div>
                )}
                <div className="mb-4 flex justify-center">{option.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-center">{option.title}</h3>
                <p className="text-sm text-muted-foreground text-center mb-6">{option.subtitle}</p>
                <Link
                  href={option.href}
                  className="w-full bg-accent text-primary px-4 py-3 rounded-lg font-semibold text-center hover:shadow-lg transition-all block glow-border"
                >
                  {option.buttonText}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Google Form Section */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="mb-12"
          >
            <h2 className="text-2xl font-bold mb-6 text-center">Or fill this quick form and we'll call you back</h2>
            <div className="glass-effect p-8 rounded-xl">
              <iframe
                src="https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true"
                width="100%"
                height="600"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                className="rounded-lg"
              >
                Loading…
              </iframe>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
