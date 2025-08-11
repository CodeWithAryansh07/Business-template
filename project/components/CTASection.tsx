'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Calendar, Phone, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-20 lg:py-32 bg-gradient-to-br from-amber-900 via-amber-800 to-orange-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900/90 to-orange-900/90" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-600/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
              >
                Ready to Create Your
                <span className="block text-amber-300">Dream Furniture?</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-amber-100 leading-relaxed"
              >
                Let's bring your vision to life. Schedule a free consultation with our master 
                craftsmen and discover how we can create something truly extraordinary for your home.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.4 }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-3 text-amber-100">
                  <div className="w-2 h-2 bg-amber-300 rounded-full" />
                  <span>Free design consultation and quote</span>
                </div>
                <div className="flex items-center space-x-3 text-amber-100">
                  <div className="w-2 h-2 bg-amber-300 rounded-full" />
                  <span>Expert guidance on materials and finishes</span>
                </div>
                <div className="flex items-center space-x-3 text-amber-100">
                  <div className="w-2 h-2 bg-amber-300 rounded-full" />
                  <span>3D rendering of your custom piece</span>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                size="lg" 
                className="bg-amber-300 hover:bg-amber-400 text-amber-900 px-8 py-4 text-lg font-semibold"
              >
                <Calendar className="mr-2 w-5 h-5" />
                Schedule Consultation
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-amber-300 text-amber-300 hover:bg-amber-300 hover:text-amber-900 px-8 py-4 text-lg"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Now
              </Button>
            </motion.div>
          </motion.div>

          {/* Contact Options */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.6 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
            >
              <h3 className="text-xl font-semibold text-white mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-amber-100">
                  <Phone className="w-5 h-5 text-amber-300" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-amber-100">
                  <MessageSquare className="w-5 h-5 text-amber-300" />
                  <span>hello@artisan.com</span>
                </div>
                <div className="pt-2 border-t border-white/20">
                  <p className="text-sm text-amber-100">
                    Mon - Fri: 9AM - 6PM<br />
                    Saturday: 10AM - 4PM<br />
                    Sunday: By Appointment
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.7 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
            >
              <h3 className="text-xl font-semibold text-white mb-4">Visit Our Showroom</h3>
              <p className="text-amber-100 mb-3">
                123 Craftsman Way<br />
                Design District<br />
                San Francisco, CA 94102
              </p>
              <Button 
                variant="ghost" 
                className="text-amber-300 hover:text-amber-900 hover:bg-amber-300 p-0"
              >
                Get Directions
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}