import type { Discipline, ProjectImage } from './types';
import { toProjectImage } from './generated/curatedAssets';

import hero800Webp from '../assets/hero/hero-portrait-0173-800.webp';
import hero1400Webp from '../assets/hero/hero-portrait-0173-1400.webp';
import hero2000Webp from '../assets/hero/hero-portrait-0173-2000.webp';
import hero800Jpg from '../assets/hero/hero-portrait-0173-800.jpg';
import hero1400Jpg from '../assets/hero/hero-portrait-0173-1400.jpg';
import hero2000Jpg from '../assets/hero/hero-portrait-0173-2000.jpg';

import groupWebp from '../assets/gallery/group-editorial-2988-1200.webp';
import groupJpg from '../assets/gallery/group-editorial-2988-1200.jpg';

export const heroPortraitImage: ProjectImage = {
  id: 'hero-portrait-0173',
  src: hero1400Jpg,
  thumbSrc: hero800Jpg,
  webpSrcSet: `${hero800Webp} 800w, ${hero1400Webp} 1400w, ${hero2000Webp} 2000w`,
  jpgSrcSet: `${hero800Jpg} 800w, ${hero1400Jpg} 1400w, ${hero2000Jpg} 2000w`,
  lightboxWebp: hero2000Webp,
  lightboxJpg: hero2000Jpg,
  width: 2000,
  height: 2500,
  alt: 'Studio portrait of a smiling subject in a pearl-embellished double-breasted suit seated in a velvet armchair against a warm espresso backdrop',
  focalPoint: '50% 20%',
};

export const groupEditorialImage: ProjectImage = {
  id: 'group-editorial-2988',
  src: groupJpg,
  thumbSrc: groupJpg,
  webpSrcSet: `${groupWebp} 1200w`,
  jpgSrcSet: `${groupJpg} 1200w`,
  lightboxWebp: groupWebp,
  lightboxJpg: groupJpg,
  width: 1200,
  height: 1500,
  alt: 'Editorial group studio portrait of four professionals in tailored camel, crimson, grey, and ivory attire seated against a charcoal backdrop',
  focalPoint: '50% 24%',
};

export const disciplines: Discipline[] = [
  {
    id: 'weddings',
    number: '01',
    title: 'Weddings & Traditional Ceremonies',
    enquirySlug: 'weddings',
    workCategory: 'Weddings',
    relatedProjectSlug: 'sacred-union-august-wedding',
    description:
      'From the woven richness of aso-oke and coral beads to quiet glances before the ceremony—photographed with editorial composure and documentary honesty.',
    note: 'Traditional engagements, white weddings & bridal craft',
    image: toProjectImage('w26-08', {
      alt: 'Golden-hour outdoor portrait of bride and groom embracing in ivory aso-oke attire against a deep blue sky',
      focalPoint: '50% 28%',
    }),
  },
  {
    id: 'portraits',
    number: '02',
    title: 'Portraits & Personal Branding',
    enquirySlug: 'portraits',
    description:
      'Unhurried studio and location portraits built around directional light, natural posture, and genuine presence—for creatives, leaders, and individuals.',
    note: 'Editorial portraiture, studio sessions & personal identity',
    image: heroPortraitImage,
  },
  {
    id: 'corporate',
    number: '03',
    title: 'Corporate Photography & Events',
    enquirySlug: 'corporate',
    workCategory: 'Convocation & Events',
    description:
      'Cohesive visual storytelling for leadership teams, brand ensembles, conferences, and formal institutional occasions across Lagos and beyond.',
    note: 'Executive portraits, team editorials & formal gatherings',
    image: groupEditorialImage,
  },
  {
    id: 'convocations',
    number: '04',
    title: 'University Convocations & Graduations',
    enquirySlug: 'events',
    workCategory: 'Convocation & Events',
    relatedProjectSlug: 'oou-35th-convocation',
    description:
      'Capturing the weight of the academic procession, the pride in the auditorium, and the quiet relief shared with family after years of work.',
    note: 'Academic processions, conferment & regalia portraits',
    image: toProjectImage('oou35-01', {
      alt: 'Graduate seated in royal blue academic gown, crimson hood, and mortarboard looking attentively toward the convocation stage',
      focalPoint: '50% 24%',
    }),
  },
  {
    id: 'milestones',
    number: '05',
    title: 'Naming Ceremonies & Family Milestones',
    enquirySlug: 'birthday-milestones',
    workCategory: 'Milestones',
    relatedProjectSlug: 'first-light-naming-ceremony',
    description:
      'Intimate family chapters—newborn mornings, naming prayers, milestone birthdays, and celebrations of life—observed gently so nothing feels staged.',
    note: 'Naming ceremonies, birthdays & generational gatherings',
    image: toProjectImage('nam26-06', {
      alt: 'Black-and-white window-lit portrait of mother in lace and gele alongside father in embroidered agbada cradling their newborn baby',
      focalPoint: '50% 26%',
    }),
  },
  {
    id: 'concerts',
    number: '06',
    title: 'Concerts, Performances & Live Experiences',
    enquirySlug: 'concert',
    workCategory: 'Live Stage',
    relatedProjectSlug: 'sacred-sound-live-worship-concert',
    description:
      'Deep sanctuary shadows, narrow stage beams, and unguarded moments at the microphone—preserving the sound and atmosphere of live rooms.',
    note: 'Worship nights, concerts & live cultural productions',
    image: toProjectImage('con24-06', {
      alt: 'Vertical close-up of a worship leader in white embroidered agbada singing with eyes closed beneath a warm golden stage beam',
      focalPoint: '50% 26%',
    }),
  },
];
