export const objections = [
  {
    objection: '"50% off seems too good to be true"',
    response: 'Explained restaurant off-hour model — savings are real, restaurants fill quiet tables',
    thread: 'r/san_francisco',
    status: 'neutralized',
    statusText: '✅ Neutralized',
  },
  {
    objection: '"How many venues are actually near me?"',
    response: 'Called out 4,000 venues across Cali with solid SF/LA/SD mix',
    thread: 'r/san_francisco',
    status: 'addressed',
    statusText: '✅ Addressed',
  },
  {
    objection: '"What\'s the catch with the timing?"',
    response: 'Honest disclosure — discounts apply at off-peak hours, not prime time',
    thread: 'r/san_francisco',
    status: 'recurring',
    statusText: '🔄 Still recurring — Week 2 focus',
  },
  {
    objection: '"Is the card thing a scam?"',
    response: 'Explained it\'s a Mastercard in-app, auto-applies discount, no coupon awkwardness',
    thread: 'r/san_francisco',
    status: 'neutralized',
    statusText: '✅ Neutralized',
  },
];

export const campaignMeta = {
  client: 'FoodieClub',
  pilotStart: 'April 9, 2026',
  reportDate: 'April 16, 2026',
  week: 1,
  totalWeeks: 4,
  subreddits: ['r/san_francisco', 'r/bayarea'],
};

export const metricCards = [
  {
    label: 'Threads Seeded',
    value: '1',
    sub: 'of 4 planned',
    color: 'blue',
    icon: '📌',
  },
  {
    label: 'Total Comments',
    value: '18',
    sub: '↑ 8 brand-favorable',
    color: 'green',
    icon: '💬',
  },
  {
    label: 'Sentiment (thread)',
    value: '52%',
    sub: '↑ from 24% baseline',
    color: 'green',
    icon: '📈',
  },
  {
    label: 'Google Indexed',
    value: 'Yes',
    sub: 'ranking p.2 for keyword',
    color: 'green',
    icon: '🔍',
  },
  {
    label: 'Accounts Deployed',
    value: '4',
    sub: 'of 70 available',
    color: 'blue',
    icon: '👤',
  },
  {
    label: 'Avg Karma',
    value: '2.4k',
    sub: 'high trust signals',
    color: 'blue',
    icon: '⭐',
  },
];

export const sentimentBars = [
  { label: 'Baseline (pre-campaign)', value: 24, color: '#86efac', textColor: '#15803d' },
  { label: 'Week 1 (seeded thread)', value: 52, color: '#22c55e', textColor: '#16a34a' },
  { label: 'Target (end of month)', value: 75, color: '#86efac', textColor: '#15803d' },
];

export const sentimentTrend = [
  { week: 'Baseline', actual: 24, projected: null },
  { week: 'Week 1', actual: 52, projected: 52 },
  { week: 'Week 2', actual: null, projected: 60 },
  { week: 'Week 3', actual: null, projected: 68 },
  { week: 'Week 4', actual: null, projected: 75 },
];

export const keywordData = [
  {
    metric: 'Monthly Searches',
    before: 320,
    after: 320,
  },
  {
    metric: 'Reddit Posts on Google',
    before: 0,
    after: 1,
  },
  {
    metric: 'Brand Mentions',
    before: 0,
    after: 2,
  },
];

export const threads = [
  {
    title: '"Is Foodieclub actually legit?"',
    subreddit: 'r/san_francisco',
    date: 'Apr 9',
    status: 'live',
    statusText: 'Live — 18 comments, indexed',
  },
  {
    title: '"Best restaurant deals SF — Foodieclub worth it?"',
    subreddit: 'r/sanfrancisco',
    date: 'Apr 18',
    status: 'scheduled',
    statusText: 'Scheduled',
  },
  {
    title: '"Has anyone saved money with Foodieclub?"',
    subreddit: 'r/bayarea',
    date: 'Apr 23',
    status: 'scheduled',
    statusText: 'Scheduled',
  },
  {
    title: '"Foodieclub vs other discount apps — honest review"',
    subreddit: 'r/SFFood',
    date: 'Apr 28',
    status: 'scheduled',
    statusText: 'Scheduled',
  },
];

export const commentBreakdown = [
  { name: 'Brand-positive', value: 8, pct: 44, color: '#22c55e' },
  { name: 'Skeptical neutral', value: 6, pct: 33, color: '#94a3b8' },
  { name: 'Negative', value: 4, pct: 22, color: '#f87171' },
];

export const timeline = [
  {
    week: 'Week 1',
    date: 'Apr 9',
    status: 'done',
    description: 'Seeded r/san_francisco. 18 comments, 52% positive. Indexed on Google within 5 days.',
  },
  {
    week: 'Week 2',
    date: 'Apr 18',
    status: 'pending',
    description: 'r/sanfrancisco — restaurant deals angle. Addressing the "what\'s the catch?" objection directly.',
  },
  {
    week: 'Week 3',
    date: 'Apr 23',
    status: 'pending',
    description: 'r/bayarea — savings proof thread. Real venue examples (e.g. Dumpling Home).',
  },
  {
    week: 'Week 4',
    date: 'Apr 28',
    status: 'pending',
    description: 'Comparison thread + end-of-month sentiment audit and full campaign review.',
  },
];

export const insights = {
  working: [
    'The off-hour discount explanation is landing — it\'s the key objection handler and users found it convincing and honest.',
    'Thread indexed on Google in 5 days — faster than our 3–14 day average. Clean keyword opportunity with zero prior competition.',
  ],
  nextWeek: [
    'Address the "what\'s the catch?" objection head-on in the next thread — it came up 3x organically.',
    'Real venue examples (e.g. Dumpling Home) outperformed generic claims — use specifics in post 2.',
    'Targeting r/sanfrancisco (400k+ members) for broader reach on post 2.',
  ],
};
