import { CategoryMeta } from '../types';

export const WEBSITE_CATEGORIES: CategoryMeta[] = [
  {
    id: 'invitations',
    name: 'Invitations & Celebrations',
    shortName: 'Invitations',
    description: 'Weddings, engagements, birthdays, anniversaries, and family celebrations.',
    icon: 'Heart',
  },
  {
    id: 'portfolio',
    name: 'Personal & Portfolio',
    shortName: 'Portfolio',
    description: 'Developer, designer, photographer, student, and resume websites.',
    icon: 'User',
  },
  {
    id: 'business',
    name: 'Business & Agencies',
    shortName: 'Business',
    description: 'Small businesses, consulting firms, corporate sites, and agencies.',
    icon: 'Briefcase',
  },
  {
    id: 'restaurant',
    name: 'Food & Restaurants',
    shortName: 'Food & Dining',
    description: 'Restaurants, cafes, bakeries, cloud kitchens, and menu showcases.',
    icon: 'UtensilsCrossed',
  },
  {
    id: 'education',
    name: 'Education & Coaching',
    shortName: 'Education',
    description: 'Schools, tuition centres, online courses, and faculty profiles.',
    icon: 'GraduationCap',
  },
  {
    id: 'events',
    name: 'Events & Organizations',
    shortName: 'Events',
    description: 'College fests, conferences, workshops, NGOs, and community clubs.',
    icon: 'CalendarDays',
  },
  {
    id: 'travel',
    name: 'Travel & Hospitality',
    shortName: 'Travel',
    description: 'Travel agencies, hotels, resorts, tour operators, and destination guides.',
    icon: 'Compass',
  },
  {
    id: 'products',
    name: 'Products & Brands',
    shortName: 'Products',
    description: 'Product launches, apps, hardware showcases, and startup sites.',
    icon: 'Package',
  },
  {
    id: 'creative',
    name: 'Creative & Media',
    shortName: 'Creative',
    description: 'Galleries, film reels, music projects, digital magazines, and blogs.',
    icon: 'Aperture',
  },
  {
    id: 'utilities',
    name: 'Utility & Special-Purpose',
    shortName: 'Utilities',
    description: 'Coming soon pages, link-in-bio, digital business cards, and notices.',
    icon: 'LayoutTemplate',
  },
];

export function getCategoryById(id: string): CategoryMeta | undefined {
  return WEBSITE_CATEGORIES.find((cat) => cat.id === id);
}

export function getCategoryName(id: string): string {
  return getCategoryById(id)?.name ?? id;
}

export function getCategoryShortName(id: string): string {
  return getCategoryById(id)?.shortName ?? id;
}
