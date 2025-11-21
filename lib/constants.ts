// lib/constants.ts

import { NavItem, SiteConfig, SocialLink } from './types';

// Site Information
export const SITE_CONFIG: SiteConfig = {
  name: "Luxury Bridal Makeup",
  title: "Premium Bridal Makeup Artist | Luxury Wedding Makeup Services",
  description: "Transform your special day with exquisite bridal makeup artistry. Specializing in luxury bridal looks, pre-wedding photoshoots, and engagement makeup.",
  keywords: [
    "bridal makeup artist",
    "wedding makeup",
    "luxury makeup artist",
    "bridal beauty",
    "engagement makeup",
    "pre-wedding makeup"
  ],
  author: "Your Name",
  phone: "9876543210",
  email: "contact@luxurybridalmakeup.com",
  address: "Mumbai, Maharashtra, India",
  socialLinks: [
    {
      platform: "Instagram",
      url: "https://instagram.com/yourusername",
      icon: "instagram"
    },
    {
      platform: "Facebook",
      url: "https://facebook.com/yourpage",
      icon: "facebook"
    },
    {
      platform: "Pinterest",
      url: "https://pinterest.com/yourprofile",
      icon: "pinterest"
    }
  ]
};

// Navigation Menu Items
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" }
];

// Portfolio Categories
export const PORTFOLIO_CATEGORIES = [
  { value: 'all', label: 'All Work' },
  { value: 'bridal', label: 'Bridal' },
  { value: 'engagement', label: 'Engagement' },
  { value: 'traditional', label: 'Traditional' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'party', label: 'Party' }
] as const;

// Event Types for Contact Form
export const EVENT_TYPES = [
  "Wedding",
  "Engagement",
  "Pre-Wedding Shoot",
  "Reception",
  "Sangeet/Mehendi",
  "Anniversary",
  "Birthday Party",
  "Other"
] as const;

// WhatsApp Quick Message
export const WHATSAPP_MESSAGE = "Hi! I'm interested in booking your bridal makeup services. Can we discuss further?";
