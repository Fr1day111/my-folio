export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const stats = [
  { value: '2+', label: 'Years shipping apps' },
  { value: '5', label: 'Mobile products' },
  { value: 'iOS + Android', label: 'Release support' },
];

export const experience = [
  {
    role: 'Flutter Developer',
    company: 'The Algorithm Squad',
    duration: '2023 - Present',
    link: 'https://algorithmsquad.com/',
    bullets: [
      'Build and maintain production Flutter apps for Android and iOS with designers, backend developers, and product owners.',
      'Translate requirements into clean user flows, reusable widgets, and maintainable feature modules.',
      'Integrate Supabase, Firebase, REST APIs, authentication, storage, subscriptions, analytics, notifications, maps, and audio playback.',
      'Improve navigation, loading states, performance, release testing, and platform-specific debugging.',
    ],
  },
  {
    role: 'Flutter Developer',
    company: 'Flutter Motion',
    duration: 'April 2024 - Present',
    label: 'Freelance',
    bullets: [
      'Build clean, responsive, production-ready UI for client Android and iOS apps.',
      'Develop reusable Flutter widgets, feature screens, and app flows from product requirements and client feedback.',
      'Support API integrations, Firebase and Supabase services, authentication, notifications, debugging, UI polish, and release preparation.',
    ],
  },
];

export const projects = [
  {
    title: 'MindTok',
    subtitle: 'Emotional Fitness',
    description:
      'Guided meditations, breathing flows, affirmations, journaling, reminders, progress, subscriptions, notifications, and Supabase-backed Android/iOS releases.',
    image: '/mindtok_logo.png',
    meta: 'Wellness app',
    tags: ['Flutter', 'Riverpod', 'Supabase', 'Subscriptions'],
    links: [
      { platform: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.mindtok.app&hl=en' },
      { platform: 'App Store', url: 'https://apps.apple.com/np/app/mindtok-emotional-fitness/id6749673041' },
    ],
  },
  {
    title: 'Jiona',
    subtitle: 'Social Media AI Agent',
    description:
      'Business profiling flows, AI content ideas, trend and strategy screens, scheduling, subscriptions, analytics events, and performance-focused UI improvements.',
    image: '/transformtheday_logo.png',
    meta: 'AI productivity',
    tags: ['Flutter', 'Riverpod', 'Supabase', 'Analytics'],
    links: [
      { platform: 'Play Store', url: 'https://play.google.com/store/apps/details?id=transform.the.day&hl=en' },
      { platform: 'App Store', url: 'https://apps.apple.com/np/app/jiona-social-media-ai-agent/id6599848959' },
    ],
  },
  {
    title: 'BOIA STORIES',
    subtitle: 'Creator Design Tools',
    description:
      'Photo and video design tools for social templates, reels, captions, stickers, fonts, exports, AI-assisted creative tools, and media-heavy Flutter flows.',
    image: '/bioa_logo.png',
    meta: 'Creator tools',
    tags: ['Flutter', 'Riverpod', 'Media', 'iOS'],
    links: [{ platform: 'App Store', url: 'https://apps.apple.com/np/app/boia-stories/id6450309212' }],
  },
  {
    title: 'SeifGuard',
    subtitle: 'Digital Safety',
    description:
      'App and website blocking, usage history, lucidity checks, guardian mode, Android permission flows, onboarding, and Play Store release stability.',
    image: '/seif_logo.png',
    meta: 'Digital safety',
    tags: ['Flutter', 'Firebase', 'Android', 'Usage Stats'],
    links: [{ platform: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.seifguard.app&hl=en' }],
  },
  {
    title: 'Hikey',
    subtitle: 'Outdoor Hiking Companion',
    description:
      'Trip planning, Google Maps integration, real-time location tracking, Firebase authentication, notifications, and group coordination features.',
    image: '',
    meta: 'Location app',
    tags: ['Flutter', 'Firebase', 'Google Maps', 'Location'],
    links: [],
  },
];

export const education = [
  {
    degree: "Bachelor's in Computer Engineering",
    school: 'Nepal College of Information Technology (NCIT), Lalitpur',
  },
  {
    degree: '+2 Science',
    school: 'Canvas International College, Kathmandu',
  },
];
