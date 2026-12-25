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
    logo: publicAsset('media/company-logos/india-shelter.webp'),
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
    logo: publicAsset('media/company-logos/apple-hospital.webp'),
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
    logo: publicAsset('media/company-logos/mobilegoo.webp'),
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
    logo: publicAsset('media/company-logos/spectragenie.webp'),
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
    logo: publicAsset('media/company-logos/divine-prints.webp'),
    title: 'Digital Growth Manager',
    location: 'Gurugram, India',
    highlights: ['Managed social media growth and designed digital graphics and videos.'],
  },
] satisfies Array<{ company: string; logo?: string; title: string; period?: string; location: string; highlights: string[] }>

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

type Category = 'Branding' | 'Logo design' | 'Motion' | 'Web & tech'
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
  adminScreenshot?: { src: string; alt: string }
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
    id: 'india-shelter-pmay', client: 'India Shelter Finance', title: 'PMAY-U 2.0 Campaign', category: 'Branding',
    summary: 'A Hindi campaign poster explaining the housing scheme through a family portrait and a numbered layout.',
    tools: ['Campaign design', 'Hindi creative'],
    image: publicAsset('media/india-shelter-pmay.webp'),
    imageAlt: 'India Shelter PMAY-U 2.0 Hindi poster with a family and a numbered list of scheme details',
    details: [{ label: 'Design', text: 'A red-and-white numbered layout separates the scheme details, with the family portrait as the focal point.' }],
  },
  {
    id: 'india-shelter-dussehra', client: 'India Shelter Finance', title: 'Dussehra Greeting', category: 'Branding',
    summary: 'A festive greeting built around an illustrated archer and traditional garlands.',
    tools: ['Festive creative', 'Poster design'],
    image: publicAsset('media/india-shelter-dussehra.webp'),
    imageAlt: 'India Shelter Dussehra greeting with an illustrated archer, marigold garlands, and a warm cream background',
    details: [{ label: 'Design', text: 'Marigold garlands frame the poster, and an arrow motif ties the illustration to the lettering.' }],
  },
  {
    id: 'india-shelter-diwali-hindi', client: 'India Shelter Finance', title: 'Diwali Hindi Campaign', category: 'Branding',
    summary: 'A Diwali home-loan creative featuring a family holding a key under festive lights.',
    tools: ['Festive creative', 'Hindi creative'],
    image: publicAsset('media/india-shelter-diwali-hindi.webp'),
    imageAlt: 'India Shelter Hindi Diwali poster showing a family holding a gold key, with festive lights above',
    details: [{ label: 'Design', text: 'A lit arch frames the family while a separate column of icons organizes the campaign message.' }],
  },
  {
    id: 'mobilegoo-oppo-sale', client: 'MobileGoo', title: 'Sell Your Oppo', category: 'Branding',
    summary: 'A phone resale social post with a megaphone illustration and a lineup of handsets.',
    tools: ['Social creative', 'Product promotion'],
    image: publicAsset('media/mobilegoo-oppo-sale.webp'),
    imageAlt: 'Blue MobileGoo poster with a man holding a megaphone inside a phone mockup and a Sell Now call to action',
    details: [{ label: 'Design', text: 'The phone frame and megaphone draw the eye toward the bold offer headline.' }],
  },
  {
    id: 'mobilegoo-republic-day', client: 'MobileGoo', title: 'Republic Day', category: 'Branding',
    summary: 'A Republic Day post pairing tricolour ribbons and the Ashoka Chakra with MobileGoo storefront screens.',
    tools: ['Festive creative', 'Social creative'],
    image: publicAsset('media/mobilegoo-republic-day.webp'),
    imageAlt: 'MobileGoo Republic Day poster with the Ashoka Chakra, tricolour ribbons, and two phone screens',
    details: [{ label: 'Design', text: 'The festival greeting and product screens share a white layout shaped by tricolour ribbons.' }],
  },
  {
    id: 'mobilegoo-oppo-foldable', client: 'MobileGoo', title: 'Oppo Foldable Campaign', category: 'Branding',
    summary: 'A product-led resale creative with foldable Oppo phones floating above an open hand.',
    tools: ['Social creative', 'Product promotion'],
    image: publicAsset('media/mobilegoo-oppo-foldable.webp'),
    imageAlt: 'MobileGoo Sell Your Oppo Mobile poster with two foldable phones floating above a hand',
    details: [{ label: 'Design', text: 'A pale background keeps the foldable phones and resale headline in focus.' }],
  },
  {
    id: 'courses', client: 'Apple Hospital', title: 'Online Course Platform', category: 'Web & tech',
    summary: 'A book and video course website for Beyond NEET, with language options and reader reviews.',
    tools: ['Lovable', 'ChatGPT', 'Bunny Stream', 'Cloudflare', 'Supabase', 'GitHub'],
    website: 'https://www.neetmedicalreform.com/',
    image: publicAsset('media/neet.webp'), imageAlt: 'Beyond NEET website home page',
    adminScreenshot: {
      src: publicAsset('media/admin-screenshots/beyond-neet.webp'),
      alt: 'Beyond NEET admin dashboard with course, chapters, video, and access management',
    },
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
    adminScreenshot: {
      src: publicAsset('media/admin-screenshots/first-wrong-turn.webp'),
      alt: 'The First Wrong Turn admin dashboard with publishing, orders, and video chapter controls',
    },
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
    adminScreenshot: {
      src: publicAsset('media/admin-screenshots/warrior-monk.webp'),
      alt: 'Warrior Monk Owner Studio with homepage, services, journal, and availability controls',
    },
    details: [
      { label: 'Website', text: 'Visitors can explore the practice, browse consultation topics, and read journal articles.' },
      { label: 'Interface', text: 'The demo includes dark and ivory themes and a consultation flow for previewing the experience.' },
    ],
  },
  {
    id: 'house-of-chahat', client: 'Jewellery catalogue', title: 'House of Chahat', category: 'Web & tech',
    summary: 'A responsive jewellery catalogue for discovering everyday pieces, festive collections, and gifting ideas.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    website: 'https://houseofchahat.com/',
    image: publicAsset('media/house-of-chahat-home.webp'),
    imageAlt: 'House of Chahat homepage with its gold wordmark and jewellery photography',
    details: [
      { label: 'Catalogue', text: 'Visitors can search, sort, and filter jewellery, then open a quick view for each piece.' },
      { label: 'Wishlist and enquiries', text: 'Visitors can save favourites and confirm prices and availability with the team on WhatsApp.' },
    ],
  },
  {
    id: 'house-of-chahat-logo', client: 'House of Chahat', title: 'House of Chahat logo & reveal', category: 'Logo design',
    summary: 'A gold jewellery wordmark with a gemstone-set ring, paired with a ten-second animated reveal.',
    tools: ['Logo design', 'Motion design'],
    image: publicAsset('media/house-of-chahat-logo.webp'),
    imageAlt: 'House of Chahat gold wordmark with a gem-set ring, chain and pendant',
    video: publicAsset('media/house-of-chahat-logo-reveal.mp4'),
    details: [
      { label: 'Wordmark', text: 'A gemstone-set ring forms the C, with a fine chain and pendant worked into the gold lettering.' },
      { label: 'Logo reveal', text: 'Gold light traces the mark through a field of floating gemstones before the full wordmark appears.' },
    ],
  },
  {
    id: 'dhruv-tara-ai', client: 'Personal project', title: 'Dhruv Tara AI', category: 'Web & tech',
    summary: 'A creative workspace with AI tool demos and free browser utilities for writing, coding, and working with documents.',
    tools: ['React', 'Supabase', 'GitHub Pages'],
    website: 'https://dhruvagg2000-svg.github.io/dhruv-tara-ai/',
    image: publicAsset('media/dhruv-tara-ai.webp'),
    imageAlt: 'Dhruv Tara AI homepage showing its purple wave illustration and AI tools',
    details: [
      { label: 'Tools', text: 'Visitors can try sample workflows and use browser tools for summarizing text, extracting keywords, checking sentiment, and creating QR codes.' },
      { label: 'Workspace', text: 'Signed-in users can revisit their history and keep favorite tools in one place.' },
    ],
  },
  {
    id: 'dhruv-cars', client: 'Personal project', title: 'Dhruv Cars', category: 'Web & tech',
    summary: 'A car dealership website for exploring brands and making inquiries about new and pre-owned cars.',
    tools: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    website: 'https://dhruvagg2000-svg.github.io/Dhruv_cars',
    image: publicAsset('media/dhruv-cars.webp'),
    imageAlt: 'Dhruv Cars dealership homepage with its automotive hero banner',
    details: [
      { label: 'Brand browsing', text: 'The site showcases BMW, Mercedes-Benz, and Porsche with links to inquire about each brand.' },
      { label: 'Inquiries', text: 'Visitors can ask about current prices and availability by phone or email.' },
    ],
  },
  {
    id: 'india-shelter-guru-nanak', client: 'India Shelter Finance', title: 'Guru Nanak Jayanti', category: 'Motion',
    summary: 'An animated doorway reveal for the Guru Nanak Jayanti greeting.',
    tools: ['Social creative', 'Vertical video'],
    image: publicAsset('media/india-shelter-guru-nanak-reel.webp'), imageAlt: 'A doorway opening onto a portrait of Guru Nanak in an India Shelter reel',
    video: publicAsset('media/india-shelter-guru-nanak-reel.mp4'),
    details: [{ label: 'Creative', text: 'The door opens to reveal the greeting and portrait inside the home.' }],
    links: [{ label: 'Watch original on Drive', href: 'https://drive.google.com/file/d/1BQwYRbqtKJVSjZcwW4hzPk5QEkiagBfm/view' }],
  },
  {
    id: 'india-shelter-christmas', client: 'India Shelter Finance', title: 'Christmas Greeting', category: 'Motion',
    summary: 'A home-shaped ornament leads into a Christmas greeting.',
    tools: ['Social creative', 'Vertical video'],
    image: publicAsset('media/india-shelter-christmas-reel.webp'), imageAlt: 'A home-shaped ornament hanging on a Christmas tree in an India Shelter reel',
    video: publicAsset('media/india-shelter-christmas-reel.mp4'),
    details: [{ label: 'Creative', text: 'The ornament introduces the theme of home before the red holiday end card.' }],
    links: [{ label: 'Watch original on Drive', href: 'https://drive.google.com/file/d/1U14Jr6jR4GCRoKqXl8hyrgAuNu9-pskq/view' }],
  },
  {
    id: 'india-shelter-no-tobacco', client: 'India Shelter Finance', title: 'No Tobacco Day', category: 'Motion',
    summary: 'A short awareness reel set around a family at home.',
    tools: ['Awareness campaign', 'Vertical video'],
    image: publicAsset('media/india-shelter-no-tobacco-reel.webp'), imageAlt: 'Family at a dining table in the India Shelter No Tobacco Day reel',
    video: publicAsset('media/india-shelter-no-tobacco-reel.mp4'),
    details: [{ label: 'Creative', text: 'An everyday family scene sets up the No Tobacco Day message.' }],
    links: [{ label: 'Watch original on Drive', href: 'https://drive.google.com/file/d/1muGNpjaoaDnL7hiucExXEjqZ9wfHEegB/view' }],
  },
  {
    id: 'india-shelter-mothers-day', client: 'India Shelter Finance', title: 'Mother’s Day', category: 'Motion',
    summary: 'A Mother’s Day reel built around a small moment at home.',
    tools: ['Social creative', 'Vertical video'],
    image: publicAsset('media/india-shelter-mothers-day-reel.webp'), imageAlt: 'A mother and daughter building a model house together in an India Shelter reel',
    video: publicAsset('media/india-shelter-mothers-day-reel.mp4'),
    details: [{ label: 'Creative', text: 'A mother and daughter build a miniature house together in the Mother’s Day greeting.' }],
    links: [{ label: 'Watch original on Drive', href: 'https://drive.google.com/file/d/1QnhlgGeGC4UdSKVs-TWwfxfI70Remh4q/view' }],
  },
  {
    id: 'india-shelter-navy-day', client: 'India Shelter Finance', title: 'Indian Navy Day', category: 'Motion',
    summary: 'A Navy Day tribute built around a nautical door fitting.',
    tools: ['Social creative', 'Vertical video'],
    image: publicAsset('media/india-shelter-navy-day-reel.webp'), imageAlt: 'A nautical porthole and Indian Navy Day lettering in an India Shelter reel',
    video: publicAsset('media/india-shelter-navy-day-reel.mp4'),
    details: [{ label: 'Creative', text: 'The porthole frames a naval vessel alongside the tribute message.' }],
    links: [{ label: 'Watch original on Drive', href: 'https://drive.google.com/file/d/11qI3KrSEauxosbZ4FnCqcVJAhnQiDUKc/view' }],
  },
]
