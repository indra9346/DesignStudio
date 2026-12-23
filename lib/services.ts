export type Service = {
  slug: string; title: string; short: string; lead: string; image: string; imageAlt: string; concept: boolean;
  included: { t: string; d: string }[]; steps: string[]; faqs: { q: string; a: string }[]; projects: string[]; kind: string; seo: string;
};

export const services: Service[] = [
  {
    slug: 'architecture-elevations', title: 'Architecture and elevations', short: 'Front and side elevations, facades, 2D detailing and 3D views.',
    lead: 'More than an elevation, it’s an identity.', image: '/img/corner.webp', imageAlt: 'Corner building with curved tower and framed balconies designed by the studio', concept: false, kind: 'architecture',
    seo: 'Architect and home elevation design in Bengaluru',
    included: [
      { t: 'Front and side elevations', d: 'Every visible face designed, not only the one on the main road.' },
      { t: 'Facade design', d: 'Massing, screens, frames, materials and lighting worked out together.' },
      { t: '2D detailing', d: 'Dimensioned drawings with levels and material notes your site team can follow.' },
      { t: '3D views', d: 'Day and night renders, so you decide with the finished building in front of you.' },
    ],
    steps: ['Share your plot size, plan and references', 'We propose massing and a facade direction', 'You see it in 3D, day and night', 'We issue the dimensioned 2D drawings'],
    faqs: [
      { q: 'I already have a floor plan. Can you design only the elevation?', a: 'Yes. Send the plan with your enquiry and we will design the elevation to suit it.' },
      { q: 'Will I get drawings my contractor can use?', a: 'Yes. The 2D detailing sheets carry dimensions, floor levels and material notes. You can see real examples on our project pages.' },
      { q: 'What do you need from me to start?', a: 'Your plot dimensions, the direction it faces, the number of floors, and any pictures of homes you like.' },
    ],
    projects: ['the-corner-residence', 'the-palm-house', 'the-side-elevation'],
  },
  {
    slug: 'interior-design', title: 'Interior design', short: 'Bedrooms, kitchens and living spaces, planned to the inch.',
    lead: 'Not just designed to be seen, but created to be experienced.', image: '/img/bed-render.webp', imageAlt: 'Bedroom with fluted timber panel and curved headboard designed by the studio', concept: false, kind: 'interiors',
    seo: 'Interior designer in Bengaluru for homes, bedrooms and kitchens',
    included: [
      { t: 'Space planning', d: 'Walkways, storage and furniture sizes settled before anything decorative.' },
      { t: 'Bedrooms and living spaces', d: 'Layouts, panelling, furniture and soft furnishing drawn as one room.' },
      { t: 'Kitchens', d: 'Counter, chimney and cabinet heights planned around the people who cook.' },
      { t: 'Colour, light and materials', d: 'A mood board and palette you can touch, then a render that shows it lit.' },
    ],
    steps: ['Tell us how you live in the space', 'We plan the layout and the palette', 'You walk through the 3D model', 'We detail it and render the final look'],
    faqs: [
      { q: 'Can you design a single room?', a: 'Yes. A bedroom or kitchen is a good place to begin.' },
      { q: 'Will the finished room look like the render?', a: 'The render is built from the same model and materials we specify. Compare the model and render of The Curved Bedroom on our projects page.' },
      { q: 'Do you consider Vastu?', a: 'Yes. Vastu is part of our technical drawing work. Tell us your preference at the start.' },
    ],
    projects: ['the-curved-bedroom'],
  },
  {
    slug: 'construction-turnkey', title: 'Construction and turnkey', short: 'One team from the first drawing to the finished home.',
    lead: 'Design and build, under one roof.', image: '/img/b-site.webp', imageAlt: 'House under construction on a clear morning', concept: true, kind: 'construction',
    seo: 'Turnkey home construction in Bengaluru',
    included: [
      { t: 'Design to build', d: 'The people who drew it stay involved while it is built.' },
      { t: 'Project coordination', d: 'Drawings, materials and trades sequenced by a civil engineer.' },
      { t: 'Quality checks', d: 'Work on site is compared with the drawing at each stage.' },
      { t: 'Clear timelines', d: 'A stage-by-stage plan agreed before work begins.' },
    ],
    steps: ['We study the site, brief and budget', 'Design and drawings are approved', 'Scope, stages and timeline are agreed in writing', 'We build, supervise and hand over'],
    faqs: [
      { q: 'What does it cost per square foot?', a: 'It depends on the design, the structure and the finishes you choose. Use the cost planner to send your size and finish level, and we will reply with an indicative figure.' },
      { q: 'Can you build a design made by someone else?', a: 'Share the drawings with your enquiry. We will review them and tell you what is needed.' },
      { q: 'Which areas do you work in?', a: 'Our service areas are listed on the contact page. If your site is elsewhere, ask us.' },
    ],
    projects: ['the-corner-residence', 'the-stepped-court'],
  },
];
