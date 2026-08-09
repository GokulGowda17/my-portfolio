export const categories = ['all', 'web', 'fullstack', 'auth'];

export const projectsData = [
  {
    id: 1,
    title: 'Omeglu Clone',
    description: 'Simple random chat app',
    longDesc:
      'A lightweight chat application inspired by Omegle, allowing users to connect randomly and chat in real-time using WebSockets.',
    tech: ['Node.js', 'Express', 'Socket.io'],
    category: 'web',
    featured: true,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 2,
    title: 'Meme Generator',
    description: 'Create and share memes',
    longDesc:
      'A fun app where users can upload images, add text overlays, and generate memes to download or share.',
    tech: ['React', 'CSS', 'Canvas API'],
    category: 'web',
    featured: true,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 3,
    title: 'E-Commerce Store',
    description: 'Shopping cart + payments',
    longDesc:
      'A full-stack e-commerce app with product listings, cart, checkout, and payment integration using Stripe.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    category: 'fullstack',
    featured: true,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'Personal developer portfolio',
    longDesc:
      'A multi-page React portfolio showcasing projects, skills, and experience with dark mode support and responsive design.',
    tech: ['React', 'CSS', 'JavaScript'],
    category: 'web',
    featured: true,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 5,
    title: 'Email Verification System',
    description: 'Verify accounts via email',
    longDesc:
      'An authentication system where users must verify their email before accessing the app. Includes token-based verification links.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Nodemailer'],
    category: 'auth',
    featured: false,
    liveUrl: '#',
    githubUrl: '#'
  }
];