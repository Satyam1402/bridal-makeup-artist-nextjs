// app/testimonials/page.tsx

'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import Card, { CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const testimonials = [
  {
    id: 1,
    name: 'Ananya Patel',
    role: 'Bride',
    location: 'Mumbai',
    rating: 5,
    date: 'October 2024',
    content: `Absolutely stunning work! Priya made me feel like a princess on my wedding day. The makeup was flawless and lasted throughout the entire event. She understood my vision perfectly and brought it to life. Highly recommend for any bride looking for perfection!`,
    image: '👰',
    featured: true,
  },
  {
    id: 2,
    name: 'Shreya Sharma',
    role: 'Bride',
    location: 'Delhi',
    rating: 5,
    date: 'September 2024',
    content: `I cannot thank Priya enough for making my wedding day so special. She is not just talented but also very professional and warm. The trial session helped us finalize the perfect look. Everyone at my wedding complimented my makeup!`,
    image: '💄',
    featured: true,
  },
  {
    id: 3,
    name: 'Priya Desai',
    role: 'Bride',
    location: 'Pune',
    rating: 5,
    date: 'August 2024',
    content: `Best decision I made for my wedding! The makeup was camera-ready and looked even better in photos. Priya was so patient and accommodating with all my requests. My bridesmaids also looked gorgeous!`,
    image: '✨',
    featured: false,
  },
  {
    id: 4,
    name: 'Kavya Reddy',
    role: 'Bride',
    location: 'Bangalore',
    rating: 5,
    date: 'July 2024',
    content: `Priya is a true artist! She enhanced my natural features beautifully. The makeup stayed perfect through tears, hugs, and dancing. I felt confident and beautiful all day long. Worth every penny!`,
    image: '💐',
    featured: false,
  },
  {
    id: 5,
    name: 'Neha Kapoor',
    role: 'Engagement',
    location: 'Jaipur',
    rating: 5,
    date: 'June 2024',
    content: `Had my engagement makeup done by Priya and I was blown away! She created a perfect balance between glam and elegance. Very professional and punctual. Already booked her for my wedding!`,
    image: '💍',
    featured: false,
  },
  {
    id: 6,
    name: 'Divya Malhotra',
    role: 'Pre-Wedding Shoot',
    location: 'Goa',
    rating: 5,
    date: 'May 2024',
    content: `Fantastic experience! Priya did multiple looks for our pre-wedding shoot and each one was stunning. She worked seamlessly with our photographer and the makeup looked incredible in all lighting conditions.`,
    image: '📸',
    featured: false,
  },
  {
    id: 7,
    name: 'Riya Gupta',
    role: 'Bride',
    location: 'Chennai',
    rating: 5,
    date: 'April 2024',
    content: `I'm so glad I chose Priya for my wedding! She made me feel comfortable and beautiful. The makeup was lightweight yet glamorous. She truly understands what brides want and delivers beyond expectations.`,
    image: '👑',
    featured: true,
  },
  {
    id: 8,
    name: 'Aisha Khan',
    role: 'Reception',
    location: 'Hyderabad',
    rating: 5,
    date: 'March 2024',
    content: `Priya did my reception makeup and it was absolutely perfect! She created a bold, glamorous look that was perfect for the evening. Very talented and professional. Highly recommended!`,
    image: '🌟',
    featured: false,
  },
];

const stats = [
  { number: '500+', label: 'Happy Brides', icon: '💐' },
  { number: '10+', label: 'Years Experience', icon: '⭐' },
  { number: '4.9/5', label: 'Average Rating', icon: '⭐' },
  { number: '98%', label: 'Client Satisfaction', icon: '❤️' },
];

