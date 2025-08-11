'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Palette, Recycle, Truck, Award, Users } from 'lucide-react';

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Shield,
      title: 'Lifetime Guarantee',
      description: 'Every piece comes with our comprehensive lifetime craftsmanship guarantee.',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Palette,
      title: 'Custom Design',
      description: 'Personalize dimensions, finishes, and details to match your unique vision.',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Recycle,
      title: 'Sustainable Materials',
      description: 'FSC-certified wood and eco-friendly finishes for responsible crafting.',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Truck,
      title: 'White Glove Delivery',
      description: 'Professional delivery and setup service included with every purchase.',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Award,
      title: 'Award-Winning Design',
      description: 'Recognized by design institutions for excellence and innovation.',
      color: 'bg-amber-100 text-amber-600',
    },
    {
      icon: Users,
      title: 'Expert Consultation',
      description: 'Work directly with our designers to bring your vision to life.',
      color: 'bg-red-100 text-red-600',
    },
  ];

  return (
    <section id="features" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-4"
          >
            Why Choose Artisan
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6"
          >
            The Artisan
            <span className="block text-amber-600">Difference</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-600 leading-relaxed"
          >
            Beyond exceptional craftsmanship, we provide an unmatched customer experience 
            from consultation to delivery and beyond.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-amber-200 hover:shadow-xl transition-all duration-500"
            >
              <div className="space-y-4">
                <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-orange-50/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.9 }}
          className="mt-16 pt-16 border-t border-gray-200"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-amber-600">15+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-amber-600">1000+</div>
              <div className="text-sm text-gray-600">Satisfied Customers</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-amber-600">50+</div>
              <div className="text-sm text-gray-600">Master Craftsmen</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-amber-600">100%</div>
              <div className="text-sm text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}