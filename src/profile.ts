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
  { title: 'B.Tech, Electronics & Communication Engineering', place: 'Guru Jambheshwar University of Science & Technology, Hisar', period: '2021 – 2025' },
  { title: 'Class XII, CBSE · PCM & Computer Science', place: 'White Leaf Public School, Dwarka, Delhi', period: '2019 – 2021' },
  { title: 'Class X, CBSE', place: 'K.L. Arya D.A.V. Public School, Hisar', period: '2018 – 2019' },
]

export const certifications = [
  { title: 'Graphic Designing', place: 'Spectra Genie' },
  { title: 'C & C++', place: 'IECS Management Infotech System' },
  { title: 'Java', place: 'Apna College' },
  { title: 'Web Development', place: 'Apna' },
]

type Category = 'Branding' | 'Motion' | 'Web & tech'
export type Project = {
  id: string
  client: string
  title: string
  category: Category
  summary: string
  tools: string[]
  website?: string
  video?: string
  image: string
  imageAlt: string
  gallery?: { src: string; alt: string }[]
  details: { label: string; text: string }[]
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: 'bharti-hindi', client: 'India Shelter Finance', title: 'Bharti Hindi Campaign', category: 'Branding',
    summary: 'Hindi home-loan campaign artwork featuring Bharti, the brand character.',
    tools: ['Campaign design', 'Hindi creative'],
    image: publicAsset('media/india-shelter-bharti.webp'),
    imageAlt: 'India Shelter Hindi home-loan creative with Bharti holding a phone next to a shopkeeper',
    details: [
      { label: 'Creative direction', text: 'The layout pairs Bharti and a shopkeeper with a large Hindi headline and icons that explain the campaign message.' },
    ],
  },
  {
    id: 'india-shelter', client: 'India Shelter Finance', title: 'Campaign design at scale', category: 'Branding',
    summary: 'Brand, social, and motion creative for a housing finance company.',
    tools: ['Campaign design', 'Social creative', 'After Effects'],
    image: publicAsset('media/india-campaign.webp'), imageAlt: 'India Shelter 30 by 30 campaign artwork',
    gallery: [
      { src: publicAsset('media/india-home.webp'), alt: 'India Shelter home loan campaign creative featuring a family' },
      { src: publicAsset('media/india-shelter-navratri.webp'), alt: 'India Shelter Navratri greeting with Durga and a flowing red drape' },
      { src: publicAsset('media/india-shelter-ram-navami.webp'), alt: 'India Shelter Ram Navami greeting with an archer silhouette' },
    ],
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
    id: 'warrior-monk', client: 'Website demo', title: 'Warrior Monk Astrology', category: 'Web & tech',
    summary: 'A Vedic astrology website demo with consultation services, a journal, and a booking preview.',
    tools: ['Responsive design', 'React', 'GitHub Pages'],
    website: 'https://dhruvagg2000-svg.github.io/warrior-monk/',
    image: publicAsset('media/warrior-monk.webp'), imageAlt: 'Warrior Monk Astrology homepage with a gold zodiac wheel',
    details: [
      { label: 'Website', text: 'Visitors can explore the practice, browse consultation topics, and read journal articles.' },
      { label: 'Interface', text: 'The demo includes dark and ivory themes and a consultation flow for previewing the experience.' },
    ],
  },
  {
    id: 'mobilegoo-promotions', client: 'MobileGoo', title: 'Refurbished phone promotions', category: 'Branding',
    summary: 'Product spotlights and sale banners for refurbished phones.',
    tools: ['Social creative', 'Product promotion', 'Banner design'],
    image: publicAsset('media/mobilegoo-offers.webp'), imageAlt: 'Blue MobileGoo Special Offers creative featuring refurbished phones',
    gallery: [
      { src: publicAsset('media/mobilegoo-vivo.webp'), alt: 'MobileGoo Vivo V23 Pro product promotion' },
      { src: publicAsset('media/mobilegoo-bulk.webp'), alt: 'MobileGoo Bulk Deals banner featuring refurbished phones' },
    ],
    details: [
      { label: 'Creative direction', text: 'Product photography anchors the layouts. The graphics give the model, price, and offer their own space.' },
      { label: 'Formats', text: 'The selection includes a square sale graphic, a product spotlight, and a wide banner.' },
    ],
  },
  {
    id: 'kr-jewels', client: 'KR Jewels by Ridham', title: 'KR Jewels brand reveal', category: 'Motion',
    summary: 'Gold particles and a spotlight transition into the jewellery brand’s monogram.',
    tools: ['Motion design', 'Brand reveal'],
    image: publicAsset('media/kr-jewels-reveal.webp'), imageAlt: 'KR Jewels by Ridham monogram at the end of the video',
    video: publicAsset('media/kr-jewels-reveal.mp4'),
    details: [
      { label: 'Sequence', text: 'A field of gold particles builds to the title, then clears to reveal the KR Jewels by Ridham mark.' },
    ],
    links: [{ label: 'Watch original on Drive', href: 'https://drive.google.com/file/d/1UZGkJBAO2BYgOgiKwnCI_a8ie3obY-fQ/view' }],
  },
  {
    id: 'spectra-genie', client: 'Spectra Genie', title: 'Spectra Genie motion opener', category: 'Motion',
    summary: 'An animated grid of event photographs resolves into the Spectra Genie logo.',
    tools: ['Motion design', 'Photo montage', 'Brand reveal'],
    image: publicAsset('media/spectra-genie-opener.webp'), imageAlt: 'An animated collage of Spectra Genie event photographs',
    video: publicAsset('media/spectra-genie-opener.mp4'),
    details: [
      { label: 'Sequence', text: 'Tiled event photography moves in and out of frame before the Spectra Genie identity comes into focus.' },
    ],
    links: [{ label: 'Watch original on Drive', href: 'https://drive.google.com/file/d/1YENImS4rIFbYb0Z3PFolj2hYTI33XxFL/view' }],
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
