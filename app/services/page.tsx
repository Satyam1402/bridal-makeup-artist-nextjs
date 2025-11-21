// app/services/page.tsx

import { Metadata } from 'next';
import Button from '@/components/ui/Button';
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Services | Luxury Bridal Makeup',
  description: 'Professional bridal makeup packages and services for your special day',
};

const services = [
  {
    id: 1,
    title: 'Bridal Makeup',
    tagline: 'Complete Wedding Day Package',
    description: 'Our signature bridal makeup service includes everything you need to look absolutely stunning on your wedding day.',
    price: '₹15,000',
    duration: '3-4 hours',
    popular: true,
    features: [
      'Pre-wedding consultation & trial',
      'HD airbrush makeup application',
      'False eyelash application',
      'Hairstyling & draping assistance',
      'Touch-ups throughout the event',
      'Premium branded products',
      'On-location service available',
      'Complimentary makeup kit',
    ],
    icon: '👰',
  },
  {
    id: 2,
    title: 'Engagement Makeup',
    tagline: 'Perfect for Your Ring Ceremony',
    description: 'Look radiant for your engagement ceremony with our specially curated makeup package.',
    price: '₹8,000',
    duration: '2-3 hours',
    popular: false,
    features: [
      'Flawless base makeup',
      'Professional eye & lip styling',
      'Subtle glam look',
      'Hairstyling included',
      'Touch-up kit provided',
      'Photography-friendly makeup',
    ],
    icon: '💍',
  },
  {
    id: 3,
    title: 'Pre-Wedding Shoot',
    tagline: 'Camera-Ready Perfection',
    description: 'Picture-perfect makeup designed specifically for photoshoots and videography.',
    price: '₹12,000',
    duration: 'Full day',
    popular: false,
    features: [
      'Camera-ready HD makeup',
      'Multiple looks available',
      'Custom color palette',
      'Full day availability',
      'Quick touch-ups between shots',
      'Travel to shoot location',
    ],
    icon: '📸',
  },
  {
    id: 4,
    title: 'Reception Makeup',
    tagline: 'Evening Glamour',
    description: 'Stunning evening makeup for your wedding reception that lasts all night.',
    price: '₹10,000',
    duration: '2-3 hours',
    popular: false,
    features: [
      'Long-lasting evening makeup',
      'Glamorous party look',
      'Waterproof products',
      'Hairstyling included',
      'On-site touch-ups',
      'Complimentary lipstick',
    ],
    icon: '✨',
  },
  {
    id: 5,
    title: 'Sangeet & Mehendi',
    tagline: 'Festive Occasion Makeup',
    description: 'Vibrant and colorful makeup perfect for your pre-wedding festivities.',
    price: '₹7,000',
    duration: '2 hours',
    popular: false,
    features: [
      'Colorful festive makeup',
      'Traditional or modern look',
      'Hairstyling & accessories',
      'Quick application',
      'Travel to venue',
    ],
    icon: '🎉',
  },
  {
    id: 6,
    title: 'Bridal Party Package',
    tagline: 'For Bridesmaids & Family',
    description: 'Special package for bridesmaids, mothers, and family members.',
    price: '₹5,000',
    duration: '1-2 hours per person',
    popular: false,
    features: [
      'Elegant party makeup',
      'Coordinated looks',
      'Group discounts available',
      'Quick turnaround time',
      'Professional application',
    ],
    icon: '👯',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Hero Section - Fully Responsive */}
      <section className="bg-gradient-to-br from-rose-gold-100 to-champagne-100 py-12 sm:py-16 md:py-20 lg:py-24 px-4">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="gradient-text">Our Services</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            {`Professional bridal makeup packages tailored to make your special day unforgettable. From traditional bridal looks to contemporary glam, we've got you covered.`}
          </p>
        </div>
      </section>

      {/* Services Grid - Mobile-First Responsive */}
      <section className="py-10 sm:py-16 md:py-20 px-4">
        <div className="container-custom">
          {/* Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {services.map((service) => (
              <Card
                key={service.id}
                hover
                className={
                  service.popular
                    ? 'border-2 border-rose-gold-400 relative'
                    : ''
                }
              >
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="px-3 sm:px-4 py-1 bg-rose-gold-600 text-white text-xs font-semibold rounded-full whitespace-nowrap">
                      ⭐ Most Popular
                    </span>
                  </div>
                )}

                <CardHeader>
                  <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">{service.icon}</div>
                  <CardTitle className="text-lg sm:text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-sm">{service.tagline}</CardDescription>
                </CardHeader>

                <CardContent>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-baseline gap-2 mb-1 flex-wrap">
                      <span className="text-2xl sm:text-3xl font-bold gradient-text">
                        {service.price}
                      </span>
                      <span className="text-gray-500 text-xs sm:text-sm">onwards</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500">
                      ⏰ Duration: {service.duration}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {service.features.map((feature, index) => (
                      <p key={index} className="text-xs sm:text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-rose-gold-600 mt-0.5 flex-shrink-0">✓</span>
                        <span className="leading-relaxed">{feature}</span>
                      </p>
                    ))}
                  </div>
                </CardContent>

                <CardFooter>
                  <Button
                    variant={service.popular ? 'primary' : 'outline'}
                    fullWidth
                    size="md"
                  >
                    Book Now
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Add-Ons Section - Fully Responsive */}
      <section className="py-10 sm:py-16 md:py-20 bg-white px-4">
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 px-4">
              <span className="gradient-text">Add-On Services</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
              Enhance your package with these additional services
            </p>
          </div>

          {/* Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            <Card hover>
              <CardContent className="text-center py-6 sm:py-8">
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">💅</div>
                <h3 className="font-semibold text-base sm:text-lg mb-2">Nail Art</h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-3 px-2">
                  Professional manicure & pedicure with designs
                </p>
                <p className="text-lg sm:text-xl font-bold text-rose-gold-600">₹2,000</p>
              </CardContent>
            </Card>

            <Card hover>
              <CardContent className="text-center py-6 sm:py-8">
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">👁️</div>
                <h3 className="font-semibold text-base sm:text-lg mb-2">Eyelash Extensions</h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-3 px-2">
                  Full set of premium quality lash extensions
                </p>
                <p className="text-lg sm:text-xl font-bold text-rose-gold-600">₹3,500</p>
              </CardContent>
            </Card>

            <Card hover className="sm:col-span-2 md:col-span-1">
              <CardContent className="text-center py-6 sm:py-8">
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">🌸</div>
                <h3 className="font-semibold text-base sm:text-lg mb-2">Floral Jewelry</h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-3 px-2">
                  Custom floral jewelry & hair accessories
                </p>
                <p className="text-lg sm:text-xl font-bold text-rose-gold-600">₹1,500</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section - Fully Responsive */}
      <section className="py-10 sm:py-16 md:py-20 bg-gradient-to-br from-rose-gold-50 to-champagne-50 px-4">
        <div className="container-custom">
          <Card className="max-w-3xl mx-auto text-center" padding="lg">
            <CardContent>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 px-2">
                {`Ready to Book Your Makeup Session?`}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mb-6 px-2">
                {`Get in touch with us today to schedule a consultation and discuss your dream bridal look. We're here to make your special day unforgettable!`}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2">
                <Button variant="primary" size="lg" fullWidth className="sm:w-auto">
                  📞 Call Now
                </Button>
                <Button variant="secondary" size="lg" fullWidth className="sm:w-auto">
                  📧 Send Message
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
    