export const heroData = {
  eyebrow: '01 // INTRODUCTION',
  availability: {
    active: true,
    status: 'Open to Quant Dev, Low-Latency C++ & FinTech Roles',
    tag: 'VNIT Nagpur · Remote & Relocation',
  },
  name: 'Raj Patil',
  role: 'Quantitative Developer & Low-Latency Systems Engineer (C++20)',
  headline: {
    prefix: 'Engineering',
    italicAccent: 'Low-Latency',
    suffix: 'Quant & C++ Systems',
  },
  bio: '3rd-year CS & Engineering undergrad at VNIT Nagpur, QuantLib open-source contributor, and former IIT Bombay research intern. I build low-latency trading infrastructure, quantitative pricing engines, and fault-tolerant fintech systems in modern C++20 and Python.',
  ctas: {
    primary: { label: 'Explore Systems & Work', href: '#projects' },
    secondary: { label: 'Get in Touch', href: '#contact' },
    resume: {
      label: 'Resume / CV',
      href: 'https://drive.google.com/file/d/1d71V_rZUBI2MuHhu0q4S1NVfcmOkcG04/view?usp=drive_link',
    },
  },
  socials: [
    { id: 'github', label: 'GitHub', handle: '@RAJ-A58', href: 'https://github.com/RAJ-A58' },
    { id: 'linkedin', label: 'LinkedIn', handle: '/in/rajlalitpatil', href: 'https://linkedin.com/in/rajlalitpatil' },
    { id: 'codolio', label: 'Codolio', handle: 'RAJ-A58', href: 'https://codolio.com/profile/RAJ-A58' },
    { id: 'codeforces', label: 'Codeforces', handle: 'SobelFilter', href: 'https://codeforces.com/profile/SobelFilter' },
    { id: 'medium', label: 'Medium', handle: '@thesobelfilter', href: 'https://medium.com/@thesobelfilter' },
    { id: 'email', label: 'Email', handle: 'rajlpwork18@gmail.com', href: 'mailto:rajlpwork18@gmail.com' },
  ],
  focalCard: {
    badge: 'QUANT & SYSTEMS DOSSIER',
    coordinates: 'Nagpur, India · VNIT Nagpur (Open to Remote & Relocation)',
    focusAreas: [
      {
        title: 'Quantitative Finance & Pricing Systems',
        detail:
          'Yield-curve exponential spline fitting, overnight coupon pricing optimizations, and BiCGStab convergence in QuantLib, plus a C++17 FX Arbitrage Detector modeling real bid/ask spreads and fees.',
      },
      {
        title: 'Low-Latency C++20 & Execution Engines',
        detail:
          'Continuous Double Auction (CDA) order matching engine, lock-free SPSC ring buffers, cache-line alignment (alignas(64)), atomic memory models, and AVX2 SIMD entropy pipelines.',
      },
      {
        title: 'FinTech & High-Concurrency Backend Infra',
        detail:
          'Distributed race-condition mitigation (Redis locks, RabbitMQ, MySQL optimistic concurrency) alongside payments/finance systems (DhvaniPay offline CBDC micro-POS & RupeeWrapped).',
      },
    ],
    highlights: [
      {
        value: 'QuantLib',
        label: 'Open-Source C++',
        detail: 'Accepted PRs (#3036, #3056+) across pricing engines & numerical solvers',
      },
      {
        value: '56.5%',
        label: 'Fewer Evaluations',
        detail: 'Context-sensitive worklist speedup built at IIT Bombay (full precision parity)',
      },
      {
        value: '60.4%',
        label: 'Cost Reduction',
        detail: 'Accepted SoCTA optimization paper (99.81% recovery across 384 nodes)',
      },
      // Alternative swap for Stat #3:
      // { value: '8.43 / 10', label: 'CGPA @ VNIT Nagpur', detail: '3rd-year B.Tech in Computer Science & Engineering' },
      // { value: 'Finalist', label: 'Meta × Scaler', detail: 'Hackathon Finalist' },
    ],
  },
};
