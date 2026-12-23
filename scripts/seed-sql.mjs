// Writes supabase/seed.sql from the built-in content. Run: node scripts/seed-sql.mjs
import { writeFileSync } from 'node:fs';
import { seedCourses, seedPosts, seedProjects, seedSettings } from '../lib/seed.ts';

const q = (o) => "'" + JSON.stringify(o).replaceAll("'", "''") + "'::jsonb";
const row = (type) => (x, i) => {
  const { slug, ...data } = x;
  return "('" + type + "','" + slug + "'," + i + ',' + q(data) + ')';
};
const rows = [
  "('settings','site',0," + q(seedSettings) + ')',
  ...seedProjects.map(row('project')),
  ...seedCourses.map(row('course')),
  ...seedPosts.map(row('post')),
];
const sql = [
  '-- Starting content. Never overwrites anything already saved.',
  'insert into public.sqft_content (type, slug, position, data) values',
  rows.join(',\n'),
  'on conflict (type, slug) do nothing;',
  'select type, count(*) from public.sqft_content group by type order by type;',
  '',
].join('\n');
writeFileSync(new URL('../supabase/seed.sql', import.meta.url), sql);
