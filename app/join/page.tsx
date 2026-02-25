'use client';

import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { motion } from 'framer-motion';
import { Briefcase, DollarSign, Clock, Users, Award, TrendingUp, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function JoinPage() {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Competitive Pay',
      description: 'Earn $25-40 per hour depending on service type and experience',
    },
    {
      icon: Clock,
      title: 'Flexible Schedule',
      description: 'Choose your own hours and work as much as you want',
    },
    {
      icon: Briefcase,
      title: 'Professional Equipment',
      description: 'We provide all necessary tools and safety equipment',
    },
    {
      icon: Users,
      title: 'Supportive Team',
      description: 'Join a growing team of experienced solar professionals',
    },
    {
      icon: Award,
      title: 'Certification Training',
      description: 'We provide comprehensive training and certifications',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Opportunities for advancement to supervisor and manager roles',
    },
  ];

  const requirements = [
    'Valid driver\'s license and reliable transportation',
    'Ability to work at heights (physical requirements)',
    'Attention to detail and safety consciousness',
    'Team player with good communication skills',
    'Willingness to learn new skills',
    'Pass background check',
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
              Join Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Team</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're hiring experienced and enthusiastic solar panel cleaners. Build a rewarding career with SolarShine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Why Join SolarShine?</h2>
            <p className="text-lg text-muted-foreground">
              We offer competitive benefits and a supportive work environment
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  className="glass-effect p-6 rounded-xl hover:border-accent/50 transition-all"
                >
                  <div className="mb-4 inline-block p-3 bg-accent/10 rounded-lg">
                    <Icon size={24} className="text-accent" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-4">About the Role</h2>
                <p className="text-muted-foreground mb-4">
                  We're looking for detail-oriented professionals to join our growing solar panel cleaning team. You'll be responsible for providing top-quality cleaning services to residential and commercial clients.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Key Responsibilities</h3>
                <ul className="space-y-2">
                  {[
                    'Clean and maintain solar panel systems',
                    'Perform safety inspections and report issues',
                    'Provide excellent customer service',
                    'Maintain equipment and supplies',
                    'Document work and client feedback',
                    'Help train and mentor new team members',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-accent mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Requirements</h3>
                <ul className="space-y-2">
                  {requirements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-accent mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right Column - Application Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-xl h-fit"
            >
              <h3 className="text-2xl font-bold mb-6">Apply Now</h3>
              <form
                action="https://formspree.io/f/YOUR_FORM_ID"
                method="POST"
                className="space-y-4"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name *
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
                    Email Address *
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
                    Phone Number *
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
                  <label htmlFor="experience" className="block text-sm font-medium mb-2">
                    Years of Experience *
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    required
                    className="w-full bg-muted border border-muted-foreground/20 rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="">Select experience level</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5+">5+ years</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-medium mb-2">
                    Current Location *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    required
                    className="w-full bg-muted border border-muted-foreground/20 rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="City, State"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Tell Us About Yourself
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full bg-muted border border-muted-foreground/20 rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    placeholder="Share your experience and why you want to join SolarShine..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent text-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all"
                >
                  Submit Application
                </button>
              </form>

              <p className="text-xs text-muted-foreground mt-4 text-center">
                We review all applications and will contact you within 48 hours
              </p>

              <div className="mt-6 pt-6 border-t border-muted">
                <p className="text-sm text-muted-foreground mb-4">
                  Prefer to apply via WhatsApp?
                </p>
                <Link
                  href="https://wa.me/1234567890?text=Hi%20SolarShine!%20I%27m%20interested%20in%20joining%20your%20team%20as%20a%20solar%20panel%20cleaner"
                  className="inline-block bg-secondary text-primary px-4 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-secondary/50 transition-all"
                >
                  Apply on WhatsApp
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Career FAQs</h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: 'What training will I receive?',
                a: 'We provide comprehensive on-the-job training including safety protocols, equipment use, customer service, and solar system knowledge. Certifications are also available.',
              },
              {
                q: 'Do you provide equipment?',
                a: 'Yes, we provide all necessary professional cleaning equipment, safety gear, and uniforms.',
              },
              {
                q: 'Is this full-time or part-time?',
                a: 'Both options are available. You can work full-time or choose flexible part-time hours that fit your schedule.',
              },
              {
                q: 'What are the growth opportunities?',
                a: 'We have positions for supervisors, team leads, and managers. High performers have clear advancement paths.',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-lg"
              >
                <h3 className="font-bold text-lg mb-2">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
