// All homepage copy lives here so wording can be changed without touching layout.

export const site = {
  name: 'The Provision Pathway',
  calendlyUrl: 'https://calendly.com/theprovisionpathway-info/20min',
  // Brand green, without the hash, as Calendly expects.
  calendlyPrimaryColor: '97a97c',
  gaMeasurementId: 'G-MMW4789DRX',
};

// The link every booking button carries. The Calendly popup opens it on the
// page; without JavaScript, or if the widget cannot load, it opens in a new tab.
export const bookingUrl = `${site.calendlyUrl}?primary_color=${site.calendlyPrimaryColor}`;

export type NavItem = { label: string; href: string };

// Shared by the header, the pinned bar and the footer. Pages are added here as
// they are built, so no item ever leads to a missing route. Order once every
// page exists: Home, Who we help, Our approach, Pathway, Our impact, About,
// Contact.
export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Who we help', href: '/who-we-help' },
  { label: 'Pathway', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// The closing call to action, above the footer, on every inner page.
export const closingCta = {
  headline:
    'Book in a free 20-minute call with a member of our team to find out how The Provision Pathway can support you in your journey.',
};

export const intro = {
  eyebrow: 'Provision Pathway is a SEND consultancy based in Warwickshire',
  subline: 'Run independently from any school',
  body:
    'We carry out structured, observation-based assessments to build an understanding of a young person\u2019s needs, strengths, and learning style. That assessment becomes the foundation for everything that follows: understanding the right provision, supporting an EHCP draft, and planning what comes next at post-16, including for those who are NEET or at risk of becoming NEET.',
};

export const hero = {
  headline: 'Move forward with greater clarity & confidence',
};

// Carousel entries. One dot is shown per entry, so adding or removing an
// entry here updates the carousel automatically.
export const personas = [
  {
    id: 'sarah',
    name: 'Meet Sarah:',
    body:
      'Sarah has spent years fighting for support. Ben\u2019s post-16 provision has broken down and he\u2019s now at home, disengaged. She knows the system, but no longer trusts it. She will only engage with someone who listens quickly and offers a credible next step.',
    image: '/assets/meet-sarah-img.jpg',
    imageAlt: 'A parent sitting at a kitchen table, looking at a laptop',
  },
  {
    id: 'claire',
    name: 'Meet Claire:',
    body:
      'Claire has heard a different explanation from every professional. School, CAMHS, GP and private specialists all seem to see a different version of Ava. Ava is at home and declining. Claire is overloaded, guilty and desperate for one clear picture of what is happening.',
    image: '/assets/meetclair.jpg',
    imageAlt: 'A parent sitting at a table, resting her head on her hand',
  },
  {
    id: 'james',
    name: 'Meet James:',
    body:
      'James is practical and action-focused. He accepts that Leo needs help and wants options, timelines and a defined next step. He has researched widely and is ready to pay for support, but he has little patience for vague advice or long waiting lists.',
    image: '/assets/meetjames.jpg',
    imageAlt: 'A parent sitting on a sofa, hand to his mouth, looking concerned',
  },
];

export const goal = {
  headline: 'Our goal is to help families move from uncertainty to a clear, achievable plan.',
  body:
    'We exist to bring together the information, experiences and professional input surrounding a young person, identify what is getting in the way, and create a practical pathway towards the right support, education or next opportunity. Rather than adding another assessment or opinion to an already complicated picture, we focus on clarity, direction and meaningful progress for both the young person and their family.',
  links: [
    { label: 'Our Goals', href: '#about' },
    { label: 'Assessment & Report', href: '#assessment' },
    { label: 'Helping Families', href: '#pathway' },
    { label: 'Free 20-Minute Call', href: '#contact' },
    { label: 'Contact us', href: '/contact' },
  ],
};

export const promise = {
  headline: 'Our assessments aren\u2019t diagnostic. We can\u2019t promise a specific outcome.',
  body:
    'What we can do is give families a clear picture of what their child needs, and help them make the strongest case possible. We also work directly with local schools and provisions across Warwickshire, so families get an honest view of what\u2019s actually available, not just a list.',
};

export const steps = [
  {
    number: '1',
    title: 'Understanding Needs',
    body: 'We listen, learn and gather information to understand your child\u2019s strengths, challenges and support needs',
  },
  {
    number: '2',
    title: 'Clearer Picture',
    body: 'We turn information into meaningful, well structured evidence that shows what your child needs and why',
  },
  {
    number: '3',
    title: 'Stronger Case',
    body: 'We help you present a clear, compelling case that reflects your child\u2019s needs and supports your goals',
  },
  {
    number: '4',
    title: 'Next Step',
    body: 'We explore the routes forward together',
  },
];

export const quote = {
  text:
    'My biggest problem was not having a vision of my future self. It felt impossible to see any future that didn\u2019t involve my bedroom walls until my folks helped me confront and focus on my problems',
  image: '/assets/boy-profile.jpg',
  imageAlt: 'A young person outdoors with headphones around his neck',
};

export const signposts = [
  { label: 'Support planning', icon: 'care' as const, active: true },
  { label: 'Placement discussions', icon: 'people' as const, active: false },
  { label: 'Next steps', icon: 'arrow' as const, active: true },
];

// The facts column beside the signposts. Prices removed on instruction (v2
// brief, section 5); service descriptions taken from the business plan.
export const details = {
  services: {
    label: 'Our services:',
    items: [
      {
        name: 'Pathway Mentoring.',
        body: 'Outreach mentoring: one-to-one, face-to-face support that helps young people reconnect with education, their community and themselves.',
      },
      {
        name: 'Pathway Destination Coaching.',
        body: '8 weekly sessions of bespoke, low-pressure work experience, 2 to 3 hours each. A coach goes with the young person into real local workplaces, helps them build their CV, and steps back as their confidence grows.',
      },
      {
        name: 'Pathway Assessment.',
        body: 'A structured look at the young person\u2019s interests, strengths and barriers, with a clear written plan the young person helps to shape. This is an educational assessment, not a diagnostic one.',
      },
    ],
  },
  start: {
    label: 'Getting started:',
    body: 'Every young person starts with a free, no-obligation 20-minute call with them and their family. If we\u2019re not the right fit, we\u2019ll help point them towards support that is.',
  },
};

export const obstacles = {
  headline: 'The biggest obstacles are often not a lack of effort, but a system that can feel fragmented, slow and difficult to navigate.',
  body: [
    'Families may be dealing with long waiting lists, unclear responsibilities, inconsistent advice, unsuitable provision, complex processes and professionals who each see only part of the picture. At the same time, parents are often balancing work, family pressures, financial concerns and the emotional strain of seeing their young person struggle.',
    'The Provision Pathway helps cut through that complexity, bringing the key issues into focus and helping families understand which obstacles can be overcome, what needs to happen next and where their energy is best directed.',
  ],
};

export const footer = {
  legal: [
    { label: 'Cookies policy', href: '/cookies-policy' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of use', href: '/terms-of-use' },
    { label: 'Contact us', href: '/contact' },
  ],
  copyright: '\u00a9 2026 All Rights Reserved. Designed by Federation Design Company',
};

export const cta = {
  book: 'Book Online Meeting',
};
