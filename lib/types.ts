export type Shot = { src: string; alt: string; caption?: string };
export type Compare = { before: string; after: string; beforeLabel: string; afterLabel: string; title: string };

export type Project = {
  slug: string; title: string; category: string[]; location: string; scope: string; year?: string;
  summary: string; body: string; cover: string; coverAlt: string; gallery: Shot[]; compares: Compare[];
};
export type Course = {
  slug: string; title: string; level: string; duration: string; mode: string; topics: string[];
  audience: string; summary: string; outcome: string; interests: string[];
};
export type Post = {
  slug: string; title: string; category: string; date: string; excerpt: string; cover: string; coverAlt: string; body: string; feature?: string;
};
export type Testimonial = { slug: string; name: string; context: string; quote: string };
export type Settings = {
  phone: string; whatsapp: string; email: string; address: string; mapUrl: string; serviceAreas: string;
  instagram: string; hours: string;
  founder1Name: string; founder1Role: string; founder1Bio: string;
  founder2Name: string; founder2Role: string; founder2Bio: string;
  foundersPhoto: string;
  rateArchitecture: string; rateInteriorEssential: string; rateInteriorPremium: string; rateInteriorLuxury: string;
  rateConstructionStandard: string; rateConstructionPremium: string;
  ga4Id: string; metaPixelId: string;
};
export type ContentType = 'settings' | 'project' | 'course' | 'post' | 'testimonial';
export type Row = { id: string; type: ContentType; slug: string; position: number; published: boolean; data: Record<string, unknown> };
