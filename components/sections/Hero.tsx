// components/sections/Hero.tsx

'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-ivory-50 via-rose-gold-50/30 to-champagne-50/40 overflow-hidden px-4">
      {/* Decorative Elements - Responsive */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 sm:top-20 right-5 sm:right-10 w-48 sm:w-72 h-48 sm:h-72 bg-rose-gold-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 sm:bottom-20 left-5 sm:left-10 w-56 sm:w-96 h-56 sm:h-96 bg-champagne-200/20 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Content - Fully Responsive */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge - Responsive */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block mb-4 sm:mb-6"
            >
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-rose-gold-100 text-rose-gold-700 rounded-full text-xs sm:text-sm font-medium">
                {`✨ Mumbai's Premier Bridal Makeup Artist`}
              </span>
            </motion.div>

            {/* Main Heading - Responsive Text Sizes */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              <span className="text-gray-900">Transform Your</span>
              <br />
              <span className="gradient-text">Special Day</span>
              <br />
              <span className="text-gray-900">Into Magic</span>
            </h1>

            {/* Description - Responsive */}
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Expert bridal makeup artistry that brings out your natural beauty
              and creates unforgettable moments for your wedding day.
            </p>

            {/* CTA Buttons - Fully Responsive */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-8 sm:mb-12">
              <Button variant="primary" size="lg" fullWidth className="sm:w-auto">
                📅 Book Consultation
              </Button>
              <Button variant="outline" size="lg" fullWidth className="sm:w-auto">
                💄 View Portfolio
              </Button>
            </div>

            {/* Trust Indicators - Responsive Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-lg mx-auto lg:mx-0"
            >
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">500+</div>
                <div className="text-xs sm:text-sm text-gray-600">Happy Brides</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">10+</div>
                <div className="text-xs sm:text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">⭐ 4.9</div>
                <div className="text-xs sm:text-sm text-gray-600">Client Rating</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image Grid - Hidden on Mobile, Visible on Desktop */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Image Placeholder 1 */}
              <div className="space-y-4">
                <div className="luxury-shadow rounded-2xl overflow-hidden h-64 bg-gradient-to-br from-rose-gold-200 to-rose-gold-300 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-6xl mb-2">👰</div>
                    <p className="text-sm text-gray-700 font-medium">Bridal Look</p>
                  </div>
                </div>
                <div className="luxury-shadow rounded-2xl overflow-hidden h-48 bg-gradient-to-br from-champagne-200 to-champagne-300 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-5xl mb-2">💄</div>
                    <p className="text-sm text-gray-700 font-medium">Makeup Art</p>
                  </div>
                </div>
              </div>

              {/* Image Placeholder 2 */}
              <div className="space-y-4 pt-8">
                <div className="luxury-shadow rounded-2xl overflow-hidden h-48 bg-gradient-to-br from-ivory-300 to-ivory-400 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-5xl mb-2">✨</div>
                    <p className="text-sm text-gray-700 font-medium">Glam Look</p>
                  </div>
                </div>
                <div className="luxury-shadow rounded-2xl overflow-hidden h-64 bg-gradient-to-br from-rose-gold-300 to-champagne-300 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-6xl mb-2">💐</div>
                    <p className="text-sm text-gray-700 font-medium">Wedding Day</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator - Responsive Positioning */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:flex"
      >
        <div className="flex flex-col items-center gap-2 text-gray-400">
          <span className="text-xs">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
