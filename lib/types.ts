// lib/types.ts

// Navigation
export interface NavItem {
  label: string;
  href: string;
}

// Services
export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  features: string[];
  icon?: string;
  popular?: boolean;
}

// Portfolio/Gallery
export interface PortfolioImage {
  id: string;
  src: string;
  alt: string;
  category: PortfolioCategory;
  title?: string;
}

export type PortfolioCategory = 
  | 'bridal' 
  | 'engagement' 
  | 'traditional' 
  | 'editorial' 
  | 'party'
  | 'all';

// Testimonials
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
  date?: string;
  videoUrl?: string;
}

// Before & After
export interface BeforeAfter {
  id: string;
  before: string;
  after: string;
  title: string;
  description?: string;
}

// FAQ
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

// Contact Form
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  eventDate?: string;
  eventType: string;
  message: string;
}

// Social Media Links
export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

// Site Configuration
export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  keywords: string[];
  author: string;
  phone: string;
  email: string;
  address: string;
  socialLinks: SocialLink[];
}
