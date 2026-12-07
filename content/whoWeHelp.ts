// All /who-we-help copy lives here so wording can be changed without touching
// layout. Taken from the business plan: page 6, "Who It's For" and "Common
// Barriers", and page 9, the young person profile.

export const whoWeHelpIntro = {
  headline: 'Who we help',
  paragraphs: [
    'Post-16 young people who are disengaged from education or at risk of becoming NEET.',
  ],
};

export const whoItsFor = {
  heading: 'Who it’s for',
  lead: 'Post-16 young people who are disengaged from education or at risk of becoming NEET, including those who:',
  items: [
    'Have SEND or social, emotional and mental health needs',
    'Experience anxiety or difficulty attending education',
    'Are at risk of exclusion, exploitation or gang involvement',
    'Have experienced trauma or adverse childhood experiences',
    'Need help moving into education, work or adulthood',
  ],
};

export const commonBarriers = {
  heading: 'Common barriers',
  paragraphs: [
    'Low confidence, a lack of trust in adults, negative experiences of education, unmet needs, social isolation, difficult home circumstances and negative peer influence.',
    'We see behaviour as a form of communication. Understanding what drives it is key to helping.',
  ],
};

// The plan marks this profile as not a real person, and the page must say so
// (v2 brief, section 6). The label is part of the record, not optional.
export const profile = {
  heading: 'Young person profile',
  notice: 'An example of the type of young person we support (not a real person).',
  name: '“Alfie”, 17',
  details: ['Leamington Spa', 'Left school after Year 11'],
  body: 'Alfie is bright but completely disengaged. He spends most days at home, isn’t interested in work or study, and hasn’t thought about how he might earn money in the future. He isn’t comfortable even planning a journey from A to B on his own. If getting to a new place feels out of reach, so does everything else that comes with work: arriving on time, organising his week, knowing what to wear, speaking to a manager, or calling in if something goes wrong.',
  groups: [
    {
      heading: 'Goals',
      items: [
        'None yet: not interested in work or study',
        'Hasn’t thought about earning money',
        'Our first goal: find what sparks his interest',
      ],
    },
    {
      heading: 'Challenges',
      items: [
        'Anxiety about new places',
        'Can’t yet plan travel on his own',
        'Bad experience of school',
        'No work experience',
      ],
    },
    { heading: 'Interests', items: ['Gaming', 'Football', 'Fixing things'] },
    {
      heading: 'Puts him off',
      items: ['Big classrooms', 'Forms and phone calls', 'Going somewhere new alone'],
    },
    {
      heading: 'What helps',
      items: ['Someone to go with him', 'Small steps', 'Being treated as an adult'],
    },
  ],
  route: {
    heading: 'Pathway route',
    items: [
      'Pathway Mentoring to build confidence and independence, including practising journeys together',
      'Pathway Destination Coaching',
      'A next step he chooses for himself',
    ],
  },
};

export const whoWeHelpMeta = {
  title: 'Who we help | The Provision Pathway',
  description: whoWeHelpIntro.paragraphs[0],
};
