// ── SITE DATA ──

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work',     href: '#projects' },
  { label: 'Process',  href: '#process'  },
  { label: 'Pricing',  href: '#pricing'  },
  { label: 'FAQ',      href: '#faq'      },
]

export const STATS = [
  { value: 7, suffix: '', label: 'Projects Delivered' },
  { value: 96, suffix: '%', label: 'Client Satisfaction' },
  { value: 3,  suffix: '', label: 'Team Members' },
  { value: 1,   suffix: '', label: 'Years of Innovation' },
]

export const SERVICES = [
  { icon: '🌐', name: 'Web Development',      desc: 'Lightning-fast, SEO-optimised websites and web apps built with modern frameworks.',    wide: false },
  { icon: '📱', name: 'App Development',       desc: 'Cross-platform mobile experiences that delight users on iOS and Android.',             wide: false },
  { icon: '🎨', name: 'UI/UX Design',          desc: 'Research-led design systems and interfaces that convert and inspire.',                 wide: false },
  { icon: '📣', name: 'Digital Marketing & SMM', desc: 'Data-driven campaigns across every channel — paid, organic, and social.',           wide: false },
  { icon: '✦',  name: 'Brand & Design',        desc: 'Identities, guidelines, and assets that make your brand impossible to ignore.',       wide: false },
  { icon: '🤖', name: 'Automation & AI',       desc: 'Custom AI models, workflow automation, and intelligent integrations that save time and scale operations.', wide: true },
  { icon: '☁️', name: 'SaaS Platforms',        desc: 'End-to-end SaaS architecture: multi-tenancy, billing, onboarding, and scale.',        wide: false },
  { icon: '🔗', name: 'API Integration',       desc: 'Connecting your stack — REST, GraphQL, webhooks, and third-party platforms.',         wide: false },
  { icon: '⚡', name: 'SEO & Performance',      desc: 'Core Web Vitals, technical SEO, and performance tuning to rank and convert.',        wide: true },
]

export const PROJECTS = [
  {
    title: 'Dreamland Travel',
    tag: 'Travel Tech',
    desc: 'Full-featured travel booking platform with destination discovery, itinerary planning, and booking management. Built for scale with a seamless UX.',
    color: '#4F8CFF',
    year: '01',
    stack: ['HTML', 'CSS', 'PHP'],
    code: 'const TravelApp = () => { const [trips, setTrips] = useState([]) return <TravelDashboard /> }',
    demoUrl: 'https://dreamland-travel.netlify.app/',
    githubUrl: 'https://github.com/Darsh2904/Dreamland_Travel.git',
  },
  {
    title: 'No Nap Drive',
    tag: 'Safety AI',
    desc: 'Real-time driver alertness detection using AI and computer vision. Prevents drowsy driving with smart mobile alerts and eye-tracking algorithms.',
    color: '#7B61FF',
    year: '02',
    stack: ['React', 'Python', 'OpenCV', 'Node.js'],
    code: 'def detect_drowsiness(frame): eyes = detect_eyes(frame) if eyes.EAR < 0.25: alert_driver()',
    demoUrl: '',
    githubUrl: '',
  },
  {
    title: 'CrackIt.AI',
    tag: 'AI Platform',
    desc: 'AI-powered interview prep with personalized question banks, mock sessions, and real-time performance feedback via language models.',
    color: '#00E5FF',
    year: '03',
    stack: ['React', 'Node.js', 'OpenAI API', 'MongoDB'],
    code: "const generateQuestion = async () => { const res = await openai.chat({ model: 'gpt-4', role: 'interviewer' }) }",
    demoUrl: 'https://crackitai-app.vercel.app/',
    githubUrl: '',
  },
  {
    title: 'E-Auction Platform',
    tag: 'E-Commerce',
    desc: 'Real-time online auction with live bidding via WebSocket, timer-based listings, secure payments, and comprehensive admin controls.',
    color: '#00FFA8',
    year: '04',
    stack: ['React', 'Express', 'Socket.io', 'MySQL'],
    code: "socket.on('bid', (data) => { if(data.amount > currentBid) { updateBid(data.amount) io.emit('bid_update', data) } })",
    demoUrl: 'https://bid-vault29.vercel.app/',
    githubUrl: 'https://github.com/Darsh2904/BidVault.git',
  },
  {
    title: 'Portfolio',
    tag: 'Personal Brand',
    desc: 'A personal portfolio website showcasing projects, experience, and creative work with a modern, interactive presentation.',
    color: '#FFB84D',
    year: '05',
    stack: ['React', 'Vite', 'CSS', 'Framer Motion'],
    code: 'const Portfolio = () => <Showcase projects={projects} experience={experience} />',
    demoUrl: 'https://www.darshpatel.in',
    githubUrl: 'https://github.com/Darsh2904/Portfolio',
  },
]

