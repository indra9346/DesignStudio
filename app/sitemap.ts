import type { MetadataRoute } from 'next';
import { getPosts, getProjects } from '@/lib/db';
import { services } from '@/lib/services';
import { SITE } from '@/lib/site';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [p, j] = await Promise.all([getProjects(), getPosts()]);
  return ['', '/about', '/services', ...services.map((s) => `/services/${s.slug}`), '/projects', ...p.map((x) => `/projects/${x.slug}`), '/courses', '/tools', '/journal', ...j.map((x) => `/journal/${x.slug}`), '/contact', '/privacy'].map((u) => ({ url: SITE.url + u }));
}
