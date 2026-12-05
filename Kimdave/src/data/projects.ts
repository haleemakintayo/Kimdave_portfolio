import type { Project } from './types';
import { toProjectImage } from './generated/curatedAssets';

export const projects: Project[] = [
  {
    id: 'proj-4',
    slug: 'sacred-union-august-wedding',
    title: 'Sacred Union: Emerald & Plum Traditional Ceremony',
    category: 'Weddings',
    summary:
      'A rich traditional wedding portrait study and sculptural accessory chronicle—pairing emerald lace and plum embroidered agbada with warm amber lighting on bridal and groom keepsakes.',
    featured: true,
    published: true,
    coverImage: toProjectImage('aug24-02', {
      alt: 'Seated bride and groom in traditional plum embroidered agbada and emerald lace iro and buba under golden studio lighting',
      focalPoint: '50% 22%',
      isCover: true,
    }),
    details: {
      date: 'August 2024',
      location: 'Lagos, Nigeria',
      client: 'Private Wedding Commission',
      credits: ['Photography & Direction: Kim Dave'],
    },
    images: [
      toProjectImage('aug24-02', {
        alt: 'Seated bride and groom in traditional plum embroidered agbada and emerald lace iro and buba under golden studio lighting',
        caption: 'Regal traditional attire framed in directional golden light.',
        focalPoint: '50% 22%',
        isCover: true,
      }),
      toProjectImage('aug24-01', {
        alt: 'Full-length traditional wedding portrait of the groom seated with double coral beads and the standing bride in a burgundy gele',
        caption: 'Full-length presence balancing posture, colour richness, and traditional silhouette.',
      }),
      toProjectImage('aug24-04', {
        alt: 'Bride smiling softly in beaded emerald lace dress, burgundy gele, and jeweled hand fan',
        caption: 'Bridal grace accented by hand-beaded embroidery and deep emerald tones.',
      }),
      toProjectImage('aug24-05', {
        alt: 'Close-up portrait of the bride looking down gently while displaying her engagement ring and crystal bracelet',
        caption: 'Quiet reflection highlighting heirloom jewellery and subtle sidelight.',
      }),
      toProjectImage('aug24-06', {
        alt: 'Warm close-up portrait of the laughing bride photographed through soft sparkling green bokeh',
        caption: 'Spontaneous joy framed through layered foreground bokeh.',
      }),
      toProjectImage('aug24-03', {
        alt: 'High-contrast monochrome rim-lit portrait of the couple standing side by side in atmospheric studio light',
        caption: 'Monochrome chiaroscuro study emphasizing silhouette and texture.',
      }),
      toProjectImage('aug24-08', {
        alt: 'Monochrome close-up of a silver wedding band seated upright in a hinged ring box',
        caption: 'Minimalist monochrome ring detail before ceremony vows.',
      }),
      toProjectImage('aug24-07', {
        alt: 'Black-and-white still life of two men’s fragrance bottles resting beside sculpted packaging',
        caption: 'Groom preparation scents arranged in crisp tonal contrast.',
      }),
      toProjectImage('aug24-09', {
        alt: 'Flat lay of folded embroidered plum and indigo agbada draped with two strands of coral beads and a gold cane handle',
        caption: 'Woven aso-oke texture layered with red coral beads and ceremonial staff.',
      }),
      toProjectImage('aug24-10', {
        alt: 'Monochrome light study of Dior sunglasses resting across their case beside geometric wall shadows',
        caption: 'Architectural lattice shadows across the groom’s eyewear.',
      }),
      toProjectImage('aug24-11', {
        alt: 'Warm amber backlit photograph of Dior sunglasses and case framed by crisp lattice light panels',
        caption: 'Warm amber variation balancing sleek acetate with geometric backlighting.',
      }),
      toProjectImage('aug24-12', {
        alt: 'Close-up of a metallic wristwatch cushioned inside an open green presentation case under golden grid shadows',
        caption: 'Golden afternoon light catching fluted bezel facets.',
      }),
      toProjectImage('aug24-13', {
        alt: 'Portrait still life of a wedding band resting in a ring box illuminated by a warm amber beam',
        caption: 'Focused amber sidelight separating the band from deep obsidian shadow.',
      }),
      toProjectImage('aug24-14', {
        alt: 'Macro study of emerald suede bridal heels and green stone drop earrings arranged on glittering green beaded lace',
        caption: 'Closing bridal keepsake study in emerald suede, stone drops, and intricate beadwork.',
      }),
    ],
  },
  {
    id: 'proj-9',
    slug: 'oou-35th-convocation',
    title: 'OOU 35th Convocation: Ceremony & Quiet Pride',
    category: 'Convocation & Events',
    summary:
      'A documentary account of Olabisi Onabanjo University’s 35th Convocation in Ago-Iwoye—moving from the morning procession and the weight of the mace to stage speeches, live violin interludes, and the quiet relief across a hall full of graduates.',
    featured: true,
    published: true,
    coverImage: toProjectImage('oou35-01', {
      alt: 'Graduate seated in royal blue academic gown, crimson hood, and mortarboard with red tassel looking attentively toward the stage',
      focalPoint: '50% 25%',
      isCover: true,
    }),
    details: {
      date: 'February 2026',
      location: 'Olabisi Onabanjo University, Ago-Iwoye, Ogun State',
      client: 'Olabisi Onabanjo University (35th Convocation)',
      credits: ['Events Coverage: Kim Dave Photography'],
    },
    images: [
      toProjectImage('oou35-01', {
        alt: 'Graduate seated in royal blue academic gown, crimson hood, and mortarboard with red tassel looking attentively toward the stage',
        caption: 'Settling into the hall before the formal proceedings get underway.',
        focalPoint: '50% 25%',
        isCover: true,
      }),
      toProjectImage('oou35-02', {
        alt: 'Full-length black-and-white outdoor portrait of a smiling professor in academic regalia outside a university building',
        caption: 'Warm humour outdoors in academic robes ahead of the procession.',
        focalPoint: '50% 20%',
      }),
      toProjectImage('oou35-03', {
        alt: 'Monochrome profile of a uniformed ceremonial guard standing at attention inside the convocation venue',
        caption: 'Uniformed ceremonial guard holding position near the entrance aisle.',
      }),
      toProjectImage('oou35-04', {
        alt: 'Tighter monochrome study of the ceremonial officer waiting at attention as guests pass behind',
        caption: 'Focused posture amidst the final movements before the procession.',
      }),
      toProjectImage('oou35-05', {
        alt: 'Black-and-white photograph of the mace bearer walking the ceremonial mace onto the podium with faculty lined behind',
        caption: 'Bearing the university mace onto the main stage as faculty assemble.',
      }),
      toProjectImage('oou35-06', {
        alt: 'Close-up of the ornate gold university mace resting atop the draped podium beside the OOU crest',
        caption: 'The gilded mace in place at the centre of the convocation stage.',
      }),
      toProjectImage('oou35-07', {
        alt: 'Minimal monochrome still life of the silver ceremonial mace isolated against deep shadow',
        caption: 'Craft and weight isolated in quiet monochrome contrast.',
      }),
      toProjectImage('oou35-08', {
        alt: 'Principal officers and academic leaders seated across the podium in emerald and purple ceremonial gowns',
        caption: 'Academic leadership seated along the dais beneath the 35th Convocation banner.',
      }),
      toProjectImage('oou35-09', {
        alt: 'Monochrome portrait of a senior university official standing with hand placed over heart during the anthem',
        caption: 'A still moment on stage with hand over heart for the opening anthem.',
        focalPoint: '50% 20%',
      }),
      toProjectImage('oou35-10', {
        alt: 'Senior university orator speaking from the lectern in blue and silver-trimmed ceremonial robes',
        caption: 'Opening remarks from the lectern under the hall lights.',
        focalPoint: '50% 20%',
      }),
      toProjectImage('oou35-11', {
        alt: 'Close view of the speaker reading from notes at the podium in front of the Olabisi Onabanjo University backdrop',
        caption: 'Addressing graduating students, families, and faculty from the dais.',
        focalPoint: '50% 22%',
      }),
      toProjectImage('oou35-12', {
        alt: 'Wide panoramic view of the convocation stage showing the speaker at the central lectern flanked by seated dignitaries',
        caption: 'Full view of the auditorium stage as the convocation address unfolds.',
      }),
      toProjectImage('oou35-13', {
        alt: 'University leader smiling beside a younger dignitary on stage in front of the 35th Convocation backdrop',
        caption: 'An unguarded laugh shared mid-programme on the main stage.',
      }),
      toProjectImage('oou35-14', {
        alt: 'Honoured guest speaking at the podium wearing silver-framed glasses and embroidered blue academic robes',
        caption: 'Sharing reflections with the graduating class from the central lectern.',
        focalPoint: '50% 22%',
      }),
      toProjectImage('oou35-15', {
        alt: 'Two university figures smiling together in front of the 35th Convocation stage screen',
        caption: 'A brief pause for camaraderie between conferment segments.',
      }),
      toProjectImage('oou35-16', {
        alt: 'Smiling graduate exchanging a warm word with a senior university official near the ceremonial mace',
        caption: 'Recognition on stage beside the mace during the degree presentation.',
      }),
      toProjectImage('oou35-17', {
        alt: 'Monochrome angle of a keynote speaker framed behind the OOU crest at the podium',
        caption: 'Measured delivery caught from beside the stage steps.',
      }),
      toProjectImage('oou35-18', {
        alt: 'Side-stage perspective under deep blue hall lighting showing a young speaker addressing the auditorium',
        caption: 'Fresh perspective at the lectern beneath cool indigo stage wash.',
      }),
      toProjectImage('oou35-19', {
        alt: 'Low-angle black-and-white frame of an orator gesturing mid-speech toward the auditorium',
        caption: 'Emphasis and cadence in monochrome from below the platform.',
      }),
      toProjectImage('oou35-20', {
        alt: 'Warm black-and-white portrait of a smiling scholar in full academic regalia isolated against a dark background',
        caption: 'Easy dignity in academic robes after stepping back from the podium.',
        focalPoint: '50% 20%',
      }),
      toProjectImage('oou35-21', {
        alt: 'Graduate in soft peach hijab and blue gown looking toward the stage with hands folded quietly',
        caption: 'Quiet anticipation in the front rows as names begin to carry through the hall.',
        focalPoint: '50% 22%',
      }),
      toProjectImage('oou35-22', {
        alt: 'Male graduate seated in auditorium chairs wearing mortarboard and blue-and-magenta hood looking thoughtfully toward camera',
        caption: 'Years of early mornings and late revisions resting gently in a single glance.',
        focalPoint: '50% 25%',
      }),
      toProjectImage('oou35-23', {
        alt: 'Smiling graduate in purple-lined hood sitting happily between classmates in the auditorium',
        caption: 'Clear relief and happiness among classmates waiting for their turn.',
        focalPoint: '50% 25%',
      }),
      toProjectImage('oou35-24', {
        alt: 'Row of graduates in blue academic gowns seated together in attentive focus during the ceremony',
        caption: 'Rows of classmates sharing the afternoon shoulder to shoulder.',
      }),
      toProjectImage('oou35-25', {
        alt: 'Black-and-white close-up of a young woman playing the violin intently during a musical interlude',
        caption: 'A live string interlude softening the pace of the afternoon programme.',
        focalPoint: '50% 25%',
      }),
      toProjectImage('oou35-26', {
        alt: 'Guest holding up a smartphone in the darkened hall to record the convocation podium on screen',
        caption: 'Saving the moment on a phone screen from deep inside the auditorium.',
      }),
      toProjectImage('oou35-27', {
        alt: 'Two smiling media crew friends in headphones posing happily backstage during the ceremony',
        caption: 'Off-stage smiles from the crew keeping sound and coverage moving.',
      }),
      toProjectImage('oou35-28', {
        alt: 'Rows of graduating students clapping warmly in their blue robes and caps across the sunlit auditorium',
        caption: 'Warm applause rippling across the hall as cohorts are called.',
      }),
      toProjectImage('oou35-29', {
        alt: 'Wide black-and-white overview from the side aisle across rows of seated graduates under the auditorium ceiling',
        caption: 'The full sweep of the graduating hall before everyone spills back onto campus.',
      }),
    ],
  },
  {
    id: 'proj-7',
    slug: 'timeless-celebrations-wedding-stories',
    title: 'Timeless Celebrations: Selected Wedding Stories',
    category: 'Weddings',
    summary:
      'A multi-chapter wedding archive moving from morning preparation and tailored agbada details to sunlit outdoor embraces, monochrome elegance, and playful contemporary portraits.',
    featured: true,
    published: true,
    coverImage: toProjectImage('w26-06', {
      alt: 'High-angle portrait of a bride in a white embroidered gown and long veil seated on a staircase holding a bouquet',
      focalPoint: '50% 38%',
      isCover: true,
    }),
    details: {
      date: '2026',
      location: 'Lagos, Nigeria',
      client: 'Selected Wedding Commissions',
      credits: ['Photography & Direction: Kim Dave'],
    },
    images: [
      toProjectImage('w26-06', {
        alt: 'High-angle portrait of a bride in a white embroidered gown and long veil seated on a staircase holding a bouquet',
        caption: 'Bridal gown train cascading down white marble steps prior to ceremony departure.',
        focalPoint: '50% 38%',
        isCover: true,
      }),
      toProjectImage('w26-02', {
        alt: 'Detail portrait of a groom’s wrist in emerald embroidered agbada wearing a dark chronograph watch and beaded bracelets',
        caption: 'Emerald-and-gold sleeve embroidery paired with stacked beads and timepiece.',
      }),
      toProjectImage('w26-03', {
        alt: 'Close-up of a groom’s hands resting atop an ornate sculpted gold walking cane against dark emerald fabric',
        caption: 'Ceremonial gold cane pommel catching crisp directional highlight.',
      }),
      toProjectImage('w26-01', {
        alt: 'Smiling groom standing beside a metallic staircase balustrade wearing emerald embroidered agbada and cap',
        caption: 'Unforced warmth during morning portraits on the grand staircase.',
      }),
      toProjectImage('w26-05', {
        alt: 'Warm candid reflection in a dressing mirror showing the bride framed from over the shoulder during prep',
        caption: 'Mirror perspective inside the bridal dressing suite.',
      }),
      toProjectImage('w26-04', {
        alt: 'Wide black-and-white composition of the bride sitting at a vanity mirror wearing a feather-trimmed bridal robe',
        caption: 'Black-and-white vanity frame highlighting tranquil pre-ceremony focus.',
      }),
      toProjectImage('w26-07', {
        alt: 'Monochrome view through dark staircase railings showing the bride walking upward with her floral bouquet',
        caption: 'Architectural stair balusters framing quiet movement in monochrome.',
      }),
      toProjectImage('w26-08', {
        alt: 'Golden-hour outdoor portrait of bride and groom embracing in ivory aso-oke attire against a deep blue sky',
        caption: 'Champagne aso-oke warmed by clear late-afternoon sunlight.',
      }),
      toProjectImage('w26-09', {
        alt: 'Monochrome close-up from behind of bride and groom walking hand-in-hand in lacy sleeve and tailored suit',
        caption: 'Interwoven hands and delicate sleeve lace captured mid-stride.',
      }),
      toProjectImage('w26-11', {
        alt: 'Full-length black-and-white studio portrait of a bride in a structured peplum gown and veil against painted canvas',
        caption: 'Sculptural monochrome bridal study set against hand-painted backdrop.',
      }),
      toProjectImage('w26-10', {
        alt: 'High-key monochrome silhouette of the couple forming a heart shape with their hands against bright light',
        caption: 'Minimalist high-key silhouette distilled to gesture and light.',
      }),
      toProjectImage('w26-12', {
        alt: 'Studio portrait of bride in vibrant crimson and teal patterned wrap dress embracing groom in charcoal suit',
        caption: 'Vibrant contemporary palette anchored against neutral slate studio paper.',
      }),
      toProjectImage('w26-15', {
        alt: 'Playful studio piggyback portrait of a laughing couple wearing coordinated patterned prints and dark sunglasses',
        caption: 'Lighthearted studio energy in coordinated graphic prints.',
      }),
      toProjectImage('w26-13', {
        alt: 'High-key monochrome profile embrace of bride and groom forehead-to-forehead against bright white backdrop',
        caption: 'Intimate forehead-to-forehead closeness isolated on seamless white.',
      }),
      toProjectImage('w26-14', {
        alt: 'Close-up black-and-white profile of bride and groom softly smiling nose-to-nose against crisp white backdrop',
        caption: 'Quiet breath between frames rendered in clean tonal gradation.',
      }),
    ],
  },
  {
    id: 'proj-10',
    slug: 'first-light-naming-ceremony',
    title: 'First Light: A Naming Ceremony Story',
    category: 'Milestones',
    summary:
      'A quiet family morning marking a child’s eighth day—moving from still newborn breaths in soft blankets and window-lit silhouettes with both parents to spoken prayers beneath the white canopy.',
    featured: true,
    published: true,
    coverImage: toProjectImage('nam26-06', {
      alt: 'Black-and-white window-lit portrait of mother in lace and gele alongside father in embroidered agbada cradling their newborn baby',
      focalPoint: '50% 28%',
      isCover: true,
    }),
    details: {
      date: 'August 2026',
      location: 'Lagos, Nigeria',
      client: 'Private Family Commission',
      credits: ['Events Coverage: Kim Dave Photography'],
    },
    images: [
      toProjectImage('nam26-01', {
        alt: 'Black-and-white close-up of a sleeping newborn baby wrapped warmly in a knitted cream blanket',
        caption: 'First quiet hour indoors wrapped tightly in knit wool before family arrives.',
      }),
      toProjectImage('nam26-02', {
        alt: 'Colour close-up of the newborn resting peacefully on a soft sky-blue blanket in gentle daylight',
        caption: 'Soft morning light falling across gentle expressions in the nursery.',
      }),
      toProjectImage('nam26-03', {
        alt: 'High-contrast silhouette against bright window light of both parents leaning gently over their newborn baby',
        caption: 'Parents drawn close in soft window light just before stepping outside.',
      }),
      toProjectImage('nam26-04', {
        alt: 'Monochrome profile silhouette of mother and father holding hands over their baby in quiet reverence',
        caption: 'A stillness between dressing and the start of family blessings.',
      }),
      toProjectImage('nam26-05', {
        alt: 'Warm black-and-white close-up of smiling mother and father gazing down at their newborn child in white traditional lace',
        caption: 'Quiet pride and tired smiles shared inches from their child.',
        focalPoint: '50% 25%',
      }),
      toProjectImage('nam26-06', {
        alt: 'Black-and-white window-lit portrait of mother in lace and gele alongside father in embroidered agbada cradling their newborn baby',
        caption: 'Dressed in white lace and cap, welcoming a new chapter together.',
        focalPoint: '50% 28%',
        isCover: true,
      }),
      toProjectImage('nam26-07', {
        alt: 'Wide monochrome documentary view under a courtyard canopy showing elders and mother seated as prayers are offered',
        caption: 'Listening attentively beneath the courtyard canopy as words of blessing are spoken.',
      }),
      toProjectImage('nam26-08', {
        alt: 'Monochrome vertical frame captured between guests showing the mother smiling calmly through the tent drapery',
        caption: 'A quiet glimpse of the mother between well-wishers during the gathering.',
        focalPoint: '50% 35%',
      }),
    ],
  },
  {
    id: 'proj-12',
    slug: 'sacred-sound-live-worship-concert',
    title: 'Sacred Sound: Live Worship Night',
    category: 'Live Stage',
    summary:
      'Live stage photography from an evening of worship—balancing deep sanctuary shadows, saturated cobalt and amber beams, and unguarded moments of surrender at the microphone.',
    featured: true,
    published: true,
    coverImage: toProjectImage('con24-06', {
      alt: 'Vertical close-up of a worship leader in white embroidered agbada singing with eyes closed beneath a warm golden stage beam',
      focalPoint: '50% 28%',
      isCover: true,
    }),
    details: {
      date: 'August 2024',
      location: 'Lagos, Nigeria',
      client: 'Live Worship Concert Commission',
      credits: ['Concert Photography: Kim Dave Photography'],
    },
    images: [
      toProjectImage('con24-01', {
        alt: 'Side-lit vertical portrait of a worship minister in dark tailored jacket singing into a handheld microphone with open palm',
        caption: 'Early set opening in low key stage lighting and crisp cobalt rim light.',
        focalPoint: '50% 25%',
      }),
      toProjectImage('con24-02', {
        alt: 'Profile frame of the worship leader extending one arm toward the congregation under deep blue spotlights',
        caption: 'Guiding the room into refrain against dark sanctuary contrast.',
        focalPoint: '50% 25%',
      }),
      toProjectImage('con24-03', {
        alt: 'Vertical full-stage shot of a singer in a royal blue suit standing beneath intersecting green and golden truss lights',
        caption: 'Saturated truss beams cutting through the darkened auditorium.',
        focalPoint: '50% 25%',
      }),
      toProjectImage('con24-04', {
        alt: 'Landscape view of a lead minister in crisp white and gold attire singing mid-set with backing vocalists in soft focus behind',
        caption: 'Vocalists holding harmony behind as the evening tempo deepens.',
      }),
      toProjectImage('con24-05', {
        alt: 'Horizontal close-up of the lead singer holding a white handkerchief at the microphone beneath warm magenta stage panels',
        caption: 'Full-voiced chorus caught under warm magenta wash.',
      }),
      toProjectImage('con24-06', {
        alt: 'Vertical close-up of a worship leader in white embroidered agbada singing with eyes closed beneath a warm golden stage beam',
        caption: 'An unguarded peak moment held under a narrow golden spotlight.',
        focalPoint: '50% 28%',
        isCover: true,
      }),
    ],
  },
  {
    id: 'proj-11',
    slug: 'grace-and-remembrance-celebration-of-life',
    title: 'Grace & Remembrance: A Celebration of Life',
    category: 'Convocation & Events',
    summary:
      'A respectful documentary chronicle of a family farewell service—moving with quiet discretion through church hymns, pallbearers in the nave, bowed heads in prayer, and sunlight gathered outdoors.',
    featured: true,
    published: true,
    coverImage: toProjectImage('bur26-08', {
      alt: 'High-vaulted church aisle viewed beneath a crystal chandelier as family and congregation look toward the altar in black and white',
      focalPoint: '50% 35%',
      isCover: true,
    }),
    details: {
      date: 'March 2026',
      location: 'Lagos, Nigeria',
      client: 'Private Family Commission',
      credits: ['Events Coverage: Kim Dave Photography'],
    },
    images: [
      toProjectImage('bur26-01', {
        alt: 'Monochrome candid inside the church pews of a family mourner reading from the order of service beneath soft sanctuary lights',
        caption: 'Following the order of service quietly as hymns carry through the nave.',
      }),
      toProjectImage('bur26-02', {
        alt: 'Wide black-and-white photograph down the church center aisle filled with standing congregation beneath arched windows',
        caption: 'Family, neighbours, and friends filling both sides of the sanctuary.',
      }),
      toProjectImage('bur26-03', {
        alt: 'Black-and-white still life of three traditional ceremonial staffs leaning beside a white casket inside the church',
        caption: 'Ceremonial staffs and floral tributes arranged at the foot of the chancel.',
      }),
      toProjectImage('bur26-04', {
        alt: 'Monochrome photograph of the church choir singing in glowing desk lamps beneath the balcony sign',
        caption: 'The choir leading thanksgiving hymns under soft sanctuary lamps.',
      }),
      toProjectImage('bur26-05', {
        alt: 'Monochrome vertical portrait of a woman standing in quiet composure beside dark church columns during the service',
        caption: 'Still resolve held softly beside the gallery pillar.',
        focalPoint: '50% 28%',
      }),
      toProjectImage('bur26-06', {
        alt: 'Wide monochrome view from the side nave looking across clergy at the pulpit and family seated beside the casket',
        caption: 'Tributes read from the lectern while family members listen close by.',
      }),
      toProjectImage('bur26-07', {
        alt: 'Shallow depth-of-field black-and-white study of a uniformed officer’s peaked cap resting atop a wooden church pew',
        caption: 'A uniformed officer’s peaked cap resting along the pew rail.',
      }),
      toProjectImage('bur26-08', {
        alt: 'High-vaulted church aisle viewed beneath a crystal chandelier as family and congregation look toward the altar in black and white',
        caption: 'Looking down the center aisle under the sanctuary chandelier.',
        focalPoint: '50% 35%',
        isCover: true,
      }),
      toProjectImage('bur26-09', {
        alt: 'Tender black-and-white frame of a relative resting her forehead gently against a seated brother’s shoulder in the pew',
        caption: 'Quiet comfort shared between relatives before the closing prayers.',
        focalPoint: '50% 30%',
      }),
      toProjectImage('bur26-10', {
        alt: 'Monochrome row of family members in traditional aso-oke bowing their heads as a minister prays along the pew',
        caption: 'Prayers offered across the front row in aso-oke attire.',
      }),
      toProjectImage('bur26-11', {
        alt: 'Black-and-white photograph of family members kneeling together before the stained-glass altar as clergy lay hands in blessing',
        caption: 'Closing blessing for the family beneath the stained-glass chancel window.',
      }),
      toProjectImage('bur26-12', {
        alt: 'Vertical monochrome tight frame looking past pallbearers in matching caps guiding the white casket along the aisle',
        caption: 'Pallbearers guiding the final recession out into the afternoon.',
        focalPoint: '50% 35%',
      }),
      toProjectImage('bur26-13', {
        alt: 'Monochrome outdoor gathering showing two relatives exchanging an heirloom item while surrounded by family in aso-oke',
        caption: 'Stepping outside into bright daylight among extended family.',
      }),
      toProjectImage('bur26-14', {
        alt: 'Warm colour outdoor portrait of an elder matriarch in royal blue aso-oke gele and sunglasses smiling gently under shade',
        caption: 'Grace and enduring presence as the celebration of life winds to a close outdoors.',
        focalPoint: '50% 25%',
      }),
    ],
  },
  {
    id: 'proj-8',
    slug: 'art-of-the-details-bridal-styling',
    title: 'Art of the Details: Bridal Craft & Styling Study',
    category: 'Editorial Details',
    summary:
      'An editorial macro series dedicated to crystal clutches, sculpted heels, woven aso-oke textiles, and keepsake timepieces photographed under moody directional light.',
    featured: true,
    published: true,
    coverImage: toProjectImage('det24-01', {
      alt: 'Backlit crystal-embellished bridal clutch silhouetted in front of a glowing glass perfume decanter',
      focalPoint: '50% 45%',
      isCover: true,
    }),
    details: {
      date: 'June 2024',
      location: 'Lagos, Nigeria',
      client: 'Private Wedding Commission',
      credits: ['Photography & Direction: Kim Dave'],
    },
    images: [
      toProjectImage('det24-01', {
        alt: 'Backlit crystal-embellished bridal clutch silhouetted in front of a glowing glass perfume decanter',
        caption: 'Warm rim light grazing pearlescent clasps and crystal mesh.',
        focalPoint: '50% 45%',
        isCover: true,
      }),
      toProjectImage('det24-02', {
        alt: 'Overhead macro of a silver crystal-set bridal wristwatch resting diagonally across a rhinestone clutch',
        caption: 'Faceted silver dial balanced against delicate crystal pave.',
      }),
      toProjectImage('det24-03', {
        alt: 'Side-lit macro composition of a slender metallic wristwatch draped over an amber-toned crystal handbag',
        caption: 'Raking warm key light drawing specular highlights from chain links.',
      }),
      toProjectImage('det24-04', {
        alt: 'Overhead textile study of hand-stoned burgundy bridal fabric paired with striped purple and orange woven aso-oke headgear',
        caption: 'Rich plum, magenta, and saffron weave paired with geometric crystal motifs.',
      }),
      toProjectImage('det24-05', {
        alt: 'Pair of glossy black textured leather groom loafers featuring crest buckle hardware in crisp sidelight',
        caption: 'Polished crocodile-embossed leather and metallic crest buckles for the groom.',
      }),
      toProjectImage('det24-06', {
        alt: 'Golden glitter bridal pumps adorned with crystal flower brooches framed amidst gleaming sequined stems',
        caption: 'Floral crystal brooches shimmering across golden evening pumps.',
      }),
      toProjectImage('det24-07', {
        alt: 'Profile view of champagne gold slingback bridal heels resting on a dark reflective surface',
        caption: 'Slingback silhouette mirrored lightly on dark lacquer.',
      }),
      toProjectImage('det24-08', {
        alt: 'Drama-lit golden crystal bridal shoe standing over a dark blue and gold wristwatch in deep studio shadow',
        caption: 'Bridal footwear paired beside a gold timepiece in warm chiaroscuro.',
      }),
    ],
  },
];
