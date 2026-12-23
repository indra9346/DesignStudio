import type { Course, Post, Project, Settings, Testimonial } from './types';

// Built-in content. The site shows this until the studio saves its own version in /admin.
// Anything the studio has not confirmed is left blank and the site hides or labels it.

export const seedSettings: Settings = {
  phone: '', whatsapp: '', email: '', address: '', mapUrl: '', hours: '',
  serviceAreas: 'Bengaluru, Karnataka',
  instagram: 'squarefeetdesignstudios',
  founder1Name: 'Veenashree S',
  founder1Role: 'Civil engineer, design and construction, Autodesk certified trainer',
  founder1Bio: 'Veenashree leads design development and execution: interior space planning, architectural drafting and detailing, BIM, and the coordination that carries a drawing safely to site.',
  founder2Name: 'Likhita V',
  founder2Role: 'Architectural designer and interior designer',
  founder2Bio: 'Likhita leads how a space looks and feels before it exists: rendering and visualisation, material selection and finishes, Vastu and technical drawing, and 2D and 3D detailing.',
  foundersPhoto: '/img/founders.webp',
  rateArchitecture: '', rateInteriorEssential: '', rateInteriorPremium: '', rateInteriorLuxury: '',
  rateConstructionStandard: '', rateConstructionPremium: '',
  ga4Id: '', metaPixelId: '',
};

