'use client';

import { motion } from 'framer-motion';
import { Phone, Calendar, Truck, CheckCircle } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Phone,
      title: 'Contact Us',
      description: 'Call or message us on WhatsApp to schedule your free consultation',
    },
    {
      icon: Calendar,
      title: 'Schedule',
      description: 'We confirm a convenient time that works best for you',
    },
    {
      icon: Truck,
      title: 'Professional Service',
      description: 'Our certified team arrives and cleans your solar panels thoroughly',
    },
    {
      icon: CheckCircle,
      title: 'Inspection & Report',
      description: 'Receive a detailed report with efficiency improvements and recommendations',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="howitworks" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple, transparent process to get your panels shining again
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6 relative"
        >
          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/4 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent pointer-events-none" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div key={idx} variants={itemVariants} className="relative">
                <div className="glass-effect p-8 rounded-xl text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-accent text-primary font-bold rounded-full flex items-center justify-center text-sm">
                    {idx + 1}
                  </div>

                  {/* Icon */}
                  <div className="mb-4 inline-block p-4 bg-accent/10 rounded-lg">
                    <Icon size={28} className="text-accent" />
                  </div>

                  {/* Content */}
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">Ready to restore your solar panel efficiency?</p>
          <a
            href="https://wa.me/1234567890?text=Hi%20SolarShine!%20I%27d%20like%20to%20schedule%20a%20cleaning"
            className="inline-block bg-accent text-primary px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all glow-border"
          >
            Start Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
