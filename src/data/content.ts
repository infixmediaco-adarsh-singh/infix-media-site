export const SERVICES = [
  { id: 'branding', name: 'Brand Strategy', icon: 'Target', blurb: 'Positioning, naming, identity systems that stick.', tags: ['Positioning', 'Identity', 'Guidelines'] },
  { id: 'video', name: 'Video Production', icon: 'Clapperboard', blurb: 'Ads, brand films and reels shot to stop thumbs.', tags: ['TVC', 'Reels', 'Editing'] },
  { id: 'social', name: 'Content Creation', icon: 'Share2', blurb: 'Always-on content engines that grow real audiences.', tags: ['Content', 'Community', 'Reporting'] },
  { id: 'ads', name: 'Performance Ads', icon: 'Rocket', blurb: 'Meta + Google spends managed to profitable ROAS.', tags: ['Meta', 'Google', 'Funnels'] },
  { id: 'web', name: 'Web & App Design', icon: 'MonitorSmartphone', blurb: 'Sites and apps engineered to convert, not just impress.', tags: ['UX', 'Development', 'SEO'] },
  { id: 'influencer', name: 'Influencer Campaigns', icon: 'Users', blurb: 'Creator matchmaking with tracked, honest reach.', tags: ['Casting', 'Briefs', 'Analytics'] },
  { id: 'photography', name: 'Photography', icon: 'Camera', blurb: 'Product, lifestyle and team shoots with pro retouch.', tags: ['Product', 'Lifestyle', 'Retouch'] },
  { id: 'motion', name: 'Motion Graphics', icon: 'Sparkles', blurb: 'Logo stings, explainers and kinetic type that pop.', tags: ['2D/3D', 'Explainers', 'Stings'] },
] as const;


export const PROJECTS = [
  {
    id: 'fitness-gadh',
    title: 'FITNESS-GADH — Launch Campaign',
    category: 'Video',
    year: '2025',
    image: 'public/images/whatsapp-image-2025-09-10-at-11.53.37-am-mp84GQ5zRgsWP2jD-2.jpeg.avif',
    result: '3.1M views · 3.4x signups',
    problem: 'A strong product with zero launch noise. Nova needed a debut that felt bigger than their budget.',
    solution: 'A 3-film launch series plus a 30-day reels engine. Founder-led storytelling, cut for shorts first.',
    results: [
      { value: 2.1, suffix: 'M', label: 'Organic views in 30 days' },
      { value: 3.4, suffix: 'x', label: 'Signup conversion lift' },
      { value: 42, suffix: 'k', label: 'New followers added' },
    ],
  },
  {
    id: 'Sheetal Aroma',
    title: 'Manch Classes',
    category: 'Branding',
    year: '2025',
    image: 'public/images/Screenshot 2026-12-19 at 7.25.07 PM.png',
    result: 'Shelf presence in 400+ stores',
    problem: 'A beloved local brand fading into the shelf. Packaging and voice looked like everyone else.',
    solution: 'New identity, packaging system and art-directed photography built around the ritual, not the bottle.',
    results: [
      { value: 400, suffix: '+', label: 'Stores stocking post-rebrand' },
      { value: 68, suffix: '%', label: 'Recall lift in blind tests' },
      { value: 2.2, suffix: 'x', label: 'D2C revenue in 2 quarters' },
    ],
  },
  {
    id: 'evo-fox',
    title: 'Anand Coaching Classes',
    category: 'Social',
    year: '2024',
    image: 'public/images/Unknown-120.png',
    result: '₹4.2 ROAS at 3x scale',
    problem: 'Ad spend was caspped by creative fatigue. One decent ad carried the entire account.',
    solution: 'A modular creative system: 40+ variations a month, always-on testing, landing pages rebuilt for speed.',
    results: [
      { value: 4.2, suffix: 'x', label: 'Return on ad spend' },
      { value: 310, suffix: '%', label: 'Spend scaled profitably' },
      { value: 19, suffix: '%', label: 'Landing page CVR' },
    ],
  },
  {
    id: 'CV',
    title: 'Mini-Milestone',
    category: 'Web',
    year: '2024',
    image: 'public/images/Unknown-118.png',
    result: '1.9s load · +55% demos',
    problem: 'A great product hidden behind a slow, confusing website with a 0.8% demo rate.',
    solution: 'Story-first rebuild: new narrative, interactive product tours, and a 90+ Lighthouse redesign.',
    results: [
      { value: 55, suffix: '%', label: 'More demo bookings' },
      { value: 1.9, suffix: 's', label: 'Average page load' },
      { value: 96, suffix: '', label: 'Lighthouse score' },
    ],
  },
  {
    id: 'AstroShree',
    title: 'Brew & Co — Social Growth',
    category: 'Social',
    year: '2024',
    image: 'https://images.pexels.com/photos/6322358/pexels-photo-6322358.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    result: '0 → 84k in 6 months',
    problem: 'Great café, invisible online. 900 followers and a feed of blurry phone shots.',
    solution: 'Monthly shoot days, a recognisable visual world, and collabs with city food creators.',
    results: [
      { value: 84, suffix: 'k', label: 'Followers in 6 months' },
      { value: 5.7, suffix: '%', label: 'Average engagement' },
      { value: 3, suffix: 'x', label: 'Weekend footfall' },
    ],
  },
  {
    id: 'Mini-Milestone',
    title: 'Pulse Wear — Creator Launch',
    category: 'Video',
    year: '2023',
    image: 'https://images.pexels.com/photos/8799984/pexels-photo-8799984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    result: 'Sold out drop in 72 hours',
    problem: 'A new activewear label with no audience launching against giants.',
    solution: '22 creators seeded with a bold launch film, drop-day livestream and retargeting funnel.',
    results: [
      { value: 72, suffix: 'h', label: 'To sell out drop one' },
      { value: 1.4, suffix: 'M', label: 'Campaign reach' },
      { value: 12, suffix: 'k', label: 'Waitlist before launch' },
    ],
  },
] as const;

