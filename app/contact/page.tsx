// app/contact/page.tsx

'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { SITE_CONFIG, EVENT_TYPES, WHATSAPP_MESSAGE } from '@/lib/constants';
import { getWhatsAppLink, formatPhoneNumber } from '@/lib/utils';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    eventType: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', eventDate: '', eventType: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 2000);
  };

  const whatsappLink = getWhatsAppLink(SITE_CONFIG.phone, WHATSAPP_MESSAGE);

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Hero Section - Responsive */}
      <section className="bg-gradient-to-br from-rose-gold-100 to-champagne-100 py-12 sm:py-16 md:py-20 lg:py-24 px-4">
        <div className="container-custom text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="gradient-text">Get In Touch</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            {`Ready to transform your special day? Let's discuss your dream bridal look. We're here to answer all your questions!`}
          </p>
        </div>
      </section>

      {/* Contact Form & Info - Responsive Grid */}
      <section className="py-12 sm:py-16 md:py-20 px-4">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {/* Contact Form - 2/3 width on desktop */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl sm:text-2xl">Send Us a Message</CardTitle>
                  <p className="text-sm sm:text-base text-gray-600 mt-2">
                    {`Fill out the form below and we'll get back to you within 24 hours`}
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="name" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-gold-500 focus:border-rose-gold-500 transition-colors text-sm sm:text-base"
                        placeholder="Enter your full name"
                      />
                    </div>

                    {/* Email & Phone - Side by Side on Desktop */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label htmlFor="email" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-gold-500 focus:border-rose-gold-500 transition-colors text-sm sm:text-base"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-gold-500 focus:border-rose-gold-500 transition-colors text-sm sm:text-base"
                          placeholder="9876543210"
                        />
                      </div>
                    </div>

                    {/* Event Date & Type - Side by Side on Desktop */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label htmlFor="eventDate" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                          Event Date
                        </label>
                        <input
                          type="date"
                          id="eventDate"
                          name="eventDate"
                          value={formData.eventDate}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-gold-500 focus:border-rose-gold-500 transition-colors text-sm sm:text-base"
                        />
                      </div>

                      <div>
                        <label htmlFor="eventType" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                          Event Type *
                        </label>
                        <select
                          id="eventType"
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-gold-500 focus:border-rose-gold-500 transition-colors text-sm sm:text-base bg-white"
                        >
                          <option value="">Select event type</option>
                          {EVENT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message Field */}
                    <div>
                      <label htmlFor="message" className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-gold-500 focus:border-rose-gold-500 transition-colors resize-none text-sm sm:text-base"
                        placeholder="Tell us about your requirements..."
                      />
                    </div>

                    {/* Success Message */}
                    {submitStatus === 'success' && (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-800 text-sm sm:text-base flex items-center gap-2">
                          <span>✅</span>
                          <span>{`Thank you! Your message has been sent successfully. We'll get back to you soon!`}</span>
                        </p>
                      </div>
                    )}

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      isLoading={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info Sidebar - 1/3 width on desktop */}
            <div className="space-y-6">
              {/* Quick Contact Card */}
              <Card className="bg-gradient-to-br from-rose-gold-50 to-champagne-50">
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Quick Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-rose-gold-100 rounded-full flex items-center justify-center text-lg">
                      📞
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-500 mb-1">Phone</p>
                      <a
                        href={`tel:${SITE_CONFIG.phone}`}
                        className="text-sm sm:text-base font-medium text-rose-gold-700 hover:text-rose-gold-800"
                      >
                        {formatPhoneNumber(SITE_CONFIG.phone)}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-rose-gold-100 rounded-full flex items-center justify-center text-lg">
                      📧
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-500 mb-1">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-sm sm:text-base font-medium text-rose-gold-700 hover:text-rose-gold-800 break-all"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-rose-gold-100 rounded-full flex items-center justify-center text-lg">
                      📍
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-500 mb-1">Location</p>
                      <p className="text-sm sm:text-base font-medium text-gray-700">
                        {SITE_CONFIG.address}
                      </p>
                    </div>
                  </div>

                  {/* WhatsApp Button */}
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button variant="secondary" fullWidth size="md">
                      💬 Chat on WhatsApp
                    </Button>
                  </a>
                </CardContent>
              </Card>

              {/* Business Hours Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Business Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="font-medium text-gray-900">10:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600">Saturday</span>
                    <span className="font-medium text-gray-900">11:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base">
                    <span className="text-gray-600">Sunday</span>
                    <span className="font-medium text-rose-gold-600">By Appointment</span>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg sm:text-xl">Follow Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-3">
                    {SITE_CONFIG.socialLinks.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-rose-gold-100 hover:bg-rose-gold-600 rounded-full flex items-center justify-center transition-colors text-xl hover:text-white group"
                        aria-label={social.platform}
                      >
                        {social.icon === 'instagram' && '📷'}
                        {social.icon === 'facebook' && '📘'}
                        {social.icon === 'pinterest' && '📌'}
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - Responsive */}
      <section className="py-12 sm:py-16 md:py-20 bg-white px-4">
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              <span className="gradient-text">Frequently Asked Questions</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
              Quick answers to common questions
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
            {[
              {
                q: 'How far in advance should I book?',
                a: 'We recommend booking 3-6 months in advance, especially for peak wedding season (October-March).'
              },
              {
                q: 'Do you provide a makeup trial?',
                a: 'Yes! We highly recommend a trial session 1-2 months before your event to finalize your look.'
              },
              {
                q: 'What products do you use?',
                a: 'We use premium international brands like MAC, Huda Beauty, Bobbi Brown, and more. All products are authentic and suitable for all skin types.'
              },
              {
                q: 'Do you travel for destination weddings?',
                a: 'Absolutely! We cover all major cities in India and selected international destinations. Travel charges may apply.'
              },
            ].map((faq, index) => (
              <Card key={index} hover>
                <CardContent className="p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                    {faq.q}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {faq.a}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
