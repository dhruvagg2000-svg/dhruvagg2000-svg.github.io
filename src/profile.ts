export const publicAsset = (path: string) => import.meta.env.BASE_URL + path

export const profile = {
  name: 'Dhruv Aggarwal',
  role: 'Visual Designer & Full Stack Developer',
  email: 'Dhruvagg2000@gmail.com',
  phone: '+91 70826 28606',
  phoneHref: 'tel:+917082628606',
  linkedin: 'https://www.linkedin.com/in/dhruv-agg-5815283a3/',
  work: 'https://drive.google.com/drive/folders/1PoQq6eDaP27kY36V2_BCtprr8SOa1niL',
  resume: publicAsset('dhruv-aggarwal-resume.pdf'),
  // Set to the local image path when a portrait is supplied.
  portrait: undefined as string | undefined,
}

export const navigation = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const disciplines = [
  { title: 'Brand & Motion', label: 'Identity, campaigns and video', icon: 'layers' },
  { title: 'Full Stack Web', label: 'Course platforms and storefronts', icon: 'design' },
  { title: 'Generative Design', label: 'Visual concepts and UI explorations', icon: 'sparkles' },
] as const

export const roles = [
  {
    company: 'India Shelter Finance Corporation',
    title: 'Deputy Manager of Marketing',
    period: 'May 2025 – Present',
    location: 'Gurugram, India',
    highlights: [
      'Designed social posts, banners, and motion pieces for housing finance campaigns.',
      'Produced motion graphics and video content in Adobe After Effects.',
      'Contributed design to branding and digital campaigns focused on reach and engagement.',
      'Used generative AI to explore visual directions for campaign artwork.',
    ],
  },
  {
    company: 'Apple Hospital',
    title: 'Product & Digital Growth Manager',
    period: 'Nov 2024 – Apr 2025',
    location: 'Gurugram, India',
    highlights: [
      'Managed digital growth and designed promotional creative for marketing campaigns.',
      'Developed the Beyond NEET course platform and the storefront for The First Wrong Turn of Corona Pandemic.',
    ],
  },
  {
    company: 'Refurbzoo & Mobilegoo',
    title: 'Graphic Design',
    period: 'Oct 2023 – Oct 2024',
    location: 'Dubai, UAE & Haryana, India',
    highlights: [
      'Managed social media creative and digital marketing content.',
      'Designed posts and banners and handled visual branding for Instagram and Facebook.',
    ],
  },
  {
    company: 'SpectraGenie',
    title: 'Creative Head',
    period: 'Jul 2019 – Oct 2023',
    location: 'Delhi, India',
    highlights: [
      'Led the design team and managed branding projects from initial design through delivery.',
      'Designed logos, posters, brochures, and assets for digital campaigns.',
      'Managed social media content and marketing creative.',
    ],
  },
  {
    company: 'Divine Prints',
    title: 'Digital Growth Manager',
    location: 'Gurugram, India',
    highlights: ['Managed social media growth and designed digital graphics and videos.'],
  },
] satisfies Array<{ company: string; title: string; period?: string; location: string; highlights: string[] }>

export const skills = [
  { icon: 'pen', title: 'Visual Design', kind: 'Technical', description: 'Brand identity, campaign graphics, and print design.', tools: ['Photoshop', 'Illustrator', 'Adobe Express', 'Canva'] },
  { icon: 'film', title: 'Motion & Video', kind: 'Technical', description: 'Motion graphics, video content, and visual storytelling.', tools: ['After Effects', 'Motion graphics', 'Video production'] },
  { icon: 'code', title: 'Full Stack Development', kind: 'Technical', description: 'Course platforms and storefronts, from the interface to data and hosting.', tools: ['React', 'Supabase', 'AWS', 'HTML', 'CSS', 'Java'] },
  { icon: 'sparkles', title: 'Generative AI Design', kind: 'Technical', description: 'Exploring visual concepts and developing artwork for digital campaigns.', tools: ['ChatGPT', 'Lovable', 'AI design tools'] },
  { icon: 'pen', title: 'AI Web & UI/UX Design', kind: 'Technical', description: 'Designing website layouts and exploring how visitors discover content, navigate, and make a purchase.', tools: ['Figma', 'Lovable', 'ChatGPT'] },
  { icon: 'target', title: 'Digital Strategy', kind: 'Professional', description: 'Campaign creative, content planning, and social media growth.', tools: ['Digital marketing', 'Social media', 'Content strategy'] },
  { icon: 'users', title: 'Creative Leadership', kind: 'Interpersonal', description: 'Design team leadership and client-facing branding work.', tools: ['Team leadership', 'Project ownership', 'Client collaboration'] },
] as const

export const education = [
  { title: 'B.Tech, Electronics & Communication Engineering', place: 'Guru Jambheshwar University of Science & Technology, Hisar', period: '2021 – 2025', result: 'CGPA 7' },
  { title: 'Class XII, CBSE · PCM & Computer Science', place: 'White Leaf Public School, Dwarka, Delhi', period: '2019 – 2021', result: '80%' },
  { title: 'Class X, CBSE', place: 'K.L. Arya D.A.V. Public School, Hisar', period: '2018 – 2019', result: '80%' },
]

export const certifications = [
  { title: 'Graphic Designing', place: 'Spectra Genie' },
  { title: 'C & C++', place: 'IECS Management Infotech System' },
  { title: 'Java', place: 'Apna College' },
  { title: 'Web Development', place: 'Apna' },
]