export const TESTIMONIALS = [
  {
    name: 'Prosperity pathways',
    role: 'Founder, Nova Fitness',
    photo: 'https://images.pexels.com/photos/28446973/pexels-photo-28446973.jpeg?auto=compress&cs=tinysrgb&w=160&h=160',
    rating: 5,
    quote: 'Infix turned our launch into a moment. 2.1M views was the metric, but the brand love is what keeps paying back.',
  },
  {
    name: 'Munch Classes',
    role: 'CMO, Aroma Ritual',
    photo: 'https://images.pexels.com/photos/38197025/pexels-photo-38197025.jpeg?auto=compress&cs=tinysrgb&w=160&h=160',
    rating: 5,
    quote: 'They treated our brand like their own product. Every review call came with data, not opinions.',
  },
  {
    name: 'Anand Classes',
    role: 'CEO, Kite Fintech',
    photo: 'public/images/Unknown-120.png',
    rating: 5,
    quote: 'Most agencies send decks. Infix sends dashboards. ROAS tripled and we finally scaled spend without fear.',
  },
  {
    name: 'Mahavir Sarres',
    role: 'VP Marketing, Atlas SaaS',
    photo: 'https://images.pexels.com/photos/31869537/pexels-photo-31869537.jpeg?auto=compress&cs=tinysrgb&w=160&h=160',
    rating: 5,
    quote: 'The new site pays for itself weekly. Demo bookings up 55% and the team still answers messages same-day.',
  },
  {
    name: 'Rai Fitness',
    role: 'Owner, Brew & Co',
    photo: 'https://images.pexels.com/photos/36623225/pexels-photo-36623225.jpeg?auto=compress&cs=tinysrgb&w=160&h=160',
    rating: 5,
    quote: 'We went from invisible to fully booked weekends. They think like owners, not vendors.',
  },
] as const;

export const CLIENTS = ['FITNESS-GADH', 'SHEETAL AROMA', 'PROPOWER ENERGIES', 'CV', 'ASTROSHREE', 'MINI-MILESTONE', 'MANCH CLASSES', 'ANAND CLASSES'] as const;

export const PROCESS_STEPS = [
  { id: 'discover', title: 'Discover', desc: 'We dig into your market, customers and numbers. No assumptions — just evidence about what will actually move.' },
  { id: 'strategize', title: 'Strategize', desc: 'A sharp plan with priorities, channels and a budget that respects your stage. You approve every bet before we place it.' },
  { id: 'create', title: 'Create', desc: 'Scripts, shoots, designs, builds. Senior hands only — the people who pitched are the people who deliver.' },
  { id: 'launch', title: 'Launch', desc: 'Structured rollouts with QA on every asset and pixel. We ship fast and fix faster.' },
  { id: 'scale', title: 'Scale', desc: 'We double down on what the data proves, kill what it does not, and report in plain language every week.' },
] as const;

