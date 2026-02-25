'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';

export default function Pricing() {
  const plans = [
    {
      name: 'Basic Clean',
      price: '$199',
      description: 'Perfect for seasonal maintenance',
      features: [
        'Standard panel cleaning',
        'Water spot removal',
        'Basic inspection',
        'Free quote within 24 hours',
      ],
    },
    {
      name: 'Premium Plan',
      price: '$349',
      description: 'Most popular choice',
      features: [
        'Deep cleaning service',
        'Full system inspection',
        'Performance report',
        'Bird deterrent check',
        'Priority scheduling',
      ],
      highlighted: true,
    },
    {
      name: 'Annual Maintenance',
      price: '$899',
      description: 'Best value for long-term',
      features: [
        '4 seasonal cleanings',
        'Quarterly inspections',
        'System optimization',
        'Emergency service included',
        '20% discount on repairs',
        'Dedicated support line',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No hidden fees. Choose the plan that works best for you
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 items-start"
        >
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={plan.highlighted ? 'relative' : ''}
            >
              {plan.highlighted && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
                >
                  <div className="bg-gradient-to-r from-accent to-secondary text-primary px-4 py-1 rounded-full text-sm font-bold shadow-lg animate-pulse">
                    Most Popular
                  </div>
                </motion.div>
              )}
              <motion.div
                variants={itemVariants}
                className={`rounded-xl overflow-visible transition-all hover:scale-105 ${
                  plan.highlighted
                    ? 'glass-effect border-2 border-accent ring-2 ring-accent p-8 relative mt-0'
                    : 'glass-effect p-8 mt-6'
                }`}
              >

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-5xl font-bold text-accent">{plan.price}</span>
                <span className="text-muted-foreground ml-2">one-time</span>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href={`https://wa.me/1234567890?text=I'm%20interested%20in%20the%20${encodeURIComponent(plan.name)}`}
                  className={`w-full py-3 rounded-lg font-semibold transition-all mb-8 block text-center ${
                    plan.highlighted
                      ? 'bg-accent text-primary hover:shadow-lg hover:shadow-accent/50 glow-border'
                      : 'border-2 border-accent text-accent hover:bg-accent hover:text-primary'
                  }`}
                >
                  Get Started
                </Link>
              </motion.div>

              <div className="space-y-4">
                {plan.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-start gap-3">
                    <Check size={20} className="text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              </motion.div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            Not sure which plan is right for you?{' '}
            <Link href="/contact" className="text-accent hover:underline font-semibold">
              Contact us
            </Link>{' '}
            for a free consultation
          </p>
        </motion.div>
      </div>
    </section>
  );
}
