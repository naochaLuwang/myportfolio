// Shared project data — used by both the timeline and the detail page.
// Add screenshot paths once you have real screenshots.
// `screenshot` can be a URL or an imported local asset path.

export const projects = [
  {
    id: 'e-commerce-architecture',
    title: 'E-Commerce Architecture',
    year: '2024',
    category: 'Full-Stack',
    summary: 'A scalable digital storefront with real-time inventory sync, 3D product previews, and a seamless checkout experience.',
    description: `Built a production-ready e-commerce platform from the ground up. The architecture focuses on performance — code-split routes, optimistic UI updates, and edge-cached API responses. The 3D product viewer renders GLB models at 60fps using React Three Fiber. The backend is a serverless Node.js API on Vercel with Supabase as the primary database.`,
    tech: ['Next.js', 'Three.js', 'TailwindCSS', 'Supabase', 'Node.js', 'Vercel'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    screenshot: null, // replace with your actual screenshot URL / import
    color: '#1a1a2e',
    accent: '#4a9eff',
  },
  {
    id: 'healthcare-ai-portal',
    title: 'Healthcare AI Portal',
    year: '2024',
    category: 'Full-Stack · AI',
    summary: 'An intuitive patient dashboard with automated booking and AI-driven symptom analysis with robust security.',
    description: `Designed and built a healthcare SaaS platform for a diagnostic clinic chain. Patients can book tests, track results, and get preliminary AI-based symptom guidance. The system uses a Python ML model served via FastAPI, with a React frontend and a PostgreSQL database with row-level security for HIPAA compliance.`,
    tech: ['React', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    screenshot: null,
    color: '#0d1f1a',
    accent: '#4affa0',
  },
  {
    id: 'financial-analytics',
    title: 'Financial Analytics',
    year: '2023',
    category: 'Data · Real-time',
    summary: 'A real-time data-visualization platform for portfolio management with sub-second latency updates.',
    description: `Built a live financial analytics dashboard that renders high-frequency market data using D3.js. WebSocket streams feed the data pipeline, with Redis for pub/sub and caching. The UI updates at up to 30fps without blocking the main thread thanks to a Web Worker-based data transformer. The chart library is fully custom — no off-the-shelf wrappers.`,
    tech: ['React', 'D3.js', 'WebSocket', 'Redis', 'Node.js', 'Web Workers'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    screenshot: null,
    color: '#1f1500',
    accent: '#ffcc4a',
  },
];
