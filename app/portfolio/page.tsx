// app/portfolio/page.tsx

'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '@/components/ui/Card';
import { PORTFOLIO_CATEGORIES } from '@/lib/constants';

// Portfolio data (replace with real images later)
const portfolioItems = [
  { id: 1, category: 'bridal', title: 'Classic Bridal Look', emoji: '👰', color: 'from-rose-gold-200 to-rose-gold-300' },
  { id: 2, category: 'bridal', title: 'Modern Bridal Glam', emoji: '💄', color: 'from-champagne-200 to-champagne-300' },
  { id: 3, category: 'engagement', title: 'Engagement Elegance', emoji: '💍', color: 'from-rose-gold-300 to-ivory-300' },
  { id: 4, category: 'traditional', title: 'Traditional Indian', emoji: '🌺', color: 'from-rose-gold-200 to-champagne-200' },
  { id: 5, category: 'bridal', title: 'Vintage Bridal', emoji: '👑', color: 'from-ivory-300 to-rose-gold-200' },
  { id: 6, category: 'editorial', title: 'High Fashion Editorial', emoji: '✨', color: 'from-champagne-300 to-rose-gold-300' },
  { id: 7, category: 'party', title: 'Party Glam', emoji: '💃', color: 'from-rose-gold-300 to-champagne-300' },
  { id: 8, category: 'engagement', title: 'Ring Ceremony Look', emoji: '💐', color: 'from-ivory-200 to-champagne-300' },
  { id: 9, category: 'bridal', title: 'Destination Wedding', emoji: '🏝️', color: 'from-champagne-200 to-ivory-300' },
  { id: 10, category: 'traditional', title: 'South Indian Bridal', emoji: '🌸', color: 'from-rose-gold-200 to-rose-gold-400' },
  { id: 11, category: 'editorial', title: 'Magazine Shoot', emoji: '📸', color: 'from-ivory-300 to-champagne-400' },
  { id: 12, category: 'party', title: 'Cocktail Party', emoji: '🍸', color: 'from-rose-gold-300 to-ivory-300' },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter items based on selected category
  const filteredItems = selectedCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-gold-100 to-champagne-100 py-12 sm:py-16 md:py-20 lg:py-24 px-4">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="gradient-text">Our Portfolio</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            {`Browse through our stunning collection of bridal and party makeup transformations. Each look is crafted with precision and love.`}
          </p>
        </div>
      </section>

      {/* Filter Buttons - Fully Responsive */}
      <section className="py-8 sm:py-12 bg-white sticky top-16 sm:top-20 z-40 border-b border-ivory-200 shadow-sm">
        <div className="container-custom px-4">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`
                  px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-medium text-sm sm:text-base
                  transition-all duration-300 transform hover:scale-105
                  ${selectedCategory === cat.value
                    ? 'bg-rose-gold-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-rose-gold-400'
                  }
                `}
              >
                {cat.label}
              </button>
            ))}
          </div>
          
          {/* Results Count */}
          <div className="text-center mt-4 sm:mt-6">
            <p className="text-sm sm:text-base text-gray-500">
              Showing <span className="font-semibold text-rose-gold-600">{filteredItems.length}</span> {filteredItems.length === 1 ? 'result' : 'results'}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid - Responsive with Animation */}
      <section className="py-10 sm:py-16 md:py-20 px-4">
        <div className="container-custom">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
            >
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card
                    hover
                    padding="none"
                    className="overflow-hidden cursor-pointer group"
                  >
                    {/* Image Placeholder */}
                    <div className={`
                      relative aspect-square bg-gradient-to-br ${item.color}
                      flex items-center justify-center
                      group-hover:scale-110 transition-transform duration-500
                    `}>
                      <div className="text-6xl sm:text-7xl md:text-8xl">
                        {item.emoji}
                      </div>
                      
                      {/* Overlay on Hover */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                        <span className="text-white font-semibold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          View Details
                        </span>
                      </div>
                    </div>
                    
                    {/* Title */}
                    <div className="p-4 sm:p-5">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 capitalize">
                        {item.category}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="text-center py-16 sm:py-20">
              <div className="text-6xl sm:text-7xl mb-4">🔍</div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">
                No results found
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Try selecting a different category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-rose-gold-50 to-champagne-50 px-4">
        <div className="container-custom text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
            {`Ready to Create Your Own Look?`}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto">
            {`Book a consultation today and let's bring your dream bridal look to life!`}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto">
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-rose-gold-600 text-white rounded-lg font-medium text-sm sm:text-base hover:bg-rose-gold-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-300">
              📅 Book Consultation
            </button>
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-rose-gold-600 border-2 border-rose-gold-600 rounded-lg font-medium text-sm sm:text-base hover:bg-rose-gold-50 transition-colors shadow-md">
              📞 Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