export const seedProjects: Project[] = [
  {
    slug: 'the-side-elevation', title: 'The Side Elevation', category: ['Elevations', '3D Renders'],
    location: 'Location to be confirmed', scope: 'Side elevation design, 2D detailing, day and night renders',
    summary: 'A side view treated as a front view: louvred red screens, folded white fins and a boundary wall that glows after dark.',
    body: 'The side of a house is usually the part nobody draws. Here it carries the design.\n\nA deep frame holds red vertical louvres. Two white fins fold out of it to shade the balcony, each edged with a line of light. Below, the boundary wall alternates pale and dark panels, with wall washers set into the dark ones.\n\nThe elevation was drawn to dimension first, then rendered in daylight and at night so the lighting could be judged as part of the architecture.',
    cover: '/img/side-day.webp', coverAlt: 'Two-storey house in morning light with red louvre screens, folded white fins and a patterned boundary wall',
    gallery: [
      { src: '/img/side-sheet.webp', alt: 'Presentation sheet with a render above a dimensioned side elevation drawing', caption: 'Render and dimensioned side elevation' },
    ],
    compares: [
      { title: 'From line to light', before: '/img/elevation-ink.webp', after: '/img/side-day.webp', beforeLabel: 'Linework', afterLabel: 'Render' },
      { title: 'Day to night', before: '/img/side-day.webp', after: '/img/side-night.webp', beforeLabel: 'Day', afterLabel: 'Night' },
    ],
  },
  {
    slug: 'the-corner-residence', title: 'The Corner Residence', category: ['Elevations', '3D Renders'],
    location: 'Location to be confirmed', scope: 'Front and side elevations, 2D detailing, material specification',
    summary: 'A multi-storey corner building that turns the street with a curved concrete stair tower and framed balconies.',
    body: 'A corner plot has two fronts. The curved tower joins them, so the building reads as one form from either street.\n\nWhite portal frames, timber-look panels and dark texture paint break the height into a composition of smaller volumes. Each balcony is a picture frame in its own right.\n\nEvery surface in the render traces back to a note on the drawing: texture paint, HPL sheet, glass railing, grooves and projections, all called out to the inch.',
    cover: '/img/corner.webp', coverAlt: 'Multi-storey corner building with a curved concrete tower, timber-look panels and white framed balconies',
    gallery: [
      { src: '/img/corner-2d-front.webp', alt: 'Dimensioned 2D front elevation with material notes and floor levels', caption: 'Front elevation, 2D detailing' },
      { src: '/img/corner-2d-side.webp', alt: 'Dimensioned 2D side elevation with material notes and floor levels', caption: 'Side elevation, 2D detailing' },
    ],
    compares: [],
  },
  {
    slug: 'the-palm-house', title: 'The Palm House', category: ['Elevations', '3D Renders'],
    location: 'Location to be confirmed', scope: 'Front elevation, facade design, 3D views',
    summary: 'A slim urban home stacked from charcoal frames, a perforated screen and a timber-lined roof terrace.',
    body: 'More than an elevation, it is an identity. This narrow frontage is organised as three stacked frames, each one stepping forward from the last.\n\nA perforated metal screen gives the first floor privacy without closing it off. The roof canopy is lined in timber tones, so the warmest surface is the one you see from the street looking up.\n\nVertical light strips on the boundary wall repeat the grooves in the facade above.',
    cover: '/img/villa-angle.webp', coverAlt: 'Three-storey modern house in charcoal and grey with a timber-lined canopy, seen from the corner at dusk',
    gallery: [
      { src: '/img/villa-day.webp', alt: 'Front view of the house under a bright sky with palms on either side', caption: 'Front elevation, day' },
      { src: '/img/villa-front.webp', alt: 'Front view of the house at early dusk', caption: 'Front elevation, dusk' },
    ],
    compares: [],
  },
  {
    slug: 'the-curved-bedroom', title: 'The Curved Bedroom', category: ['Interiors', 'Bedrooms', '3D Renders'],
    location: 'Location to be confirmed', scope: 'Bedroom interior, material palette, SketchUp model, render',
    summary: 'Fluted timber, a sweeping line of light and an asymmetric headboard, modelled first and rendered to match.',
    body: 'Two curves meet behind the bed: a fluted wooden panel and a smooth laminate one, with a line of light where they part.\n\nThe headboard borrows the same curve in fabric. Beige laminate, cream upholstery and marble flooring keep everything else quiet.\n\nThe model came first. Drag the slider to see how closely the final render follows it.',
    cover: '/img/bed-render.webp', coverAlt: 'Warm bedroom with fluted wooden wall panel, curved light line and upholstered asymmetric headboard, with material notes',
    gallery: [{ src: '/img/bed-mood.webp', alt: 'Mood board with the bedroom render, colour palette and material samples', caption: 'Mood board and material palette' }],
    compares: [{ title: 'From model to reality', before: '/img/bed-model.webp', after: '/img/bed-render.webp', beforeLabel: 'SketchUp model', afterLabel: 'Final render' }],
  },
  {
    slug: 'the-stepped-court', title: 'The Stepped Court', category: ['3D Renders'],
    location: 'Location to be confirmed', scope: 'Master layout, landscape, pavilion and gathering court',
    summary: 'A sunken stone court with stepped seating, water at its corners, a meditation pavilion and a temple shikhara beyond.',
    body: 'Not just designed to be seen, but created to be experienced.\n\nThe court steps down like a traditional stepwell. Seating wraps all four sides, with staircases on each axis and four pools of water around the central platform.\n\nBeyond it, a stone walkway links the meditation pavilion, the temple and the garden, lit low so the ground leads the way in the evening.',
    cover: '/img/court.webp', coverAlt: 'Sunken stone court with stepped cushioned seating, carved columns and a pavilion beyond',
    gallery: [{ src: '/img/court-plan.webp', alt: 'Aerial plan view of the stepped court with labels for courtyard, pavilion, walkway and temple', caption: 'Annotated layout from above' }],
    compares: [],
  },
];

