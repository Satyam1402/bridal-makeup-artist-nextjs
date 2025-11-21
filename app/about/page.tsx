// app/about/page.tsx

import { Metadata } from 'next';
import Card, { CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'About Us | Luxury Bridal Makeup',
  description: 'Meet our experienced makeup artist with 10+ years of expertise in bridal and special occasion makeup',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-gold-100 to-champagne-100 py-12 sm:py-16 md:py-20 lg:py-24 px-4">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="gradient-text">About Us</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            {`Where artistry meets passion - Creating unforgettable bridal looks since 2015`}
          </p>
        </div>
      </section>

      {/* Story Section - Responsive */}
      <section className="py-12 sm:py-16 md:py-20 px-4">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
            {/* Image Placeholder */}
            <div className="order-2 lg:order-1">
              <div className="luxury-shadow rounded-2xl overflow-hidden aspect-square sm:aspect-[4/3] bg-gradient-to-br from-rose-gold-200 to-champagne-300 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="text-7xl sm:text-8xl md:text-9xl mb-4">💄</div>
                  <p className="text-lg sm:text-xl text-gray-700 font-semibold">
                    Your Makeup Artist
                  </p>
                  <p className="text-sm sm:text-base text-gray-600 mt-2">
                    Professional Photo Here
                  </p>
                </div>
              </div>
            </div>

            {/* Story Content */}
            <div className="order-1 lg:order-2">
              <span className="inline-block px-4 py-1.5 bg-rose-gold-100 text-rose-gold-700 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6">
                ✨ My Story
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                {`Hi, I'm Priya Sharma`}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  {`With over 10 years of experience in the beauty industry, I've had the privilege of working with more than 500 brides, making their special days even more memorable. My journey began with a passion for artistry and a dream to make every woman feel beautiful and confident.`}
                </p>
                <p>
                  {`After completing my professional makeup certification from the prestigious London School of Beauty & Makeup, I specialized in bridal and occasion makeup. My work has been featured in leading wedding magazines and I've collaborated with top photographers and fashion designers across India.`}
                </p>
                <p>
                  {`What sets me apart is my belief that makeup should enhance your natural beauty, not mask it. I take time to understand each client's personality, style, and vision to create a look that's uniquely yours. Every bride deserves to feel like the most beautiful version of herself, and that's what I strive to achieve.`}
                </p>
              </div>
              <div className="mt-6 sm:mt-8">
                <Button variant="primary" size="lg">
                  📅 Book a Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials - Fully Responsive Grid */}
      <section className="py-12 sm:py-16 md:py-20 bg-white px-4">
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              <span className="gradient-text">Credentials & Achievements</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
              Professional training and recognition in the beauty industry
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <Card hover className="text-center">
              <CardContent className="py-6 sm:py-8">
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🎓</div>
                <h3 className="font-semibold text-base sm:text-lg mb-2">
                  Certified Professional
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  London School of Beauty & Makeup
                </p>
              </CardContent>
            </Card>

            <Card hover className="text-center">
              <CardContent className="py-6 sm:py-8">
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🏆</div>
                <h3 className="font-semibold text-base sm:text-lg mb-2">
                  Award Winner
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Best Bridal MUA 2023 - Mumbai
                </p>
              </CardContent>
            </Card>

            <Card hover className="text-center">
              <CardContent className="py-6 sm:py-8">
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">📰</div>
                <h3 className="font-semibold text-base sm:text-lg mb-2">
                  Featured In
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Vogue, Elle, WeddingSutra
                </p>
              </CardContent>
            </Card>

            <Card hover className="text-center">
              <CardContent className="py-6 sm:py-8">
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">✨</div>
                <h3 className="font-semibold text-base sm:text-lg mb-2">
                  500+ Brides
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Successfully served since 2015
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Section - Responsive */}
      <section className="py-12 sm:py-16 md:py-20 px-4">
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              <span className="gradient-text">My Process</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
              {`A personalized approach to ensure you look and feel your absolute best`}
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
            {/* Step 1 */}
            <Card hover className="border-l-4 border-rose-gold-500">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-rose-gold-100 rounded-full flex items-center justify-center">
                      <span className="text-xl sm:text-2xl font-bold text-rose-gold-600">1</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                      Initial Consultation
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {`We'll discuss your vision, preferences, wedding theme, and any inspiration photos. I'll understand your skin type, concerns, and desired look.`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card hover className="border-l-4 border-champagne-500">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-champagne-100 rounded-full flex items-center justify-center">
                      <span className="text-xl sm:text-2xl font-bold text-champagne-600">2</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                      Makeup Trial
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {`A pre-wedding trial session where we'll experiment with different looks and finalize the perfect style that makes you feel confident and beautiful.`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card hover className="border-l-4 border-rose-gold-500">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-rose-gold-100 rounded-full flex items-center justify-center">
                      <span className="text-xl sm:text-2xl font-bold text-rose-gold-600">3</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                      The Big Day
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {`On your wedding day, I'll arrive on time with all premium products and equipment. I'll work efficiently to create your dream look while keeping the atmosphere calm and enjoyable.`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 4 */}
            <Card hover className="border-l-4 border-champagne-500">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-champagne-100 rounded-full flex items-center justify-center">
                      <span className="text-xl sm:text-2xl font-bold text-champagne-600">4</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                      Touch-Ups & Support
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                      {`I'll stay for touch-ups throughout the event and provide you with a kit for quick fixes. Your satisfaction is my priority from start to finish.`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section - Responsive */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-rose-gold-50 to-champagne-50 px-4">
        <div className="container-custom">
          <Card className="max-w-3xl mx-auto text-center" padding="lg">
            <CardContent>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
                {`Let's Create Magic Together`}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 px-2">
                {`Ready to transform your special day into an unforgettable experience? Book your consultation today and let's discuss your dream bridal look.`}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto">
                <Button variant="primary" size="lg" fullWidth className="sm:w-auto">
                  📅 Book Consultation
                </Button>
                <Button variant="secondary" size="lg" fullWidth className="sm:w-auto">
                  📞 Call Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