export const WHY_INFIX = [
  { icon: 'Palette', title: 'Creative-first', desc: 'Ideas win attention, budgets do not. Every campaign starts with craft, not spreadsheets.' },
  { icon: 'BarChart3', title: 'Data-driven', desc: 'Every decision ships with a metric attached. If it cannot be measured, we question it.' },
  { icon: 'FileText', title: 'Transparent reporting', desc: 'Live dashboards and weekly plain-English summaries. You always know where the money went.' },
  { icon: 'UserCheck', title: 'Dedicated team', desc: 'A senior pod per client: strategist, creative lead and growth manager. No juniors learning on your budget.' },
  { icon: 'Zap', title: 'Fast turnaround', desc: 'First concepts in 7 days, campaigns live in 21. Speed is our compounding advantage.' },
] as const;

export const BLOG_POSTS = [
  { id: 'shorts-first', title: 'Shorts-first: why we cut for 9:16 before anything else', category: 'Video', date: 'Nov 2025', read: '6 min', excerpt: 'The vertical crop is not a constraint, it is a discipline. Here is how it changes scripts, shots and budgets.' },
  { id: 'rebrand-timing', title: 'Rebrand timing: the 5 signals it is actually time', category: 'Branding', date: 'Oct 2025', read: '8 min', excerpt: 'Too early and you waste equity. Too late and you pay for it in discounting. Read the signals instead.' },
  { id: 'roas-truth', title: 'Your ROAS is lying to you (and what to track instead)', category: 'Ads', date: 'Oct 2025', read: '7 min', excerpt: 'Platform-reported ROAS flatters everyone. Here is the measurement stack we trust.' },
  { id: 'creator-casting', title: 'Creator casting: follower count is the worst filter', category: 'Influencer', date: 'Sep 2025', read: '5 min', excerpt: 'How we pick creators on save-rate and comment quality — and why it beats reach every time.' },
  { id: 'landing-speed', title: 'Landing pages: 400ms of speed is worth 8% of conversion', category: 'Web', date: 'Sep 2025', read: '9 min', excerpt: 'We rebuilt 40 landing pages and measured everything. The speed-to-conversion curve is brutal.' },
  { id: 'retention-creatives', title: 'The retention edit: keeping watchers past second 3', category: 'Video', date: 'Aug 2025', read: '6 min', excerpt: 'Frame one is a promise. Our 12 rules for edits that hold attention past the scroll cliff.' },
] as const;

export const TEAM = [
  { name: 'Adarsh Singh', role: 'Founder ', photo: 'public/images/Unknown-122.png', bio: 'Leads the company’s vision, strategic direction, growth, and overall business development.' },
  { name: 'Nishad Arondkar', role: 'Client Acquisition Executive', photo: '/images/Unknown-117.png', bio: 'Generates leads, pitches services, and acquires new clients for Infix Media..' },
  { name: 'Shravan Panchal', role: 'Content Strategist', photo: 'public/images/team-member-1.webp', bio: 'Develops creative content strategies, researches trends, and drives brand engagement through impactful storytelling.' },
  { name: 'Ravi Jaisawl', role: 'Growth Lead', photo: 'public/images/Unknown-124.png', bio: '₹40M+ in ad spend managed. Speaks fluent ROAS and LTV.' },
  { name: 'Aditya Nishad', role: 'META ADS SPECIALIST', photo: 'public/images/Unknown-113.png', bio: 'Plans, executes, and optimises Meta advertising campaigns to maximise reach, engagement, and conversions..' },
  { name: 'Deepak Menariya', role: 'Video Production Manager', photo: 'public/images/team-member-2.webp', bio: 'Oversees video production, creative execution, shoot coordination, and editing quality.' },
] as const;

export const MILESTONES = [
  { year: '2019', title: 'Two people, one desk', desc: 'Founded in a Bengaluru co-working space with a borrowed camera and a lot of conviction.' },
  { year: '2020', title: 'First viral hit', desc: 'A lockdown campaign for a local brand pulled 1.2M views and changed our trajectory overnight.' },
  { year: '2021', title: 'Video division opens', desc: 'Full in-house production: directors, editors and a 2,000 sq ft studio.' },
  { year: '2022', title: '50th client', desc: 'Crossed 50 active brands across D2C, fintech, hospitality and SaaS.' },
  { year: '2023', title: 'Growth team launches', desc: 'Performance marketing brought in-house. ROAS accountability becomes our norm.' },
  { year: '2024', title: '12M+ reach milestone', desc: 'Cumulative campaign reach crossed twelve million across platforms.' },
  { year: '2025', title: 'Full-stack creative', desc: 'Strategy to production to performance under one roof. 18 specialists and counting.' },
] as const;

export const CONTACT = {
  email: 'infixmedia.co@gmail.com',
  phone: '+91 98765 43210',
  whatsapp: '919322580562',
  address: 'Office No. 201, Mbaria Estate, 2nd Floor',
  hours: 'Mon–Sat, 10:00–19:00 IST',
} as const;
