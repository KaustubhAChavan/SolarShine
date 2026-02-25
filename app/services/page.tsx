'use client';

import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';
import { Sun, Wrench, CheckCircle, AlertCircle, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState, useRef } from 'react';

export default function ServicesPage() {
  const [filter, setFilter] = useState('all');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tiltValues, setTiltValues] = useState<{ [key: number]: { x: number; y: number } }>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, idx: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    setTiltValues(prev => ({
      ...prev,
      [idx]: { x: rotateX, y: rotateY }
    }));
  };

  const handleMouseLeave = (idx: number) => {
    setTiltValues(prev => ({
      ...prev,
      [idx]: { x: 0, y: 0 }
    }));
  };
  const services = [
    {
      icon: Sun,
      title: 'Standard Cleaning',
      description: 'Regular maintenance cleaning to keep panels operating at peak efficiency',
      price: '$199',
      category: 'homeowners',
      features: [
        'Dust & debris removal',
        'Water spot cleaning',
        'Safety inspection',
        'Up to 10 panels',
        'Performance before/after check',
        'Eco-friendly solutions only',
      ],
      timeline: '2-3 hours',
    },
    {
      icon: Wrench,
      title: 'Deep Maintenance',
      description: 'Comprehensive cleaning with system diagnostics and minor repairs',
      price: '$349',
      category: 'homeowners',
      features: [
        'Deep cleaning service',
        'Full system inspection',
        'Minor repairs included',
        'Bird deterrent installation',
        'Performance optimization',
        'Warranty check',
      ],
      timeline: '4-5 hours',
    },
    {
      icon: CheckCircle,
      title: 'Preventive Care Plans',
      description: 'Monthly or quarterly plans to maintain peak performance year-round',
      price: '$89/month',
      category: 'societies',
      features: [
        'Monthly or quarterly cleanings',
        'Priority scheduling',
        'Extended warranty coverage',
        'System health reports',
        'Priority support line',
        'Seasonal optimization',
      ],
      timeline: 'Recurring',
    },
    {
      icon: AlertCircle,
      title: 'Emergency Service',
      description: 'Rapid response for urgent cleaning or damage assessment needs',
      price: '$299',
      category: 'homeowners',
      features: [
        '24/7 availability',
        'Same-day response',
        'Complete inspection',
        'Damage assessment',
        'Emergency repairs',
        'Insurance documentation',
      ],
      timeline: '1-2 hours response',
    },
    {
      icon: Zap,
      title: 'System Optimization',
      description: 'Performance analysis and efficiency optimization for maximum output',
      price: '$199',
      category: 'cleaners',
      features: [
        'Full diagnostics',
        'Efficiency report',
        'Performance recommendations',
        'Energy output analysis',
        'Cost-saving suggestions',
        '3-month follow-up included',
      ],
      timeline: '1-2 hours',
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
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Services</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solar panel solutions tailored to your specific needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {[
              { label: 'All Services', value: 'all' },
              { label: 'For Homeowners', value: 'homeowners' },
              { label: 'For Societies', value: 'societies' },
              { label: 'For Cleaners', value: 'cleaners' },
            ].map(tab => (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  filter === tab.value
                    ? 'bg-accent text-primary'
                    : 'border-2 border-accent text-accent hover:bg-accent/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services
              .filter(s => filter === 'all' || s.category === filter)
              .map((service, idx) => {
                const Icon = service.icon;
                const tilt = tiltValues[idx] || { x: 0, y: 0 };
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    onMouseMove={(e) => handleMouseMove(e as any, idx)}
                    onMouseLeave={() => handleMouseLeave(idx)}
                    style={{
                      perspective: '1000px',
                      transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                      transition: 'transform 0.1s ease-out'
                    }}
                    className="glass-effect p-8 rounded-xl hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/50 group flex flex-col h-full"
                  >
                  {/* Icon & Title */}
                  <div className="mb-4 inline-block p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors w-fit">
                    <Icon size={28} className="text-accent" />
                  </div>

                  <h3 className="font-bold text-2xl mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-grow">{service.description}</p>

                  {/* Price & Timeline */}
                  <div className="mb-6 pb-6 border-b border-muted">
                    <p className="text-3xl font-bold text-accent">{service.price}</p>
                    <p className="text-sm text-muted-foreground mt-1">{service.timeline}</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-6 flex-grow">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-3 text-sm">
                        <CheckCircle size={16} className="text-accent mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={`https://wa.me/1234567890?text=I'm%20interested%20in%20the%20${encodeURIComponent(service.title)}`}
                    className="w-full bg-accent text-primary px-4 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    Book Now
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                  </motion.div>
                );
              })}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Why Choose SolarShine?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Team',
                description: 'Certified professionals with years of experience in solar panel care',
              },
              {
                title: 'Guaranteed Results',
                description: 'We guarantee satisfaction or we return for free with no questions asked',
              },
              {
                title: 'Safe & Eco-Friendly',
                description: 'We use only safe, biodegradable solutions that protect your investment',
              },
              {
                title: '24/7 Support',
                description: 'Emergency services available round the clock for urgent needs',
              },
              {
                title: 'Transparent Pricing',
                description: 'No hidden fees, no surprises. Upfront pricing for every service',
              },
              {
                title: 'Proven Results',
                description: 'Average efficiency improvement of 15% after professional cleaning',
              },
            ].map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-xl text-center"
              >
                <h3 className="font-bold text-lg mb-2">{reason.title}</h3>
                <p className="text-muted-foreground text-sm">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Ready to Maximize Your Solar Efficiency?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get your free consultation today. No obligation, just honest advice on what's best for your system.
            </p>
            <Link
              href="https://wa.me/1234567890?text=Hi%20SolarShine!%20I'd%20like%20to%20learn%20more%20about%20your%20services"
              className="inline-block bg-accent text-primary px-8 py-4 rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-accent/50 transition-all glow-border"
            >
              Get Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
