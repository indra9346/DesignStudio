import 'server-only';
import { seedCourses, seedPosts, seedProjects, seedSettings } from './seed';
import type { Course, Post, Project, Row, Settings, Testimonial } from './types';

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_KEY;
export const CONTENT_TAG = 'sqft-content';

async function rows(): Promise<Row[] | null> {
  if (!URL_ || !KEY) return null;
  try {
    const r = await fetch(`${URL_}/rest/v1/sqft_content?select=id,type,slug,position,published,data&published=eq.true&order=position.asc,slug.asc`, {
      headers: { apikey: KEY }, next: { revalidate: 300, tags: [CONTENT_TAG] }, signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) return null;
    const list = (await r.json()) as Row[];
    // A settings row means the studio's content has been set up in the database.
    return list.some((x) => x.type === 'settings') ? list : null;
  } catch { return null; }
}

const pick = <T,>(list: Row[] | null, type: Row['type'], seed: T[], blank: Partial<T>): T[] =>
  list ? list.filter((r) => r.type === type).map((r) => ({ ...blank, ...r.data, slug: r.slug }) as T) : seed;

const blankProject: Partial<Project> = { category: [], gallery: [], compares: [], location: '', scope: '', summary: '', body: '', cover: '/img/elevation-ink.webp', coverAlt: '' };
const blankCourse: Partial<Course> = { topics: [], interests: [], level: '', duration: '', mode: '', audience: '', summary: '', outcome: '' };
const blankPost: Partial<Post> = { category: 'Design', date: '2026-12-01', excerpt: '', body: '', cover: '/img/b-materials.webp', coverAlt: '' };

export async function getSettings(): Promise<Settings> {
  const list = await rows();
  return { ...seedSettings, ...((list?.find((r) => r.type === 'settings')?.data ?? {}) as Partial<Settings>) };
}
export const getProjects = async () => pick<Project>(await rows(), 'project', seedProjects, blankProject);
export const getCourses = async () => pick<Course>(await rows(), 'course', seedCourses, blankCourse);
export const getPosts = async () => pick<Post>(await rows(), 'post', seedPosts, blankPost).sort((a, b) => b.date.localeCompare(a.date));
export const getTestimonials = async () => pick<Testimonial>(await rows(), 'testimonial', [], { context: '' });
