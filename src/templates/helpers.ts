import { TemplateRenderContext } from '../types';

export const LOCAL_ASSETS = {
  weddingHero: '/src/assets/images/wedding_floral_hero_1798143753979.jpg',
  hinduMandap: '/src/assets/images/hindu_wedding_mandap_1798165122244.jpg',
  hinduDiya: '/src/assets/images/hindu_wedding_diya_1798165115167.jpg',
  bengaliAlpona: '/src/assets/images/bengali_biye_alpona_1798166681447.jpg',
  bengaliRajbari: '/src/assets/images/bengali_rajbari_night_1798166683190.jpg',
  southTemple: '/src/assets/images/south_indian_temple_decor_1798166681534.jpg',
  restaurantDish: '/src/assets/images/restaurant_signature_dish_1798143754571.jpg',
  cafeCoffee: '/src/assets/images/cafe_artisan_coffee_1798143752451.jpg',
  photoLandscape: '/src/assets/images/photo_landscape_mist_1798143754657.jpg',
  travelCoast: '/src/assets/images/travel_alpine_coast_1798143754110.jpg',
  productHardware: '/src/assets/images/product_hardware_desk_1798143755499.jpg',
  creativeStudio: '/src/assets/images/creative_magazine_studio_1798189946207.jpg',
  musicStudio: '/src/assets/images/music_artist_stage_1798189946790.jpg',
  saasWorkspace: '/src/assets/images/saas_workspace_minimal_1798189945767.jpg',
  boutiqueResort: '/src/assets/images/boutique_hotel_courtyard_1798189946063.jpg',
  yogaStudio: '/src/assets/images/fitness_gym_studio_1798276488492.jpg',
  artisanBakery: '/src/assets/images/bakery_artisan_pastry_1798276488213.jpg',
  modernArchitecture: '/src/assets/images/architecture_firm_building_1798276488657.jpg',
  communityGarden: '/src/assets/images/nonprofit_community_garden_1798276489594.jpg',
} as const;

export function str(val: unknown, fallback = ''): string {
  return typeof val === 'string' && val.trim() ? val : fallback;
}

export function list(val: unknown): Array<Record<string, unknown>> {
  return Array.isArray(val) ? (val as Array<Record<string, unknown>>) : [];
}

export function bool(val: unknown, fallback = false): boolean {
  return typeof val === 'boolean' ? val : fallback;
}

export function secAttr(ctx: TemplateRenderContext, id: string, extraClass = ''): string {
  const bg = ctx.sectionBgClass(id);
  const layout = ctx.sectionLayout(id);
  const order = ctx.sectionOrder(id);
  const classes = [extraClass, bg, `wc-layout-${ctx.escapeAttr(layout)}`].filter(Boolean).join(' ');
  return `id="${ctx.escapeAttr(id)}" class="${classes}" style="order:${order}"`;
}

export function formatReadableDate(input: unknown): string {
  if (typeof input !== 'string' || !input.trim()) return '';
  try {
    const d = new Date(input.includes('T') ? input : `${input}T00:00:00`);
    if (Number.isNaN(d.getTime())) return input;
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  } catch {
    return input;
  }
}