export default function TestimonialsPage() {
  const [showAll, setShowAll] = useState(false);
  const displayedTestimonials = showAll ? testimonials : testimonials.slice(0, 6);

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Hero Section - Responsive */}
      <section className="bg-gradient-to-br from-rose-gold-100 to-champagne-100 py-12 sm:py-16 md:py-20 lg:py-24 px-4">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="gradient-text">Client Testimonials</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            {`Don't just take our word for it - hear what our beautiful brides have to say about their experience`}
          </p>
        </div>
      </section>

      {/* Stats Section - Responsive Grid */}
      <section className="py-12 sm:py-16 md:py-20 bg-white px-4">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} hover className="text-center">
                <CardContent className="py-6 sm:py-8">
                  <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">{stat.icon}</div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-1 sm:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid - Responsive */}
      <section className="py-12 sm:py-16 md:py-20 px-4">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayedTestimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                hover
                className={testimonial.featured ? 'border-2 border-rose-gold-400' : ''}
              >
                {testimonial.featured && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="px-3 sm:px-4 py-1 bg-rose-gold-600 text-white text-xs font-semibold rounded-full">
                      ⭐ Featured Review
                    </span>
                  </div>
                )}

                <CardContent className="p-6 sm:p-8">
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-500 text-lg sm:text-xl">
                        ⭐
                      </span>
                    ))}
                  </div>

                  {/* Review Content */}
                  <p className="text-sm sm:text-base text-gray-700 mb-6 leading-relaxed italic">
                    {`"${testimonial.content}"`}
                  </p>

                  {/* Client Info */}
                  <div className="flex items-center gap-3 sm:gap-4 pt-4 border-t border-gray-200">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-rose-gold-200 to-champagne-200 rounded-full flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0">
                      {testimonial.image}
                    </div>
                    <div>
                      <p className="font-semibold text-sm sm:text-base text-gray-900">
                        {testimonial.name}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500">
                        {testimonial.role} • {testimonial.location}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{testimonial.date}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More Button */}
          {!showAll && testimonials.length > 6 && (
            <div className="text-center mt-8 sm:mt-12">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowAll(true)}
              >
                View All {testimonials.length} Reviews
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Video Testimonials Section - Responsive */}
      <section className="py-12 sm:py-16 md:py-20 bg-white px-4">
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              <span className="gradient-text">Video Testimonials</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
              Hear directly from our brides about their experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3].map((item) => (
              <Card key={item} hover padding="none" className="overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-rose-gold-200 to-champagne-300 flex items-center justify-center relative group cursor-pointer">
                  <div className="text-center">
                    <div className="text-5xl sm:text-6xl mb-2">▶️</div>
                    <p className="text-sm sm:text-base text-gray-700 font-medium">
                      Video Testimonial {item}
                    </p>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                </div>
                <CardContent className="p-4 sm:p-6">
                  <p className="text-xs sm:text-sm text-gray-600">
                    Watch how our brides share their beautiful transformation stories
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section - Responsive */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-ivory-50 to-rose-gold-50 px-4">
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              <span className="gradient-text">Featured In</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Recognized by leading wedding platforms
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {['WedMeGood', 'WeddingWire', 'The Knot', 'Shaadiwish'].map((platform, index) => (
              <Card key={index} hover className="text-center">
                <CardContent className="py-6 sm:py-8">
                  <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">🏆</div>
                  <p className="text-sm sm:text-base font-semibold text-gray-900">
                    {platform}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Top Rated
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Responsive */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-rose-gold-50 to-champagne-50 px-4">
        <div className="container-custom">
          <Card className="max-w-3xl mx-auto text-center" padding="lg">
            <CardContent>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
                {`Ready to Be Our Next Happy Bride?`}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 px-2">
                {`Join hundreds of satisfied brides who trusted us with their special day. Book your consultation today and let's create your dream look!`}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto">
                <Button variant="primary" size="lg" fullWidth className="sm:w-auto">
                  📅 Book Consultation
                </Button>
                <Button variant="secondary" size="lg" fullWidth className="sm:w-auto">
                  💬 Read More Reviews
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
