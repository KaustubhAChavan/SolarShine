'use client';

import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (234) 567-890',
      link: 'tel:+1234567890',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@solarshine.com',
      link: 'mailto:info@solarshine.com',
    },
    {
      icon: MapPin,
      label: 'Address',
      value: '123 Solar Street, Sunny City, SC 12345',
    },
    {
      icon: Clock,
      label: 'Hours',
      value: 'Mon-Fri 8AM-6PM, Sat 9AM-4PM',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
              Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Contact us today for a free consultation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, idx) => {
              const Icon = info.icon;
              const content = (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-effect p-6 rounded-xl text-center h-full"
                >
                  <div className="mb-4 inline-block p-3 bg-accent/10 rounded-lg">
                    <Icon size={24} className="text-accent" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{info.label}</p>
                  <p className="font-semibold">{info.value}</p>
                </motion.div>
              );

              return info.link ? (
                <Link key={idx} href={info.link}>
                  {content}
                </Link>
              ) : (
                content
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Contact Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column - Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-4">Let's Get Started</h2>
                <p className="text-muted-foreground mb-4">
                  Our team is ready to help you maximize your solar efficiency. Whether you have questions about our services or want to schedule a cleaning, we're here to help.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: 'Fast Response',
                    description: 'We respond to inquiries within 24 hours',
                  },
                  {
                    title: 'Free Consultation',
                    description: 'Get expert advice with no obligation',
                  },
                  {
                    title: 'Easy Booking',
                    description: 'Schedule your service in just a few clicks',
                  },
                  {
                    title: '24/7 Emergency Support',
                    description: 'Available for urgent needs anytime',
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </motion.div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-xl mt-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <MessageCircle size={24} className="text-accent" />
                  <h3 className="font-bold text-lg">Prefer WhatsApp?</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Chat directly with us on WhatsApp for quick responses and easy scheduling.
                </p>
                <Link
                  href="https://wa.me/1234567890?text=Hi%20SolarShine!%20I%27d%20like%20to%20learn%20more%20about%20your%20services"
                  className="inline-block bg-accent text-primary px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all"
                >
                  Open WhatsApp
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Column - Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-xl h-fit sticky top-32"
            >
              <h3 className="text-2xl font-bold mb-6">Quick Quote Form</h3>
              <form
                action="https://formspree.io/f/YOUR_FORM_ID"
                method="POST"
                className="space-y-4"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-muted border border-muted-foreground/20 rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-muted border border-muted-foreground/20 rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full bg-muted border border-muted-foreground/20 rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="+1 (234) 567-890"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full bg-muted border border-muted-foreground/20 rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select a service</option>
                    <option value="standard-cleaning">Standard Cleaning</option>
                    <option value="deep-maintenance">Deep Maintenance</option>
                    <option value="preventive-care">Preventive Care Plan</option>
                    <option value="emergency">Emergency Service</option>
                    <option value="optimization">System Optimization</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full bg-muted border border-muted-foreground/20 rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    placeholder="Tell us about your solar system..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent text-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all"
                >
                  Send Message
                </button>
              </form>

              <p className="text-xs text-muted-foreground mt-4 text-center">
                We'll get back to you within 24 hours
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
