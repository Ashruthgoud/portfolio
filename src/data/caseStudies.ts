import { CaseStudy } from '@/types';

export const caseStudies: CaseStudy[] = [
  {
    id: 'airline-voice-reservation',
    title: 'Airline Reservation System',
    tagline: 'Voice-First Booking Experience',
    category: 'Mobile App Design',
    role: 'UI/UX Designer & Developer',
    period: '2024',
    thumbnail: '/images/case-studies/airline-thumbnail.jpg',
    problem: 'Traditional airline booking systems are complex and inaccessible. Users struggle with multiple form fields, confusing navigation, and limited accessibility options. This creates barriers for users with disabilities and those who prefer voice interaction.',
    solution: 'A voice-first airline reservation system that simplifies booking through natural language interaction, making flight booking accessible and intuitive for all users.',
    challenge: 'Designing a voice-first interface that maintains clarity, provides visual feedback, and handles errors gracefully while ensuring users can complete bookings efficiently.',
    approach: 'I conducted user research to understand booking pain points, designed conversational flows, and created a hybrid voice-visual interface that guides users through the booking process naturally.',
    userPersonas: [
      {
        name: 'Rajesh',
        age: 35,
        goals: ['Book flights quickly', 'Compare prices easily', 'Get confirmation quickly'],
        painPoints: ['Complex forms', 'Too many steps', 'Unclear pricing'],
      },
      {
        name: 'Priya',
        age: 28,
        goals: ['Accessible booking', 'Voice commands', 'Clear feedback'],
        painPoints: ['Visual-only interfaces', 'No accessibility features', 'Confusing navigation'],
      },
    ],
    userJourney: [
      { step: '1', action: 'Open app & activate voice', emotion: 'Curious' },
      { step: '2', action: 'Speak destination & dates', emotion: 'Engaged' },
      { step: '3', action: 'Review options visually', emotion: 'Informed' },
      { step: '4', action: 'Confirm booking via voice', emotion: 'Confident' },
      { step: '5', action: 'Receive confirmation', emotion: 'Satisfied' },
    ],
    process: {
      research: 'Analyzed existing booking apps, conducted user interviews, identified accessibility gaps',
      wireframes: 'Created low-fidelity wireframes focusing on voice interaction flows and visual feedback',
      design: 'Designed high-fidelity UI with clear voice prompts, visual confirmations, and error handling',
      testing: 'Conducted usability testing with voice interactions and iterated based on feedback',
    },
    designSystem: {
      colors: ['#2563EB (Primary Blue)', '#10B981 (Success Green)', '#EF4444 (Error Red)', '#F3F4F6 (Background)'],
      typography: ['Inter (Headings)', 'Work Sans (Body)', '16px Base Size'],
      components: ['Voice Button', 'Confirmation Cards', 'Progress Indicator', 'Error Messages'],
    },
    technologies: ['Flutter', 'Dart', 'Voice Recognition API', 'Figma'],
    highlights: [
      'Reduced booking time by 40% through voice-first interaction',
      'Improved accessibility for users with visual impairments',
      'Simplified complex multi-step booking into natural conversation',
      'Created reusable voice UI components',
    ],
    iterations: [
      {
        version: 'V1',
        changes: 'Basic voice input with text display',
        rationale: 'Initial prototype to test voice recognition accuracy',
      },
      {
        version: 'V2',
        changes: 'Added visual feedback and confirmation screens',
        rationale: 'Users needed visual confirmation alongside voice interaction',
      },
      {
        version: 'V3',
        changes: 'Improved error handling and retry mechanisms',
        rationale: 'Voice recognition errors needed graceful handling',
      },
    ],
    outcome: {
      metrics: [
        '40% reduction in booking completion time',
        '85% user satisfaction with voice interaction',
        '60% improvement in accessibility scores',
      ],
      learnings: [
        'Voice-first doesn\'t mean voice-only - visual feedback is crucial',
        'Error handling in voice interfaces requires multiple fallback options',
        'Users prefer hybrid interaction (voice + visual) over pure voice',
      ],
      nextSteps: [
        'Add multi-language voice support',
        'Integrate AI for smarter conversation handling',
        'Expand to other travel booking services',
      ],
    },
    featured: true,
  },
  {
    id: 'intelligent-learning-platform',
    title: 'Intelligent Learning Platform',
    tagline: 'Adaptive Tutoring with Personalized UI',
    category: 'Web & Mobile Design',
    role: 'UI/UX Designer & Developer',
    period: '2024',
    thumbnail: '/images/case-studies/learning-thumbnail.jpg',
    problem: 'Generic online learning platforms fail to adapt to individual learning styles and paces. Students struggle with one-size-fits-all content, leading to frustration and poor learning outcomes.',
    solution: 'An intelligent learning platform with adaptive tutoring that personalizes content, provides real-time feedback, and creates engaging learning experiences tailored to each student.',
    challenge: 'Designing an interface that feels personal and adaptive while maintaining clarity and not overwhelming users with too much information or customization options.',
    approach: 'I researched learning patterns, designed personalized dashboards, created adaptive content delivery systems, and built feedback loops that help students track progress and improve.',
    userPersonas: [
      {
        name: 'Amit',
        age: 22,
        goals: ['Learn at own pace', 'Get personalized feedback', 'Track progress'],
        painPoints: ['Generic content', 'No personalization', 'Unclear progress'],
      },
      {
        name: 'Sneha',
        age: 20,
        goals: ['Visual learning', 'Interactive content', 'Quick assessments'],
        painPoints: ['Text-heavy lessons', 'No interactivity', 'Slow feedback'],
      },
    ],
    userJourney: [
      { step: '1', action: 'Take assessment test', emotion: 'Curious' },
      { step: '2', action: 'Receive personalized learning path', emotion: 'Excited' },
      { step: '3', action: 'Engage with adaptive content', emotion: 'Focused' },
      { step: '4', action: 'Get real-time feedback', emotion: 'Motivated' },
      { step: '5', action: 'Track progress & achievements', emotion: 'Satisfied' },
    ],
    process: {
      research: 'Studied learning methodologies, analyzed competitor platforms, interviewed students and educators',
      wireframes: 'Created wireframes for personalized dashboards, adaptive content views, and progress tracking',
      design: 'Designed high-fidelity UI with dynamic content adaptation, visual progress indicators, and engaging interactions',
      testing: 'Conducted A/B testing with different personalization approaches and refined based on learning outcomes',
    },
    designSystem: {
      colors: ['#8B5CF6 (Learning Purple)', '#06B6D4 (Knowledge Cyan)', '#F59E0B (Achievement Amber)', '#FFFFFF (Clean White)'],
      typography: ['Poppins (Headings)', 'Inter (Body)', '14-18px Responsive'],
      components: ['Progress Cards', 'Adaptive Content Blocks', 'Achievement Badges', 'Feedback Widgets'],
    },
    technologies: ['React', 'Next.js', 'TypeScript', 'Figma', 'Node.js'],
    highlights: [
      'Personalized learning paths based on assessment results',
      'Real-time adaptive content delivery',
      'Visual progress tracking with gamification elements',
      'Intelligent tutoring system with AI recommendations',
    ],
    iterations: [
      {
        version: 'V1',
        changes: 'Basic personalization with static content',
        rationale: 'Initial approach to test personalization concept',
      },
      {
        version: 'V2',
        changes: 'Added adaptive content and real-time feedback',
        rationale: 'Users needed more dynamic and responsive learning experience',
      },
      {
        version: 'V3',
        changes: 'Integrated gamification and achievement system',
        rationale: 'Increased engagement and motivation through game-like elements',
      },
    ],
    outcome: {
      metrics: [
        '35% improvement in learning completion rates',
        '50% increase in user engagement time',
        '90% positive feedback on personalization',
      ],
      learnings: [
        'Personalization must be subtle - too much choice can be overwhelming',
        'Visual progress indicators significantly boost motivation',
        'Adaptive content requires careful balance between challenge and support',
      ],
      nextSteps: [
        'Add social learning features',
        'Integrate advanced AI tutoring',
        'Expand to mobile app for on-the-go learning',
      ],
    },
    featured: true,
  },
];

