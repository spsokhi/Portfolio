export const personalInfo = {
  name: 'Sukhpreet Singh',
  title: 'Full-Stack Developer',
  tagline: "I build things that live on the internet — from intelligent desktop apps to real-time dashboards.",
  github: 'https://github.com/spsokhi',
  linkedin: 'https://www.linkedin.com/in/sukhpreet-singh-258629248',
  email: 'gs.spsokhi@gmail.com',
}

export const skills = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'Java', 'C++', 'Dart', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend',
    items: ['React', 'React Router', 'TailwindCSS', 'Bootstrap', 'Styled Components', 'Chart.js'],
  },
  {
    category: 'Backend & Mobile',
    items: ['Node.js', 'Express.js', 'FastAPI', 'Flutter', 'Android'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MySQL', 'Firebase'],
  },
  {
    category: 'ML & Data',
    items: ['TensorFlow', 'Keras', 'NumPy', 'Pandas', 'Anaconda'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker', 'Heroku', 'Postman', 'NPM', 'Arduino'],
  },
  {
    category: 'Design',
    items: ['Figma', 'Canva'],
  },
]

export const projects = [
  {
    title: 'Cortex',
    description:
      'A privacy-first desktop AI assistant that runs 100% offline. Features 14 AI personas, document Q&A, and markdown note-taking — powered by local LLMs via Ollama with zero cloud dependency.',
    tags: ['React', 'TypeScript', 'Tauri', 'Rust', 'Ollama'],
    github: 'https://github.com/spsokhi/Cortex',
    live: null,
    featured: true,
  },
  {
    title: 'AirOPS',
    description:
      'A tactical-style web dashboard for tracking real-world aircraft across Indian airspace in real time. Styled after military command-and-control interfaces with live flight data and interactive maps.',
    tags: ['JavaScript', 'Leaflet', 'Node.js', 'OpenSky API'],
    github: 'https://github.com/spsokhi/AirOPS',
    live: null,
    featured: true,
  },
  {
    title: 'Recruiter Outreach Assistant',
    description:
      'A Chrome extension that reads LinkedIn profiles and auto-generates personalized outreach messages using Claude AI, backed by a Vercel serverless function.',
    tags: ['JavaScript', 'Chrome Extension', 'Anthropic API', 'Vercel'],
    github: 'https://github.com/spsokhi/Recruiter-Outreach-Assistant',
    live: 'https://recruiter-outreach-assistant.vercel.app',
    featured: false,
  },
  {
    title: 'Secure mTLS Login',
    description:
      'A passwordless authentication system using mutual TLS and client certificates for Flask apps — no passwords, just cryptographic certs from a private CA.',
    tags: ['Python', 'Flask', 'mTLS', 'TLS 1.3', 'Cryptography'],
    github: 'https://github.com/spsokhi/secure-mtls-login',
    live: null,
    featured: false,
  },
]
