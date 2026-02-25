'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import BookingStatusBadge from './booking-status-badge';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/#services', label: 'Services', isAnchor: true },
    { href: '/#howitworks', label: 'How It Works', isAnchor: true },
    { href: '/#pricing', label: 'Pricing', isAnchor: true },
    { href: '/#testimonials', label: 'Testimonials', isAnchor: true },
    { href: '/#faq', label: 'FAQ', isAnchor: true },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center group-hover:animate-glow transition-all">
              <span className="text-primary font-bold text-lg">☀️</span>
            </div>
            <span className="font-bold text-lg text-foreground hidden sm:inline">SolarShine</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-accent transition-colors nav-link-underline"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center">
              <Link
                href="/get-quote"
                className="bg-accent text-primary px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all glow-border"
              >
                Book a Cleaning
              </Link>
              <BookingStatusBadge />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 space-y-2"
          >
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-foreground hover:text-accent hover:bg-muted rounded transition-colors"
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-foreground hover:text-accent hover:bg-muted rounded transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/services"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-foreground hover:text-accent hover:bg-muted rounded transition-colors"
            >
              Services Page
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-foreground hover:text-accent hover:bg-muted rounded transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/join"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-foreground hover:text-accent hover:bg-muted rounded transition-colors"
            >
              Join Us
            </Link>
            <Link
              href="/get-quote"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 bg-accent text-primary rounded font-semibold text-center hover:shadow-lg hover:shadow-accent/50 transition-all"
            >
              Get Quote
            </Link>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
