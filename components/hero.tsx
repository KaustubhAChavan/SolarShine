'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useMotionValue, useTransform } from 'framer-motion';
import AnimatedCounter from './animated-counter';
import ServiceAvailabilityPill from './service-availability-pill';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const texts = [
    'Book a Professional Cleaning',
    'Join Our Cleaner Network',
    'Restore Lost Solar Efficiency',
    'Serving Mumbai, Pune & More'
  ];
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const headlineX = useTransform(mouseX, [0, 1000], [-10, 10]);
  const headlineY = useTransform(mouseY, [0, 800], [-10, 10]);
  // Typewriter effect
  useEffect(() => {
    const currentText = texts[textIndex];
    let charIndex = 0;

    if (displayText.length < currentText.length) {
      const timer = setTimeout(() => {
        setDisplayText(currentText.substring(0, displayText.length + 1));
      }, 50);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setTextIndex((textIndex + 1) % texts.length);
        setDisplayText('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [displayText, textIndex, texts]);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  // Floating particles
  const Particle = ({ delay }: { delay: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: [0.4, 0, 0], y: -200 }}
      transition={{ duration: 4 + delay, repeat: Infinity, delay }}
      className="absolute w-2 h-2 bg-accent rounded-full blur-sm"
      style={{
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
      }}
    />
  );

  return (
    <section onMouseMove={handleMouseMove} className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-20 hidden md:block">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          style={{ WebkitPlaysinline: 'true' } as any}
        >
          <source src="https://videos.pexels.com/video-files/3045163/3045163-uhd_2560_1440_25fps.mp4" type="video/mp4" />
          <source src="https://videos.pexels.com/video-files/856973/856973-hd_1920_1080_25fps.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#0A1628]/80 via-[#0A1628]/60 to-[#0A1628] -z-10" />

      {/* Floating Particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <Particle key={i} delay={i * 0.3} />
      ))}

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6 flex justify-center">
            <div className="glass-effect px-4 py-2 rounded-full inline-block">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-accent" />
                <span className="text-sm font-semibold text-accent">Maximize Your Solar Efficiency</span>
              </div>
            </div>
          </motion.div>

          {/* Heading with Parallax */}
          <motion.h1 
            variants={itemVariants}
            style={{ x: headlineX, y: headlineY }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance"
          >
            <span className="text-foreground">Keep Your Panels</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-secondary to-accent">
              Shining Bright
            </span>
          </motion.h1>

          {/* Typewriter Subheading */}
          <motion.div
            variants={itemVariants}
            className="h-8 md:h-10 mb-8"
          >
            <p className="text-lg md:text-xl text-accent font-semibold min-h-[2rem]">
              {displayText}<span className="animate-pulse">|</span>
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance"
          >
            Professional solar panel cleaning to maximize your system efficiency. We keep your panels dust-free and at peak performance.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href="https://wa.me/1234567890?text=Hi%20SolarShine!%20I%20want%20to%20learn%20more%20about%20your%20services"
                className="bg-accent text-primary px-8 py-4 rounded-lg font-bold hover:shadow-lg hover:shadow-accent/50 transition-all glow-border inline-flex items-center justify-center gap-2 group relative overflow-hidden"
              >
                <span className="relative z-10">Get Free Quote</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 group-hover:animate-pulse" />
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href="#services"
                className="border-2 border-accent text-accent px-8 py-4 rounded-lg font-bold hover:bg-accent hover:text-primary transition-all"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>

          {/* Availability Pill */}
          <motion.div variants={itemVariants} className="mt-12">
            <ServiceAvailabilityPill />
          </motion.div>

          {/* Stats with Counters */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-4 max-w-md mx-auto"
          >
            <div className="glass-effect p-4 rounded-lg text-center">
              <AnimatedCounter target={500} suffix="+" />
              <p className="text-xs text-muted-foreground mt-2">Systems Cleaned</p>
            </div>
            <div className="glass-effect p-4 rounded-lg text-center">
              <p className="text-3xl font-bold text-accent">4.9★</p>
              <p className="text-xs text-muted-foreground mt-2">Customer Rating</p>
            </div>
            <div className="glass-effect p-4 rounded-lg text-center">
              <AnimatedCounter target={15} suffix="%" />
              <p className="text-xs text-muted-foreground mt-2">Avg Efficiency Gain</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
