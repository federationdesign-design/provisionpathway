// All /services copy lives here so wording can be changed without touching
// layout. Taken from the business plan, pages 3 and 5 to 8, with every price,
// charge and pre-launch reference left out (v2 brief, sections 5 and 7).
// Pathway Mentoring is the lead service and comes first.

export type ServiceList = {
  heading: string;
  /** Plain sentence above the list, where the plan has one. */
  lead?: string;
  ordered?: boolean;
  /** An ordered item may open with a bold term, as the plan's journey does. */
  items: { term?: string; body: string }[];
};

export type Service = {
  id: string;
  name: string;
  tagline: string;
  /** Short description for the card at the top of the page (plan, page 5). */
  summary: string;
  aim: string;
  howItWorks: string[];
  lists: ServiceList[];
  /** Further headed paragraphs, after the lists. */
  notes: { heading: string; body: string }[];
  /** Standalone statement, set apart beneath the lists. */
  disclaimer?: string;
};

export const servicesIntro = {
  headline: 'Our services',
  paragraphs: [
    'Every young person is different, so they won’t all follow the same route.',
    'Every young person starts with a free, no-obligation 20-minute call with them and their family. If we’re not the right fit, we’ll help point them towards support that is.',
    'From there, they will build trust and routine through Pathway Mentoring, gain real workplace experience through Pathway Destination Coaching, or get a clear written plan through the Pathway Assessment.',
  ],
};

export const servicesLabels = {
  cardsHeading: 'Three services',
  cardLink: 'Read more',
  aim: 'The aim',
  howItWorks: 'How it works',
};

