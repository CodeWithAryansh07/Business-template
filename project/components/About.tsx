'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Hammer, Heart, Leaf, Clock } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      icon: Hammer,
      title: 'Master Craftsmanship',
      description: 'Each piece is created by skilled artisans with decades of experience, ensuring exceptional quality and attention to detail.',
    },
    {
      icon: Heart,
      title: 'Passion for Excellence',
      description: 'We pour our heart into every creation, treating each piece as a work of art that will be cherished for generations.',
    },
    {
      icon: Leaf,
      title: 'Sustainable Materials',
      description: 'Only the finest sustainably sourced wood is selected, supporting responsible forestry and environmental stewardship.',
    },
    {
      icon: Clock,
      title: 'Timeless Design',
      description: 'Our designs transcend trends, creating furniture that remains beautiful and relevant throughout the years.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium"
              >
                Our Story
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: 0.3 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
              >
                Three Generations of
                <span className="block text-amber-600">Woodworking Excellence</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-600 leading-relaxed"
              >
                Founded in 1985 by master craftsman Robert Chen, Artisan began as a small workshop 
                with a simple mission: to create furniture that tells a story. Today, our family 
                business continues that tradition, combining time-honored techniques with 
                contemporary design sensibilities.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-gray-600 leading-relaxed"
              >
                Every piece that leaves our workshop is a testament to our commitment to quality, 
                sustainability, and the timeless art of woodworking. We believe furniture should 
                be more than functional – it should be an heirloom.
              </motion.p>
            </div>

            {/* Values Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.6 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                      <value.icon className="w-5 h-5 text-amber-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{value.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed ml-13">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.8 }}
                className="space-y-4"
              >
                <img
                  src="https://images.pexels.com/photos/5974254/pexels-photo-5974254.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Master craftsman at work"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
                <img
                  src="https://images.pexels.com/photos/5974256/pexels-photo-5974256.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Traditional woodworking tools"
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.9 }}
                className="mt-8"
              >
                <img
                  src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Finished handcrafted furniture"
                  className="w-full h-80 object-cover rounded-xl shadow-lg"
                />
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-200/30 rounded-full blur-xl" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-200/20 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}