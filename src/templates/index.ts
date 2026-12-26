import { WebsiteTemplate } from '../types';
import { weddingElegantTemplate } from './invitations/wedding-elegant';
import { bengaliBibahoClassicTemplate } from './invitations/bengali-bibaho-classic';
import { bengaliRajbariRoyalTemplate } from './invitations/bengali-rajbari-royal';
import { southIndianMuhurthamTemplate } from './invitations/south-indian-muhurtham';
import { gardenNikahPastelTemplate } from './invitations/garden-nikah-pastel';
import { minimalBotanicalWeddingTemplate } from './invitations/minimal-botanical-wedding';
import { birthdayModernTemplate } from './invitations/birthday-modern';
import { developerMinimalTemplate } from './portfolio/developer-minimal';
import { photographerDarkTemplate } from './portfolio/photographer-dark';
import { studentCleanTemplate } from './portfolio/student-clean';
import { businessModernTemplate } from './business/business-modern';
import { agencyCreativeTemplate } from './business/agency-creative';
import { wellnessStudioTemplate } from './business/wellness-studio';
import { architectureFirmTemplate } from './business/architecture-firm';
import { restaurantPremiumTemplate } from './restaurant/restaurant-premium';
import { cafeMinimalTemplate } from './restaurant/cafe-minimal';
import { artisanBakeryTemplate } from './restaurant/artisan-bakery';
import { tuitionCentreTemplate } from './education/tuition-centre';
import { onlineCourseTemplate } from './education/online-course';
import { collegeFestTemplate } from './events/college-fest';
import { techConferenceTemplate } from './events/tech-conference';
import { nonprofitCommunityTemplate } from './events/nonprofit-community';
import { travelAgencyTemplate } from './travel/travel-agency';
import { boutiqueResortTemplate } from './travel/boutique-resort';
import { productLandingTemplate } from './products/product-landing';
import { saasLaunchTemplate } from './products/saas-launch';
import { editorialJournalTemplate } from './creative/editorial-journal';
import { indieMusicianTemplate } from './creative/indie-musician';
import { goldenAnniversaryTemplate } from './invitations/golden-anniversary';
import { resumeCvTemplate } from './portfolio/resume-cv';
import { comingSoonTemplate } from './utilities/coming-soon';
import { linkInBioTemplate } from './utilities/link-in-bio';

export const TEMPLATE_REGISTRY: WebsiteTemplate[] = [
  weddingElegantTemplate,
  bengaliBibahoClassicTemplate,
  bengaliRajbariRoyalTemplate,
  southIndianMuhurthamTemplate,
  gardenNikahPastelTemplate,
  minimalBotanicalWeddingTemplate,
  goldenAnniversaryTemplate,
  birthdayModernTemplate,
  developerMinimalTemplate,
  photographerDarkTemplate,
  studentCleanTemplate,
  resumeCvTemplate,
  businessModernTemplate,
  agencyCreativeTemplate,
  wellnessStudioTemplate,
  architectureFirmTemplate,
  restaurantPremiumTemplate,
  cafeMinimalTemplate,
  artisanBakeryTemplate,
  tuitionCentreTemplate,
  onlineCourseTemplate,
  collegeFestTemplate,
  techConferenceTemplate,
  nonprofitCommunityTemplate,
  travelAgencyTemplate,
  boutiqueResortTemplate,
  productLandingTemplate,
  saasLaunchTemplate,
  editorialJournalTemplate,
  indieMusicianTemplate,
  linkInBioTemplate,
  comingSoonTemplate,
];

export function getTemplateById(id: string): WebsiteTemplate | undefined {
  return TEMPLATE_REGISTRY.find((t) => t.manifest.id === id);
}

export function getTemplatesByCategory(categoryId: string): WebsiteTemplate[] {
  if (!categoryId || categoryId === 'all') return TEMPLATE_REGISTRY;
  return TEMPLATE_REGISTRY.filter((t) => t.manifest.category === categoryId);
}

export function getAvailableFeatures(): string[] {
  const set = new Set<string>();
  for (const tpl of TEMPLATE_REGISTRY) {
    for (const f of tpl.manifest.features) set.add(f);
  }
  return Array.from(set).sort();
}

export function getTemplateCountByCategory(categoryId: string): number {
  return TEMPLATE_REGISTRY.filter((t) => t.manifest.category === categoryId).length;
}
