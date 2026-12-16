export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  duration: string;
  benefits: string[];
  process: string[];
  inclusions: string[];
  faq: { q: string; a: string }[];
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BeforeAfter {
  id: string;
  title: string;
  location: string;
  beforeImage: string;
  afterImage: string;
}

export interface Reel {
  id: string;
  title: string;
  videoUrl: string;
  thumbnail: string;
}

export interface GalleryData {
  beforeAfter: BeforeAfter[];
  reels: Reel[];
}

export interface Booking {
  id: string;
  service: string;
  propertyType: string;
  propertySize: string;
  rooms: string;
  date: string;
  time: string;
  flexible: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  createdAt: string;
}

export interface Settings {
  mapEmbedUrl: string;
  heroImages?: string[];
}

export interface AppData {
  services: Service[];
  blogs: Blog[];
  testimonials: Testimonial[];
  gallery: GalleryData;
  bookings: Booking[];
  inquiries: Inquiry[];
  settings: Settings;
}