export const services: Service[] = [
  {
    id: 'mentoring',
    name: 'Pathway Mentoring',
    // The plan names the Mentoring Lead here; role only, as MENTORING_LEAD_NAMING.
    tagline: 'Designed by our Mentoring Lead, who brings 16 years’ experience working with young people.',
    summary:
      'Outreach mentoring: one-to-one, face-to-face support that helps young people reconnect with education, their community and themselves. Includes education support, with practical English and maths built around everyday life.',
    aim: 'Pathway Mentoring re-engages young people who have become disconnected from education, their community or themselves. Through personal, practical experiences, we break down barriers, build confidence and help young people see their own potential, whatever their background.',
    howItWorks: [
      'Outreach mentoring: every session is face to face, lasts 3 hours and is built around the young person, in the community, at sports facilities or community centres. One to three sessions a week, with at least 12 weeks before a formal review of progress and next steps. Longer-term support is available.',
    ],
    lists: [
      {
        heading: 'What we do',
        items: [
          { body: 'Life skills, cooking and budgeting' },
          { body: 'Education support: practical English and maths' },
          { body: 'Sport and physical activity' },
          { body: 'Community projects and volunteering' },
          { body: 'Confidence and self-esteem' },
          { body: 'Managing emotions and communication' },
          { body: 'Employability and preparing for adulthood' },
          { body: 'Returning to education' },
          { body: 'Staying safe from exploitation and crime' },
        ],
      },
      {
        heading: 'Who it’s for',
        lead: 'Post-16 young people who are disengaged from education or at risk of becoming NEET, including those who:',
        items: [
          { body: 'Have SEND or social, emotional and mental health needs' },
          { body: 'Experience anxiety or difficulty attending education' },
          { body: 'Are at risk of exclusion, exploitation or gang involvement' },
          { body: 'Have experienced trauma or adverse childhood experiences' },
          { body: 'Need help moving into education, work or adulthood' },
        ],
      },
    ],
    notes: [],
  },
  {
    id: 'coaching',
    name: 'Pathway Destination Coaching',
    tagline: 'It’s tough getting a job. Experience on your CV makes you stand out.',
    summary:
      '8 weekly sessions of bespoke, low-pressure work experience, 2 to 3 hours each. A coach goes with the young person into real local workplaces, helps them build their CV, and steps back as their confidence grows. Includes a written Pathway Report, a certificate and, where the employer agrees, a reference.',
    aim: 'Employers want experience, but young people can’t get experience without a job. Pathway Destination Coaching breaks that cycle with real, valuable work experience in local workplaces, and a coach who goes with them.',
    howItWorks: [
      '8 weekly sessions of 2 to 3 hours (up to 24 hours in total). Each young person gets a bespoke plan built around their interests. Placements start low-pressure and build up as their comfort grows.',
    ],
    lists: [
      {
        heading: 'The journey',
        ordered: true,
        items: [
          { term: 'Plan.', body: 'We learn the young person’s interests and strengths and build a bespoke plan.' },
          { term: 'Match.', body: 'We arrange diverse placements that are truly valuable to them, not just whatever is easiest to find.' },
          { term: 'Prepare.', body: 'What to expect, what to wear, what to ask.' },
          { term: 'Go together.', body: 'The coach goes with them, then steps back as their independence grows.' },
          { term: 'Review.', body: 'A midway check on how it’s going.' },
          { term: 'Next step.', body: 'We help them choose an area to pursue and get into it.' },
        ],
      },
      {
        heading: 'What the young person gets',
        items: [
          { body: 'Real experience, and help to build their CV' },
          { body: 'A certificate on completion' },
          { body: 'A reference from the employer, where the employer agrees and the young person has taken part fully' },
          { body: 'A written Pathway Report with clear next steps' },
          { body: 'Growing confidence and independence over the 8 weeks' },
        ],
      },
    ],
    notes: [
      {
        heading: 'If it’s not working',
        // The plan's "at no extra cost" and its closing sentence on standard
        // charges are left out: no reference to charges may appear on the
        // site. See SERVICES_PAGE_CHARGES in PLACEHOLDERS.md.
        body: 'We review every young person’s progress midway. If Pathway Destination Coaching isn’t the right fit yet, we can move them onto Pathway Mentoring for the remaining sessions.',
      },
    ],
  },
  {
    id: 'assessment',
    name: 'Pathway Assessment',
    tagline: 'A clear, written plan for the right next step.',
    summary:
      'A structured look at the young person’s interests, strengths and barriers, built on our post-16 assessment framework. It helps find an education or training setting where they can thrive, with a clear written plan the young person helps to shape. This is an educational assessment, not a diagnostic one. Our qualified SENCO is closely involved.',
    aim: 'To help each young person find an education or training setting where they can thrive. Too many young people end up in the wrong place, and it costs them time, confidence and momentum.',
    howItWorks: [
      'A structured look at the young person’s interests, strengths and barriers, built on our post-16 assessment framework. It ends with a clear written report setting out realistic next steps.',
      // The plan's "Extra meetings are charged separately." is left out, as
      // in ASSESSMENT_EXTRA_MEETINGS.
      'Includes a consultation, a review of existing reports, one assessment session, SENCO input and the report.',
    ],
    lists: [
      {
        heading: 'What it covers',
        items: [
          { body: 'Interests, strengths and what motivates them' },
          { body: 'Barriers to learning, including SEND and SEMH needs' },
          { body: 'What kind of setting suits them best' },
          { body: 'Realistic options: college, training, apprenticeships or work' },
          { body: 'The support they will need to succeed there' },
        ],
      },
      {
        heading: 'What they get',
        items: [
          { body: 'A written plan they help to shape and sign off, so it’s truly theirs' },
          { body: 'Clear, practical recommendations' },
          { body: 'Next steps the family and professionals can act on' },
          { body: 'Specialist SEND input from our qualified SENCO' },
        ],
      },
      {
        heading: 'How our SENCO supports it',
        lead: 'Our qualified SENCO brings strategic SEND leadership across primary, secondary and post-16, including multi-site provision. They can support with:',
        items: [
          { body: 'EHCP drafts, implementation and quality assurance' },
          { body: 'EHCP annual reviews and Assess, Plan, Do, Review (APDR) processes' },
          { body: 'Identifying gaps in a young person’s SEND provision' },
          { body: 'Local authority referrals, consultations and funding requests, including EHCP EOTAS packages' },
          { body: 'Multi-agency safeguarding and risk management' },
        ],
      },
    ],
    notes: [
      {
        heading: 'Who it’s for',
        body: 'Families, schools and colleges who want a clear, independent plan for a young person, whether or not they go on to use our other services.',
      },
    ],
    // Required on this service (v2 brief, section 6).
    disclaimer:
      'This is an educational pathway assessment. It is not a diagnostic, psychological or Educational Psychologist assessment.',
  },
];

export const servicesMeta = {
  title: 'Our services | The Provision Pathway',
  description:
    'Pathway Mentoring, Pathway Destination Coaching and the Pathway Assessment: one to one, face to face support for post-16 young people in Warwickshire and Coventry.',
};
