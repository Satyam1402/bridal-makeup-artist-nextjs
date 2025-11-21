// components/layout/Footer.tsx

import Link from 'next/link';
import { SITE_CONFIG, NAV_ITEMS } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 sm:pt-16 md:pt-20 pb-6 sm:pb-8">
      <div className="container-custom px-4">
        {/* Main Footer Content - Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-8 sm:mb-12">
          {/* Brand Section - Full Width on Mobile, 2 cols on Desktop */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="text-2xl">💄</div>
              <span className="text-lg sm:text-xl font-semibold text-white">
                Luxury Bridal Makeup
              </span>
            </div>
            <p className="text-sm sm:text-base text-gray-400 mb-6 max-w-md leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-3 sm:gap-4">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-800 hover:bg-rose-gold-600 rounded-full flex items-center justify-center transition-colors text-lg sm:text-xl"
                  aria-label={social.platform}
                >
                  {social.icon === 'instagram' && '📷'}
                  {social.icon === 'facebook' && '📘'}
                  {social.icon === 'pinterest' && '📌'}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links - Responsive */}
          <div className="sm:col-span-1">
            <h3 className="text-white font-semibold mb-4 text-base sm:text-lg">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm sm:text-base text-gray-400 hover:text-rose-gold-400 transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info - Responsive */}
          <div className="sm:col-span-1">
            <h3 className="text-white font-semibold mb-4 text-base sm:text-lg">Contact</h3>
            <ul className="space-y-3 sm:space-y-4 text-gray-400">
              <li className="flex items-start gap-2 sm:gap-3">
                <span className="text-lg sm:text-xl flex-shrink-0">📞</span>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="text-sm sm:text-base hover:text-rose-gold-400 transition-colors"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <span className="text-lg sm:text-xl flex-shrink-0">📧</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm sm:text-base hover:text-rose-gold-400 transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <span className="text-lg sm:text-xl flex-shrink-0">📍</span>
                <span className="text-sm sm:text-base">{SITE_CONFIG.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar - Responsive */}
        <div className="pt-6 sm:pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-xs sm:text-sm">
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          {/* Optional: Add Privacy Policy & Terms Links */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-3 sm:mt-4">
            <Link
              href="/privacy"
              className="text-gray-500 hover:text-rose-gold-400 text-xs sm:text-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-gray-500 hover:text-rose-gold-400 text-xs sm:text-sm transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
