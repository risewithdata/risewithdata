export const companyLogos = [
  'Microsoft', 'Google', 'Amazon', 'Deloitte', 'PwC',
  'Accenture', 'KPMG', 'IBM', 'JPMorgan', 'Nike',
  'Salesforce', 'Adobe',
];

export const featuredPrograms = [
  {
    title: 'Data Analyst Fellowship',
    slug: 'power-bi-data-analyst-fellowship',
    format: 'Live Online',
    duration: '7 weeks',
    startDate: 'Rolling cohorts',
    level: 'Beginner – Intermediate',
    rating: 4.9,
    enrollments: '3,400+ enrolled',
    price: '$1,297',
    badge: 'Most Popular',
    desc: 'Master Power BI reports, DAX, and data modeling through live instruction and real-world projects.',
  },
  {
    title: 'November Cohort',
    slug: 'cohort-washington',
    format: 'Live Online',
    duration: '7 weeks',
    startDate: 'December 5, 2026',
    level: 'Beginner – Intermediate',
    rating: 4.9,
    enrollments: '20 seats available',
    price: '$1,297',
    badge: 'Starts December 5th',
    desc: 'November cohort of the Power BI fellowship. Intensive, cohort-based, with twice-weekly live sessions.',
  },
  {
    title: 'Cohort Lincoln',
    slug: 'cohort-lincoln',
    format: 'Live Online',
    duration: '7 weeks',
    startDate: 'September 5, 2026',
    level: 'Beginner – Intermediate',
    rating: 4.9,
    enrollments: '20 seats available',
    price: '$1,297',
    badge: 'Starts Sep 5',
    desc: 'Fall cohort of the Power BI fellowship. Build your analytics portfolio in a structured group setting.',
  },
];

export const journeySteps = [
  {
    step: '01',
    title: 'Apply & Get Accepted',
    description: 'For Starter track — fill out a short application. We\'ll let you know the result within 2-3 days. For other tracks — pay now and get instant confirmation.',
    icon: '📋',
    cta: 'Apply Now',
  },
  {
    step: '02',
    title: 'Learn with Live Instruction',
    description: 'Join twice-weekly live sessions with industry experts. Work on real datasets and get feedback every week.',
    icon: '🎯',
    cta: 'View Curriculum',
  },
  {
    step: '03',
    title: 'Launch Your Data Career',
    description: 'Graduate with 3 portfolio projects, a verified certificate, and career coaching.',
    icon: '🚀',
    cta: 'See Outcomes',
  },
];

export const testimonials = [
  {
    quote: 'I went from using basic Excel to building executive Power BI reports used by our entire C-suite. The live sessions and instructor feedback made all the difference.',
    name: 'Jordan Kim',
    role: 'Data Analyst',
    company: 'Google',
    outcome: 'Promoted within 3 months',
    avatar: 'JK',
  },
  {
    quote: 'Zero Power BI experience before this fellowship. Eight weeks later I had 5 production reports in my portfolio and a job offer from Accenture.',
    name: 'Darius Thompson',
    role: 'Senior Data Analyst',
    company: 'Accenture',
    outcome: 'Hired in under 60 days',
    avatar: 'DT',
  },
  {
    quote: 'The cohort format kept me accountable. Having real peers and live instructors was nothing like watching recorded videos. My salary jumped 42% after completing.',
    name: 'Sofia Reyes',
    role: 'BI Analyst',
    company: 'Nike',
    outcome: '42% salary increase',
    avatar: 'SR',
  },
  {
    quote: 'I was a business analyst who had never touched Power BI. After the fellowship I lead the analytics function for my entire department.',
    name: 'Priya Shah',
    role: 'Analytics Manager',
    company: 'JPMorgan',
    outcome: 'Moved into leadership role',
    avatar: 'PS',
  },
];

export const instructors = [
  {
    name: 'Ranjana Chowdaiah',
    title: 'Business Intelligence & Analytics Consultant',
    company: 'Xerox (Ex- Deloitte, Ex- Cisco)',
    experience: 'Lead Trainer',
    bio: 'Business Intelligence and Analytics Consultant at Xerox. Brings real-world enterprise BI experience to every live session.',
    social: { twitter: '#', linkedin: '#' },
  },
/*   {
    name: 'Lokesh Penugonda',
    title: 'Senior Business Intelligence Analyst',
    company: 'Guest Trainer',
    experience: 'Guest Trainer',
    bio: 'Senior Business Intelligence Analyst with hands-on Power BI expertise. Dedicated to helping students build actionable insights.',
    social: { twitter: '#', linkedin: 'https://www.linkedin.com/in/lokesh-penugonda' },
  }, */
];

export const curriculumModules = [
  {
    title: 'Power BI Foundations',
    lessons: [
      'Connecting to Excel, CSV & SQL sources',
      'Building your first interactive report',
      'Publishing to Power BI Service',
    ],
  },
  {
    title: 'Data Modeling & DAX',
    lessons: [
      'Star schema design & table relationships',
      'DAX calculated columns and measures',
      'Time intelligence: YTD, MoM, rolling averages',
    ],
  },
  {
    title: 'Advanced Visualizations',
    lessons: [
      'Choosing the right chart for your story',
      'Drill-through, bookmarks & dynamic titles',
      'Custom visuals and conditional formatting',
    ],
  },
];

export const communityStats = [
  { label: 'Fellows Trained', value: '3,400+' },
  { label: 'Live Sessions / Year', value: '200+' },
  { label: 'Industry Mentors', value: '45+' },
];

export const pricingPlans = [
  {
    name: 'Self-Paced',
    priceMonthly: '$497',
    priceYearly: '$497',
    description: 'Recorded content with lifetime access',
    perks: [
      'All 8 recorded modules',
      'Datasets & project files',
      'Community Slack access',
      'Fellowship certificate',
    ],
    popular: false,
  },
  {
    name: 'Live Cohort',
    priceMonthly: '$1,297',
    priceYearly: '$1,297',
    description: 'Live instruction with a cohort of 30',
    perks: [
      'Everything in Self-Paced',
      '14 live sessions',
      'Weekly instructor feedback',
      'Capstone project review',
      'Career coaching + resume review',
      'LinkedIn profile optimization',
    ],
    popular: true,
  },
  {
    name: 'Corporate / Team',
    priceMonthly: '$2,997',
    priceYearly: '$2,997',
    description: 'Three seats for your analytics team',
    perks: [
      'Everything in Live Cohort',
      '3 team seats',
      'Private cohort option',
      'Custom dataset track',
      'Team progress dashboard',
      'Priority support',
    ],
    popular: false,
  },
];

export const faqs = [
  {
    question: 'Do I need prior data or Power BI experience?',
    answer:
      'No. The fellowship starts from the ground up. Basic spreadsheet familiarity (Excel or Google Sheets) is helpful but not required. Week 1 covers all the setup and fundamentals.',
  },
  {
    question: 'How many hours per week does this take?',
    answer:
      'Plan for 5–6 hours per week: two live 75-minute sessions plus hands-on project work. All sessions are recorded so you can catch up if you miss one.',
  },
  {
    question: 'What do I get when I finish?',
    answer:
      'A verified RiseWithData Fellowship Certificate, a shareable portfolio of 3 real projects, career coaching, and access to our alumni network.',
  },
  {
    question: 'What tools do I need?',
    answer:
      'Power BI Desktop (free), a Microsoft 365 account (free tier), and access to the provided datasets. All setup is covered step-by-step in Week 1.',
  },
];
