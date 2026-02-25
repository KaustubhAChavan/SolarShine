'use client';

import { motion } from 'framer-motion';
import { Sun, Wrench, CheckCircle, AlertCircle, Zap } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Sun,
      title: 'Standard Cleaning',
      description: 'Regular maintenance cleaning to keep panels operating at peak efficiency',
      features: ['Dust & debris removal', 'Water spot cleaning', 'Safety inspection'],
    },
    {
      icon: Wrench,
      title: 'Deep Maintenance',
      description: 'Comprehensive cleaning with system diagnostics and minor repairs',
      features: ['Deep clean', 'System check', 'Bird deterrent installation'],
    },
    {
      icon: CheckCircle,
      title: 'Preventive Care',
      description: 'Monthly or quarterly plans to maintain peak performance year-round',
      features: ['Scheduled cleanings', 'Priority service', 'Cost savings'],
    },
    {
      icon: AlertCircle,
      title: 'Emergency Service',
      description: 'Rapid response for urgent cleaning or damage assessment needs',
      features: ['24/7 availability', 'Same-day service', 'Emergency repairs'],
    },
    {
      icon: Zap,
      title: 'System Optimization',
      description: 'Performance analysis and efficiency optimization for maximum output',
      features: ['Full diagnostics', 'Efficiency report', 'Recommendations'],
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
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solar panel cleaning solutions tailored to your needs
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-effect p-6 rounded-xl hover:border-accent/50 transition-all hover:scale-105 cursor-pointer group"
              >
                <div className="mb-4 inline-block p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Icon size={24} className="text-accent" />
                </div>
                <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, fidx) => (
                    <li key={fidx} className="text-xs text-muted-foreground flex items-start gap-2">
                      <CheckCircle size={14} className="text-accent mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
