// app/page.tsx

import Hero from '@/components/sections/Hero';
import Button from '@/components/ui/Button';
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/Card';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* ⭐ Featured Work Gallery Section - 3x2 Grid ⭐ */}
      <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-ivory-50 to-rose-gold-50">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className="gradient-text">Our Beautiful Brides</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              {`See how we've transformed our clients into stunning brides. Real brides, real transformations.`}
            </p>
          </div>

          {/* Simple 3x2 Grid - All Different Bridal Women */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {/* Image 1 - Traditional Indian Bride */}
            <div className="luxury-shadow rounded-2xl overflow-hidden aspect-square relative group cursor-pointer bg-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=600&fit=crop&q=80"
                alt="Traditional Indian bridal makeup with red lehenga"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <span className="text-white font-semibold text-lg">
                  Traditional Bridal
                </span>
              </div>
            </div>

            {/* Image 2 - Elegant White Wedding */}
            <div className="luxury-shadow rounded-2xl overflow-hidden aspect-square relative group cursor-pointer bg-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=600&fit=crop&q=80"
                alt="Elegant white wedding dress bridal makeup"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <span className="text-white font-semibold text-lg">
                  Classic Elegance
                </span>
              </div>
            </div>

            {/* Image 3 - Modern Glam Bride */}
            <div className="luxury-shadow rounded-2xl overflow-hidden aspect-square relative group cursor-pointer bg-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=600&h=600&fit=crop&q=80"
                alt="Modern glamorous bridal makeup look"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <span className="text-white font-semibold text-lg">
                  Modern Glam
                </span>
              </div>
            </div>

            {/* Image 4 - Soft Romantic Bride */}
            <div className="luxury-shadow rounded-2xl overflow-hidden aspect-square relative group cursor-pointer bg-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&h=600&fit=crop&q=80"
                alt="Soft romantic bridal makeup with flowers"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <span className="text-white font-semibold text-lg">
                  Romantic Look
                </span>
              </div>
            </div>

            {/* Image 5 - Bohemian Bride */}
            {/* Image 5 - South Indian Bride */}
            <div className="luxury-shadow rounded-2xl overflow-hidden aspect-square relative group cursor-pointer bg-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1595347097560-69238724e7bd?w=600&h=600&fit=crop&q=80"
                alt="Beautiful South Indian bridal makeup"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <span className="text-white font-semibold text-lg">
                  South Indian Bridal
                </span>
              </div>
            </div>


            {/* Image 6 - Vintage Inspired Bride */}
            <div className="luxury-shadow rounded-2xl overflow-hidden aspect-square relative group cursor-pointer bg-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=600&h=600&fit=crop&q=80"
                alt="Vintage inspired bridal makeup"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <span className="text-white font-semibold text-lg">
                  Vintage Charm
                </span>
              </div>
            </div>
          </div>

          {/* View Portfolio Button */}
          <div className="text-center mt-10 sm:mt-12">
            <Button variant="primary" size="lg">
              View Full Portfolio
            </Button>
          </div>
        </div>
      </section>


      {/* Services Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-white">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className="gradient-text">Our Services</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Professional bridal makeup packages tailored to make your special
              day unforgettable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Service Card 1 */}
            <Card hover>
              <CardHeader>
                <CardTitle>Bridal Makeup</CardTitle>
                <CardDescription>
                  Complete bridal makeup package
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>✨ Pre-wedding consultation</p>
                  <p>💄 HD makeup application</p>
                  <p>👗 Draping assistance</p>
                  <p>📸 Touch-ups included</p>
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-bold text-rose-gold-600">
                    ₹15,000
                  </span>
                  <span className="text-gray-500 text-sm ml-2">onwards</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="primary" fullWidth>
                  Book Now
                </Button>
              </CardFooter>
            </Card>

            {/* Service Card 2 */}
            <Card hover>
              <CardHeader>
                <CardTitle>Engagement Makeup</CardTitle>
                <CardDescription>
                  Perfect look for your engagement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>✨ Flawless base makeup</p>
                  <p>💄 Eye & lip styling</p>
                  <p>💎 Subtle glam look</p>
                  <p>⏰ 2-3 hours service</p>
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-bold text-rose-gold-600">
                    ₹8,000
                  </span>
                  <span className="text-gray-500 text-sm ml-2">onwards</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="primary" fullWidth>
                  Book Now
                </Button>
              </CardFooter>
            </Card>

            {/* Service Card 3 */}
            <Card hover>
              <CardHeader>
                <CardTitle>Pre-Wedding Shoot</CardTitle>
                <CardDescription>
                  Picture-perfect makeup for photos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>✨ Camera-ready makeup</p>
                  <p>📸 Multiple looks</p>
                  <p>🎨 Custom color palette</p>
                  <p>⏰ Full day availability</p>
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-bold text-rose-gold-600">
                    ₹12,000
                  </span>
                  <span className="text-gray-500 text-sm ml-2">onwards</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="primary" fullWidth>
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          </div>

          {/* View All Services Button */}
          <div className="text-center mt-10 sm:mt-12">
            <Button variant="outline" size="lg">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-ivory-50">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className="gradient-text">What Our Brides Say</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            <Card shadow="lg" padding="lg">
              <CardContent>
                <p className="text-gray-700 italic mb-4 text-sm sm:text-base">
                  {`"Absolutely stunning work! Made me feel like a princess on my wedding day. Highly recommend for any bride looking for perfection."`}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-rose-gold-200 rounded-full flex items-center justify-center text-rose-gold-700 font-semibold flex-shrink-0">
                    PR
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm sm:text-base">Priya Sharma</p>
                    <p className="text-xs sm:text-sm text-gray-500">Bride, Mumbai</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              shadow="lg"
              padding="lg"
              className="bg-gradient-to-br from-rose-gold-50 to-champagne-50"
            >
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Ready to Book?</CardTitle>
                <CardDescription>
                  Get in touch for a consultation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm sm:text-base">
                  <p className="flex items-center gap-2">
                    <span>📞</span>
                    <span>+91 98765 43210</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span>📧</span>
                    <span className="break-all">info@luxurybridal.com</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span>📍</span>
                    <span>Mumbai, Maharashtra</span>
                  </p>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="primary" fullWidth>
                  Contact Us
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
