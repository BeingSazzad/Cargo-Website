export type ServiceMode = 'all' | 'sea' | 'air' | 'road' | 'customs';
export type HubRegion =
  | 'All'
  | 'Americas'
  | 'Europe & Africa'
  | 'Middle East & Asia'
  | 'Oceania';
export type BlogCategory = 'All' | 'Warehouse' | 'Ocean Freight' | 'Air Cargo';
export type FaqCategory = 'All' | 'Bookings' | 'Rates' | 'Customs & Tracking';

export interface ServiceItem {
  id: string;
  number: string;
  mode: Exclude<ServiceMode, 'all'>;
  title: string;
  tags: string[];
  description: string;
  details: string[];
  image: string;
}

export interface StepItem {
  number: string;
  timing: string;
  title: string;
  description: string;
  highlights: [string, string];
}

export interface TestimonialItem {
  id: number;
  tag: string;
  quote: string;
  name: string;
  role: string;
  rating: string;
  avatar: string;
  image: string;
}

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  category: Exclude<BlogCategory, 'All'>;
  date: string;
  title: string;
  excerpt: string;
  fullText: string;
  image: string;
}

export interface PartnerLogo {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HubLocation {
  id: string;
  city: string;
  region: Exclude<HubRegion, 'All'>;
  hubName: string;
  detail: string;
  transitWindow: string;
  xPercent: number;
  yPercent: number;
  image: string;
}
