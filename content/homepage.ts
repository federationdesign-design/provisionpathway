// All homepage copy lives here so wording can be changed without touching layout.

export const site = {
  name: 'The Provision Pathway',
  calendlyUrl: 'https://calendly.com/theprovisionpathway-info/30min',
  // Brand green, without the hash, as Calendly expects.
  calendlyPrimaryColor: '97a97c',
  gaMeasurementId: 'G-MMW4789DRX',
};

// The link every booking button carries. The Calendly popup opens it on the
// page; without JavaScript, or if the widget cannot load, it opens in a new tab.
export const bookingUrl = `${site.calendlyUrl}?primary_color=${site.calendlyPrimaryColor}`;

// A nav item either links somewhere or opens the services popup.
export type NavItem = { label: string; href: string } | { label: string; opens: 'services' };

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Pathway', opens: 'services' },
  { label: 'Contact', href: '/contact' },
];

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
    image: '/assets/meet-sarah-img.png',
    imageAlt: 'A parent waiting outside a consultation room with her son',
  },
  {
    id: 'claire',
    name: 'Meet Claire:',
    body:
      'Claire has heard a different explanation from every professional. School, CAMHS, GP and private specialists all seem to see a different version of Ava. Ava is at home and declining. Claire is overloaded, guilty and desperate for one clear picture of what is happening.',
    image: '/assets/meetclair.jpg',
    imageAlt: 'A parent sitting alone at a kitchen counter with a cup of tea',
  },
  {
    id: 'james',
    name: 'Meet James:',
    body:
      'James is practical and action-focused. He accepts that Leo needs help and wants options, timelines and a defined next step. He has researched widely and is ready to pay for support, but he has little patience for vague advice or long waiting lists.',
    image: '/assets/meetjames.jpg',
    imageAlt: 'A parent at a table reading paperwork, head in hand',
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
  imageAlt: 'A young person sitting at a desk at home',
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

// The services popup, opened from the Pathway nav item and the About the
// assessment button. Rewritten from the business plan for the three current
// services, lead service first, with no prices (v2 brief, sections 3 and 5).
// Due to be removed when the service pages are built (v2 brief, section 4).
export const servicesPopup = {
  title: 'Our services',
  intro:
    'Every young person starts with a free, no-obligation 20-minute call with them and their family. If we\u2019re not the right fit, we\u2019ll help point them towards support that is.',
  services: [
    {
      id: 'mentoring',
      name: 'Pathway Mentoring',
      facts: [
        {
          label: 'The aim:',
          body: 'Pathway Mentoring re-engages young people who have become disconnected from education, their community or themselves. Through personal, practical experiences, we break down barriers, build confidence and help young people see their own potential, whatever their background.',
        },
        {
          label: 'How it works:',
          body: 'Outreach mentoring: every session is face to face, lasts 3 hours and is built around the young person, in the community, at sports facilities or community centres. One to three sessions a week, with at least 12 weeks before a formal review of progress and next steps. Longer-term support is available.',
        },
      ],
      list: {
        label: 'What we do',
        ordered: false,
        items: [
          'Life skills, cooking and budgeting',
          'Education support: practical English and maths',
          'Sport and physical activity',
          'Community projects and volunteering',
          'Confidence and self-esteem',
          'Managing emotions and communication',
          'Employability and preparing for adulthood',
          'Returning to education',
          'Staying safe from exploitation and crime',
        ],
      },
    },
    {
      id: 'coaching',
      name: 'Pathway Destination Coaching',
      facts: [
        {
          label: 'The aim:',
          body: 'Employers want experience, but young people can\u2019t get experience without a job. Pathway Destination Coaching breaks that cycle with real, valuable work experience in local workplaces, and a coach who goes with them.',
        },
        {
          label: 'How it works:',
          body: '8 weekly sessions of 2 to 3 hours (up to 24 hours in total). Each young person gets a bespoke plan built around their interests. Placements start low-pressure and build up as their comfort grows.',
        },
      ],
      list: {
        label: 'The journey',
        ordered: true,
        items: [
          'Plan. We learn the young person\u2019s interests and strengths and build a bespoke plan.',
          'Match. We arrange diverse placements that are truly valuable to them, not just whatever is easiest to find.',
          'Prepare. What to expect, what to wear, what to ask.',
          'Go together. The coach goes with them, then steps back as their independence grows.',
          'Review. A midway check on how it\u2019s going.',
          'Next step. We help them choose an area to pursue and get into it.',
        ],
      },
    },
    {
      id: 'assessment',
      name: 'Pathway Assessment',
      facts: [
        {
          label: 'The aim:',
          body: 'To help each young person find an education or training setting where they can thrive. Too many young people end up in the wrong place, and it costs them time, confidence and momentum.',
        },
        {
          label: 'How it works:',
          body: 'A structured look at the young person\u2019s interests, strengths and barriers, built on our post-16 assessment framework. It ends with a clear written report setting out realistic next steps. Includes a consultation, a review of existing reports, one assessment session, SENCO input and the report.',
        },
        {
          // Unlabelled: the disclaimer stands on its own (v2 brief, section 6).
          body: 'This is an educational pathway assessment. It is not a diagnostic, psychological or Educational Psychologist assessment.',
        },
      ],
      list: {
        label: 'What it covers',
        ordered: false,
        items: [
          'Interests, strengths and what motivates them',
          'Barriers to learning, including SEND and SEMH needs',
          'What kind of setting suits them best',
          'Realistic options: college, training, apprenticeships or work',
          'The support they will need to succeed there',
        ],
      },
    },
  ],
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
  assessment: 'About the assessment',
};