const ask = 'Ask for next batch';
export const seedCourses: Course[] = [
  { slug: 'autocad-drafting', title: 'AutoCAD drafting', level: 'Beginner to advanced', duration: ask, mode: 'Online', topics: ['AutoCAD', '2D drafting', 'Technical drawings', 'Elevation detailing'], audience: 'Students and fresh graduates in architecture, interiors and civil engineering', summary: 'Draw plans, sections and elevations that a contractor can build from.', outcome: 'You practise on the kind of dimensioned, annotated sheets the studio issues.', interests: ['draw', 'architecture', 'interiors', 'civil'] },
  { slug: 'visualisation-and-rendering', title: 'Visualisation and rendering', level: 'Beginner to advanced', duration: ask, mode: 'Online', topics: ['SketchUp', '3ds Max', 'Enscape', 'Lumion', 'V-Ray', 'D5 Render', 'Photoshop'], audience: 'Designers who want clients to see the room before it is built', summary: 'Take a design from a SketchUp model to a photoreal image.', outcome: 'You learn the model, material, light and camera steps behind the renders on this site.', interests: ['visualise', 'architecture', 'interiors'] },
  { slug: 'bim-with-revit', title: 'BIM with Revit', level: 'Beginner to advanced', duration: ask, mode: 'Online', topics: ['Revit Architecture', 'Revit Structure', 'BIM training'], audience: 'Architects and civil engineers moving from 2D drafting to building information modelling', summary: 'Model the whole building once, then let the drawings follow.', outcome: 'You build one coordinated model and take plans, sections and schedules from it.', interests: ['model', 'architecture', 'civil'] },
  { slug: 'structural-software', title: 'Structural and engineering software', level: 'Beginner to advanced', duration: ask, mode: 'Online', topics: ['Tekla Structures', 'ETABS'], audience: 'Civil and structural engineering students and graduates', summary: 'Structural analysis, design and steel detailing with industry tools.', outcome: 'You move from textbook problems to modelling and checking a structure in software.', interests: ['engineer', 'civil'] },
  { slug: 'project-management', title: 'Project management with Primavera', level: 'Beginner to advanced', duration: ask, mode: 'Online', topics: ['Primavera P6', 'Planning', 'Scheduling'], audience: 'Civil engineers and site coordinators', summary: 'Plan, sequence and track a construction programme.', outcome: 'You learn to build a schedule and see what a delay does to it.', interests: ['manage', 'civil'] },
  { slug: 'interior-and-elevation-design', title: 'Interior and elevation design', level: 'Beginner friendly', duration: ask, mode: 'Online', topics: ['Space planning', 'Colour theory', 'Material selection', 'Elevation design'], audience: 'Beginners, homeowners and career changers curious about design', summary: 'The thinking behind good rooms and good facades, before any software.', outcome: 'You learn proportion, circulation, the 60-30-10 rule and how materials work together.', interests: ['design', 'interiors', 'architecture', 'new'] },
];