export const categories = ['All work', 'Branding', 'Motion', 'Web & tech'] as const
export type Category = Exclude<(typeof categories)[number], 'All work'>
export type Project = {
  id: string
  client: string
  title: string
  category: Category
  summary: string
  tools: string[]
  website?: string
  image: string
  imageAlt: string
  gallery?: { src: string; alt: string }[]
  details: { label: string; text: string }[]
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: 'india-shelter', client: 'India Shelter Finance', title: 'Campaign design at scale', category: 'Branding',
    summary: 'Brand, social, and motion creative for a housing finance company.',
    tools: ['Campaign design', 'Social creative', 'After Effects'],
    image: publicAsset('media/india-campaign.webp'), imageAlt: 'India Shelter 30 by 30 campaign artwork',
    gallery: [{ src: publicAsset('media/india-home.webp'), alt: 'India Shelter home loan campaign creative featuring a family' }],
    links: [{ label: 'Watch a campaign motion sample', href: 'https://drive.google.com/file/d/1BQwYRbqtKJVSjZcwW4hzPk5QEkiagBfm/view' }],
    details: [
      { label: 'Objective', text: 'Support branding and digital marketing campaigns across banners, social media, and video.' },
      { label: 'Contribution', text: 'Designed campaign visuals, developed channel-specific creative, and produced motion graphics in After Effects. Used AI tools to explore visual directions and support production.' },
      { label: 'Outcome', text: 'Carried the campaign identity across social posts, promotional banners, and animated video.' },
    ],
  },
  {
    id: 'courses', client: 'Apple Hospital', title: 'Online Course Platform', category: 'Web & tech',
    summary: 'A book and video course website for Beyond NEET, with language options and reader reviews.',
    tools: ['Lovable', 'ChatGPT', 'Bunny Stream', 'Cloudflare', 'Supabase', 'GitHub'],
    website: 'https://www.neetmedicalreform.com/',
    image: publicAsset('media/neet.webp'), imageAlt: 'Beyond NEET website home page',
    details: [
      { label: 'Contribution', text: 'Worked on the course website as part of my product and digital growth role at Apple Hospital.' },
      { label: 'Visitor experience', text: 'Readers can explore the book, find the author and language information, and access the video course.' },
    ],
  },
  {
    id: 'bookstore', client: 'Apple Hospital', title: 'Online Bookstore', category: 'Web & tech',
    summary: 'A storefront for The First Wrong Turn of Corona Pandemic, with a book preview, author background, and purchase options.',
    tools: ['React', 'AWS', 'Digital publishing'],
    website: 'https://thefirstwrongturnofcoronapandemic.com/',
    image: publicAsset('media/first-turn.webp'), imageAlt: 'The First Wrong Turn website with its digital book cover and trailer link',
    details: [
      { label: 'Contribution', text: 'Worked on the website for the pandemic video book as part of my role at Apple Hospital.' },
      { label: 'Visitor experience', text: 'The site introduces the digital edition and gives readers a route to the trailer, reviews, FAQs, and purchase options.' },
    ],
  },
  {
    id: 'divine-prints', client: 'Divine Prints', title: 'From design to delivery', category: 'Branding',
    summary: 'Social-first visuals highlighting the care that goes into print production.',
    tools: ['Social strategy', 'Graphic design', 'Video content'],
    image: publicAsset('media/divine-prints.webp'), imageAlt: 'Divine Prints social creative titled Every Detail Matters',
    gallery: [{ src: publicAsset('media/divine-detail.webp'), alt: 'An alternate Divine Prints campaign creative showcasing printed packaging and stationery' }],
    details: [
      { label: 'Objective', text: 'Communicate the print company’s services and attention to detail through its social channels.' },
      { label: 'Contribution', text: 'Managed social media growth and created graphics and videos. The featured artwork uses close-up print and packaging imagery to show the quality of the finished work.' },
      { label: 'Outcome', text: 'Produced a set of graphics and videos for the brand’s social channels.' },
    ],
  },
  {
    id: 'video-book', client: 'Digital video book', title: 'The pandemic in chapters', category: 'Motion',
    summary: 'A coronavirus pandemic video book combining chapter-based storytelling and visual design.',
    tools: ['Visual storytelling', 'Video', 'Editorial design'],
    image: publicAsset('media/video-book.webp'), imageAlt: 'Open-book chapter artwork from the digital video book',
    details: [
      { label: 'Objective', text: 'Turn a book-length narrative about the coronavirus pandemic into a digital video series.' },
      { label: 'Approach', text: 'Designed and developed the series with chapter artwork and an open-book visual format to connect the videos to their editorial structure.' },
      { label: 'Outcome', text: 'Created a chapter-based digital video book.' },
    ],
    links: [{ label: 'View chapter artwork', href: 'https://drive.google.com/file/d/1uzOHX6C7a15pQOmGOB0Xazr-JuArrPCr/view' }],
  },
  {
    id: 'atm', client: 'Java project', title: 'ATM Simulation System', category: 'Web & tech',
    summary: 'A desktop ATM simulation with a graphical interface.',
    tools: ['Java', 'Java Swing', 'Object-oriented programming'],
    image: publicAsset('media/atm-simulator.webp'), imageAlt: 'Illustration of an ATM with a screen, keypad, and illuminated card reader',
    details: [
      { label: 'Objective', text: 'Organize an ATM simulation into a desktop application with a graphical interface.' },
      { label: 'Implementation', text: 'Built the interface with Java Swing and used object-oriented programming to structure the application.' },
    ],
  },
]
