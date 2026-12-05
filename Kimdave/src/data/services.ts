import type { Service } from './types';

export const services: Service[] = [
  {
    id: 'weddings',
    title: 'Weddings & Traditional Ceremonies',
    slug: 'weddings',
    categoryTag: 'Weddings',
    description:
      'Editorial portraiture and quiet documentary storytelling for traditional engagements, white weddings, and intimate celebrations across Lagos, Ogun State, and international destinations.',
    targetAudience: 'Couples seeking unhurried portraits, cultural richness, and authentic emotional coverage.',
    whatToExpect:
      'Pre-ceremony planning, composed bridal and groom portraiture, detail studies, and unobtrusive documentary storytelling.',
    startingPrice: 'Custom quote based on scope & location',
    inclusions: [
      'Pre-event consultation and timeline alignment',
      'Traditional engagement and white wedding coverage',
      'Bridal, groom, and family editorial portraiture',
      'Curated preview highlights within 72 hours',
      'Complete colour-graded online gallery',
    ],
    displayOrder: 1,
  },
  {
    id: 'portraits',
    title: 'Portraits & Personal Branding',
    slug: 'portraits',
    categoryTag: 'Portraits',
    description:
      'Distinctive individual, creative, and personal branding portraits crafted with sculptural lighting, thoughtful wardrobe direction, and quiet presence.',
    targetAudience: 'Founders, creatives, professionals, and individuals wanting intentional portraits with lasting weight.',
    whatToExpect:
      'Visual mood alignment, relaxed guided direction in studio or on-location in Lagos, and signature hand-retouched finals.',
    startingPrice: 'Custom quote based on scope',
    inclusions: [
      'Creative direction and wardrobe guidance',
      'Studio or bespoke location session',
      'Private online proofing gallery',
      'High-resolution signature retouched finals',
    ],
    displayOrder: 2,
  },
  {
    id: 'corporate',
    title: 'Corporate Photography & Events',
    slug: 'corporate',
    categoryTag: 'Corporate & Events',
    description:
      'Refined executive portraits, team editorials, conferences, and formal institutional gatherings photographed with clarity and compositional discipline.',
    targetAudience: 'Organizations, leadership teams, brands, and event hosts requiring cohesive visual documentation.',
    whatToExpect:
      'Pre-production brief alignment, unobtrusive room coverage, composed executive portraits, and prompt press-ready delivery.',
    startingPrice: 'Day-rate or project quotation',
    inclusions: [
      'Pre-event brief and shot-list alignment',
      'Keynote, audience, and editorial team coverage',
      'Fast-turnaround press and social highlights',
      'Full web and print resolution archive',
    ],
    displayOrder: 3,
  },
  {
    id: 'convocations',
    title: 'University Convocations & Graduations',
    slug: 'events',
    categoryTag: 'Convocation & Events',
    description:
      'Documentary coverage of university convocations, academic processions, stage conferments, and celebratory family portraits marking years of dedication.',
    targetAudience: 'Graduates, families, and academic institutions across Ogun State, Lagos, and Nigeria.',
    whatToExpect:
      'Full ceremony documentation from morning procession to auditorium candid frames and composed regalia portraits.',
    startingPrice: 'Custom quote based on coverage',
    inclusions: [
      'Ceremony and procession documentary coverage',
      'Individual and family graduation portraits',
      'Curated online gallery for easy family sharing',
    ],
    displayOrder: 4,
  },
  {
    id: 'milestones',
    title: 'Naming Ceremonies & Family Milestones',
    slug: 'birthday-milestones',
    categoryTag: 'Milestones',
    description:
      'Tender, observant coverage of naming ceremonies, birthdays, anniversaries, and celebrations of life—honouring the quiet gestures families return to for decades.',
    targetAudience: 'Families commemorating newborns, milestone birthdays, and meaningful generational gatherings.',
    whatToExpect:
      'Calm, respectful presence in intimate home and ceremony spaces with warm natural light and monochrome storytelling.',
    startingPrice: 'Custom quote based on duration',
    inclusions: [
      'Intimate home and ceremony coverage',
      'Multi-generational family portraits',
      'Thoughtfully sequenced digital archive',
    ],
    displayOrder: 5,
  },
  {
    id: 'concerts',
    title: 'Concerts, Performances & Live Experiences',
    slug: 'concert',
    categoryTag: 'Live Stage',
    description:
      'Atmospheric live-stage photography capturing worship nights, musical performances, stage lighting, and unguarded moments of connection in low light.',
    targetAudience: 'Artists, worship ministries, concert producers, and live cultural productions.',
    whatToExpect:
      'Precision low-light stage coverage balancing dramatic beam lighting, close emotional expressions, and room energy.',
    startingPrice: 'Custom quote based on event scope',
    inclusions: [
      'Full stage and backstage atmosphere coverage',
      'Dramatic low-light colour grading',
      'Rapid post-show highlights for press and social release',
    ],
    displayOrder: 6,
  },
];