export const PROCESS_STEPS = [
  { num: '01', title: 'Discovery',    desc: 'Deep-dive into your goals, audience, and competitive landscape to set a bulletproof strategy.' },
  { num: '02', title: 'Design',       desc: 'Wireframes, prototypes, and pixel-perfect UI that aligns vision with user needs.' },
  { num: '03', title: 'Development',  desc: 'Clean, scalable code built on modern stacks with CI/CD, testing, and performance baked in.' },
  { num: '04', title: 'Launch',       desc: 'Rigorous QA, smooth deployment, and a go-live strategy built for maximum impact.' },
  { num: '05', title: 'Growth',       desc: 'Post-launch analytics, iteration cycles, and ongoing optimisation to keep momentum.' },
]

export const WHY_ITEMS = [
  { icon: '⚡', title: 'Speed Without Compromise', desc: 'Rapid delivery cycles that never sacrifice quality. We move fast and ship right.' },
  { icon: '🧠', title: 'AI-First Mindset',          desc: 'Every solution is infused with intelligent automation and modern AI capabilities.' },
  { icon: '🔮', title: 'Future-Proof Stack',        desc: 'We build on technologies designed to scale with your business for years to come.' },
  { icon: '🤝', title: 'True Partnership',           desc: 'Shared ownership and long-term commitment — we're invested in your success.' },
  { icon: '🎯', title: 'Outcome Obsessed',           desc: 'KPIs, conversions, and real business impact drive every decision we make.' },
  { icon: '🛡️', title: 'Security by Default',       desc: 'Enterprise-grade security practices built into every layer from day one.' },
]

export const PRICING_PLANS = [
  {
    id: 'starter',
    icon: '🚀',
    name: 'Starter',
    desc: 'Perfect for startups & small businesses.',
    priceProject: '₹10,000',
    priceRetainer: '₹8,000',
    labelProject: 'per project',
    labelRetainer: 'per month',
    color: 'blue',
    features: ['Landing Page Website', 'Up to 5 Pages', 'Responsive Design', 'Basic SEO', '1 Month Support'],
    btnType: 'ghost',
    btnText: 'Get Started',
    popular: false,
  },
  {
    id: 'growth',
    icon: '📈',
    name: 'Growth',
    desc: 'Ideal for growing businesses ready to scale.',
    priceProject: '₹25,000',
    priceRetainer: '₹20,000',
    labelProject: 'per project',
    labelRetainer: 'per month',
    color: 'purple',
    features: ['Custom Business Website', 'Up to 12 Pages', 'Advanced Animations', 'CMS Integration', 'Premium UI/UX', '3 Months Support'],
    btnType: 'fill',
    btnText: 'Get Started',
    popular: true,
  },
  {
    id: 'scale',
    icon: '⚡',
    name: 'Scale',
    desc: 'For businesses that need power & performance.',
    priceProject: '₹60,000',
    priceRetainer: '₹48,000',
    labelProject: 'per project',
    labelRetainer: 'per month',
    color: 'cyan',
    features: ['Full SaaS / Web App', 'Advanced Backend', 'API Integrations', 'AI Features', 'Custom Dashboard', '6 Months Support'],
    btnType: 'cyan',
    btnText: 'Get Started',
    popular: false,
  },
  {
    id: 'enterprise',
    icon: '👑',
    name: 'Enterprise',
    desc: 'For organizations with complex & custom needs.',
    priceProject: 'Custom',
    priceRetainer: 'Custom',
    labelProject: 'tailored quote',
    labelRetainer: 'tailored quote',
    color: 'white',
    features: ['Custom Architecture', 'Dedicated Team', 'Automation Systems', 'AI Integration', 'Scalable Infrastructure', 'Priority Support'],
    btnType: 'ghost',
    btnText: "Let's Talk",
    popular: false,
  },
]

export const TRUST_ITEMS = [
  { icon: '🛡️', title: 'No Hidden Fees',     desc: '100% transparent pricing' },
  { icon: '⚡', title: 'Fast Delivery',       desc: 'On-time, every time'       },
  { icon: '🎧', title: 'Premium Support',     desc: 'Expert help always'        },
  { icon: '📈', title: 'Built to Scale',      desc: 'Grows with you'            },
  { icon: '🔒', title: 'Secure by Default',   desc: 'Enterprise-grade infra'    },
]

export const TESTIMONIALS = [
  { name: 'Arjun Mehta',    role: 'CEO, NexaCloud',      quote: 'DREXUMI delivered our SaaS platform 2 weeks ahead of schedule. The UI is stunning and performance is off the charts.',             avatar: 'AM' },
  { name: 'Priya Sharma',   role: 'Founder, StyleAI',    quote: 'The AI integration they built increased our conversion rate by 340%. They genuinely understand both design and engineering.',      avatar: 'PS' },
  { name: 'Rahul Verma',    role: 'CTO, FinTrack',       quote: 'Best agency we have worked with. They treat your product like their own — proactive, skilled, and incredibly responsive.',         avatar: 'RV' },
  { name: 'Sneha Patel',    role: 'CMO, GrowthLabs',     quote: 'Our rebranding and new website led to a 60% increase in leads within the first month. Absolutely world-class execution.',          avatar: 'SP' },
  { name: 'Dev Malhotra',   role: 'Founder, BlockForge', quote: 'DREXUMI built our Web3 platform with precision. Complex smart contract integrations handled seamlessly. 10/10 experience.',       avatar: 'DM' },
]

export const FAQS = [
  { q: 'How long does a typical project take?',              a: 'Project timelines vary — a landing page takes 1–2 weeks, while a full SaaS platform can take 8–16 weeks. We provide a detailed timeline during our discovery call.' },
  { q: 'Do you work with early-stage startups?',             a: 'Absolutely. We love working with startups from day zero. Our Starter plan is designed specifically for early-stage teams with tight budgets.' },
  { q: 'What technologies do you use?',                      a: 'Our primary stack is React / Next.js, Node.js, MongoDB, PostgreSQL, Python for AI, and AWS / Vercel for hosting. We adapt to your existing stack too.' },
  { q: 'Can you take over an existing project?',             a: 'Yes. We regularly audit, refactor, and extend existing codebases. Share your repo and we\'ll provide a free assessment.' },
  { q: 'Do you offer post-launch support?',                  a: 'All plans include support post-launch. Growth gets 3 months, Scale gets 6 months, and Enterprise has ongoing dedicated support.' },
  { q: 'How does the retainer model work?',                  a: 'Retainers give you a dedicated allocation of hours each month — ideal for continuous development, marketing, or product iteration. Save 20% vs per-project rates.' },
]

export const TECH_STACK = ['React', 'Next.js', 'Node.js', 'Python', 'TensorFlow', 'AWS', 'GraphQL', 'Docker', 'TypeScript', 'PostgreSQL', 'Redis', 'OpenAI']

export const MARQUEE_ITEMS = ['Web Development', 'App Development', 'UI/UX Design', 'Digital Marketing', 'Automation & AI', 'SaaS Platforms', 'API Integration', 'SEO & Performance', 'Brand & Design']

export const CONTACT_INFO = {
  email: 'hey.drexumi@gmail.com',
  phone: '+91 9512508521',
  founded: '2026',
  location: 'Remote / Global',
  linkedin: 'https://www.linkedin.com/in/darsh6608',
  github: 'https://github.com/Darsh2904',
}