export const seedPosts: Post[] = [
  {
    slug: 'mistakes-that-make-a-home-look-smaller', title: 'Five interior mistakes that make your home look smaller', category: 'Interiors', date: '2026-12-19',
    excerpt: 'Sometimes it is not the size of your home. It is the way the space is designed.', cover: '/img/b-living.webp', coverAlt: 'Bright white living room with a cobalt sofa, orange armchair and green plants',
    body: `If your home feels cramped even though the square footage says it should not, look at the design before you look for a bigger house. These are the five mistakes we see most often.

## 1. Oversized furniture
Bulky sofas and oversized tables use up the floor and interrupt the way you move. Choose furniture to suit the dimensions of the room. Slim profiles and raised legs let you see more floor, and more visible floor reads as more space.

## 2. Poor lighting
One central light leaves the corners dark, and dark corners make a room feel closer. Combine ambient, task and accent lighting. Use sheer curtains so daylight reaches further in.

## 3. Wrong curtain placement
Curtains hung just above the window shorten the wall. Mount the rod closer to the ceiling and let the fabric fall to the floor. The eye follows the vertical line and the room feels taller.

## 4. Too many colours and patterns
Competing patterns make a room feel busy. Keep to one coordinated palette. The 60-30-10 rule is an easy place to start.

## 5. Poor space planning and storage
A beautiful room is useless if you cannot move through it comfortably. Plan the walkways first, then use vertical storage, built-in cabinets and furniture that does more than one job.

> Good interior design is not about adding more. It is about making better decisions.`,
  },
  {
    slug: 'standard-kitchen-dimensions', title: 'Standard kitchen dimensions to know before you plan', category: 'Kitchens', date: '2026-12-14', feature: 'kitchen',
    excerpt: 'Countertop height, chimney clearance, sink to hob: the numbers that decide whether a kitchen works.', cover: '/img/b-kitchen.webp', coverAlt: 'White kitchen with a cobalt island, orange stools and brass pendants',
    body: `A beautiful kitchen is not only about how it looks. It is about planning, function and comfort, and every inch matters. Start with these standard sizes, then adjust them to the people who will cook there.

## The numbers
| Element | Standard size |
| Countertop height | 34 inches |
| Countertop depth | 24 inches |
| Backsplash height | 24 to 30 inches |
| Overhead cabinet height | 24 to 30 inches |
| Drawer heights | 4, 6, 8 and 12 inches |
| Skirting height | 4 inches |
| Chimney height | 64 inches |
| Sink to hob gap | 4 feet |
| Fridge cabinet width | 3.5 to 4 feet |
| Tall unit height | 7 to 7.5 feet |
| Rolling shutter width | 2 to 3 feet |

## How to use them
Treat the countertop as the anchor. Once its height is right for the main cook, the backsplash, cabinets and chimney follow from it.

Keep the sink and hob far enough apart to work between them. That stretch of counter is where most of the preparation happens.

Decide the fridge and tall units early. They are the largest blocks in the room and the hardest to move later.

> Designed to inspire. Planned to perfection.`,
  },
  {
    slug: 'the-60-30-10-colour-rule', title: 'The 60-30-10 rule: a simple formula for balanced rooms', category: 'Colour', date: '2026-12-11', feature: 'palette',
    excerpt: 'One dominant colour, one secondary, one accent. Try it on a room below.', cover: '/img/b-materials.webp', coverAlt: 'Tile, laminate, fabric, oak and brass samples laid out on white',
    body: `If a room feels unsettled and you cannot say why, count the colours. The 60-30-10 rule gives each one a job.

## 60 percent: the dominant colour
This is the foundation: walls, ceiling, large surfaces and usually the main sofa. It covers the largest area and sets the mood.

## 30 percent: the secondary colour
Furniture, curtains and rugs. It should complement the dominant colour while adding depth and contrast.

## 10 percent: the accent
Cushions, artwork, a lamp, a metal finish. Used in small amounts, it brings focus and personality.

Sixty, thirty and ten make a hundred: a room in harmony. This website follows the rule too. White is the sixty, soft tints the thirty and bright colour the ten.`,
  },
  {
    slug: 'elevation-ideas-that-give-a-home-identity', title: 'Four elevation ideas that give a home its identity', category: 'Elevations', date: '2026-12-07',
    excerpt: 'More than an elevation, it is an identity. Four moves from our own drawings, and why they work.', cover: '/img/villa-day.webp', coverAlt: 'Modern charcoal and grey house front with stacked frames and a timber-lined canopy',
    body: `An elevation is the first thing anyone knows about your home. These four ideas come from our own projects.

## Stack frames, not floors
On The Palm House each storey is a frame that steps forward from the one above. The shadow between frames gives a narrow front its depth.

## Let a screen do two jobs
A perforated panel or a row of louvres gives privacy and shade, and it becomes the texture people remember.

## Turn the corner
On a corner plot, a curve or a wrapping frame ties both streets together so the building reads as one form.

## Design it at night
Draw the lighting with the elevation, not after it. Wall washers, light lines and lit niches decide how the house looks for half of its life.

> A good elevation should still make sense when you take the colour away. Look at the line drawing first.`,
  },
];

export const seedTestimonials: Testimonial[] = [];
