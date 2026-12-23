# Square Feet Design Studio: handover guide

Your website address plus `/admin` opens the **Studio panel**. Everything below happens there, on a phone or a computer. No code needed.

## First time only: create your sign in

1. In Supabase, open **Authentication > Users > Add user > Create new user**. Enter your email and choose a password.
2. Open **SQL Editor**, paste this line with your email in it, and press **Run**:

   ```sql
   insert into public.sqft_admins (user_id) select id from auth.users where email = 'you@example.com';
   ```

3. Go to `/admin` and sign in. Repeat for each person who needs access.

To remove someone, run `delete from public.sqft_admins where user_id = (select id from auth.users where email = 'them@example.com');`

## Do this before you share the site

Open **Site details** and fill in:

- WhatsApp number. Until then, every chat button opens your Instagram messages instead.
- Phone, email, studio address, Google Maps link and hours.
- Service areas. It currently says Bengaluru, Karnataka. Please confirm.
- Founders photo. The one shown now is from your Instagram.
- Cost planner rates per square foot. Type one number, or a range such as `1200-1500`. While a rate is blank, visitors are asked to enquire instead of seeing a price.

Then open each project and replace "Location to be confirmed". The project names (The Side Elevation, The Palm House and so on) are working titles. Rename them as you like.

## Add a project

1. **Projects > Add project**.
2. Type the name, tick the filters it belongs to, and upload the main photo. Large photos are shrunk for you.
3. Write a one-sentence summary, then the description. Leave an empty line between paragraphs.
4. **More photos** adds a gallery.
5. **Before and after sliders** works best with two pictures from exactly the same angle, such as a SketchUp view and its render.
6. Press **Save**. It is live within seconds.

Use **Up** and **Down** in the list to change the order. Untick **Show on website** to hide something without deleting it.

## Add a course

**Courses > Add course**. Separate topics with commas. **Course finder matches** decides which answers in the course finder lead to this course.

## Write a journal article

**Journal > Add article**. In the article box:

| You type | You get |
| --- | --- |
| `## Heading` | A heading |
| `- item` | A list |
| `> words` | A large quote |
| `**words**` | Bold |
| `[words](https://address)` | A link |

## Client words

Add only real words, with the client's permission. Until the first one is added, the home page shows reserved spaces that say so.

## Enquiries

Every form lands in **Enquiries**: projects, courses, internships and guide requests. Open one to call, WhatsApp or email the person, download a resume, set a status or keep private notes. **Download for Excel** saves the full list.

## Optional extras

**Automatic emails.** Create an account at resend.com and verify your domain. In Vercel, open **Settings > Environment Variables**, add `RESEND_API_KEY` and `MAIL_FROM`, and redeploy. Visitors then get a thank-you email, and new enquiries are sent to the email in Site details.

**Analytics.** Paste your Google Analytics ID and Meta Pixel ID in Site details. Visitors are asked first. Form submissions are recorded as `generate_lead` (Meta: Lead), chat clicks as `contact_chat` (Meta: Contact).

**Your own domain.** In Vercel, open **Settings > Domains** and add it. Then set `NEXT_PUBLIC_SITE_URL` to the new address and redeploy, so Google sees the right links.

**Backups.** The free Supabase plan has no automatic backups. Download your enquiries regularly, or upgrade the plan.

## For a developer

Next.js 16, React 19 and Supabase. All database objects start with `sqft_` because the Supabase project is shared with another site.

```
npm install
copy .env.example to .env.local and fill it in
npm run dev                                        http://localhost:3210
npm test                                           logic tests
node --env-file=.env.local tests/security.mjs      what visitors can and cannot do
node tests/e2e.mjs                                 clicks through a running site
```

`supabase/schema.sql` sets up the database. `supabase/seed.sql` adds the starting content.

The pictures named `b-*.webp` were made in Google Flow. They are used as mood pictures and are not studio projects. Google adds a small sparkle mark to them.
