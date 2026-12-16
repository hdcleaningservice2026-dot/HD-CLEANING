import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const defaultDb = {
  services: [
    {
      id: 'home-deep-cleaning',
      slug: 'home-deep-cleaning',
      title: 'Home Deep Cleaning',
      shortDescription: 'Comprehensive top-to-bottom deep cleaning for every corner of your house.',
      description: 'Our Home Deep Cleaning service is a rigorous, top-to-bottom cleaning process designed to eliminate stubborn dust, hidden allergens, grime, and grease across all living areas of your residence in Surat.',
      image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1200',
      duration: '4 - 8 Hours',
      benefits: [
        'Removes hidden dust, dirt, and allergens from every corner',
        'Improves indoor air quality and family health',
        'Professional cleaning of all rooms, furniture dusting, and floor polishing',
        'Uses safe, professional-grade cleaning products'
      ],
      process: [
        'Initial inspection and room-by-room assessment',
        'Dry dusting and ceiling cobweb removal',
        'Deep scrubbing of floors, tiles, and skirting boards',
        'Sanitization of high-touch surfaces and door handles'
      ],
      inclusions: [
        'Ceiling fan and light fixture dusting',
        'Wall dusting and cobweb removal',
        'Door and window frame cleaning',
        'Floor sweeping, scrubbing, and mopping',
        'Furniture surface wiping'
      ],
      faq: [
        {
          q: 'How long does a home deep cleaning take?',
          a: 'Depending on the BHK size (1 BHK to 4 BHK), it typically takes between 4 to 8 hours with our professional team of 2-4 cleaners.'
        },
        {
          q: 'Do I need to provide any cleaning materials?',
          a: 'No, our team arrives fully equipped with professional machines, eco-safe cleaning solutions, microfiber cloths, and tools.'
        }
      ]
    },
    {
      id: 'kitchen-deep-cleaning',
      slug: 'kitchen-cleaning',
      title: 'Kitchen Deep Cleaning',
      shortDescription: 'Remove tough oil stains, grease, chimney grime and sparkling clean all counters.',
      description: 'Kitchens accumulate grease and food residue rapidly. Our kitchen deep cleaning tackles chimney degreasing, gas stove cleaning, tile scrubbing, and cabinet exterior sanitation.',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200',
      duration: '3 - 5 Hours',
      benefits: [
        'Complete removal of sticky oil and grease from chimneys and exhaust fans',
        'Sanitized gas hob, burners, and kitchen platform',
        'Clean, stain-free wall tiles and sink',
        'Pest-deterrent deep cleaning and disinfection'
      ],
      process: [
        'Application of heavy-duty degreasers on chimney and stove',
        'Soaking and scrubbing of gas burner grates',
        'Tile scrubbing and grout cleaning',
        'Wiping and sanitizing all kitchen platform areas and sink'
      ],
      inclusions: [
        'Chimney hood and mesh degreasing',
        'Gas stove and burner cleaning',
        'Exhaust fan cleaning',
        'Wall tile degreasing and scrubbing',
        'Sink and tap descaling and shining',
        'Exterior cabinet wiping'
      ],
      faq: [
        {
          q: 'Does kitchen deep cleaning include interior cabinet cleaning?',
          a: 'Interior cabinet cleaning can be included upon request when the cabinets are emptied prior to the service.'
        }
      ]
    },
    {
      id: 'bathroom-deep-cleaning',
      slug: 'bathroom-cleaning',
      title: 'Bathroom Deep Cleaning',
      shortDescription: 'Descaling, tile scrubbing, bowl sanitization and sparkling glass partitions.',
      description: 'Restore your bathrooms to pristine condition. We remove hard water stains, calcium buildup, soap scum, and sanitize sanitary fixtures, tiles, and floors.',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200',
      duration: '2 - 3 Hours',
      benefits: [
        'Removes stubborn water stain marks and hard water scale',
        'Deep sanitization and disinfection of toilet bowls and washbasins',
        'Shining taps, showerheads, and glass partitions',
        'Fungus and mold removal from tile joints'
      ],
      process: [
        'Descaling solution application on taps, showerheads, and glass',
        'Machine scrubbing of floor and wall tiles',
        'Sanitization of toilet bowl and seat',
        'Mirror and glass polishing'
      ],
      inclusions: [
        'Toilet bowl descaling and disinfection',
        'Washbasin and vanity cleaning',
        'Tap and showerhead descaling',
        'Floor and wall tile scrubbing',
        'Mirror cleaning and water spot removal'
      ],
      faq: [
        {
          q: 'Will hard water stains on bathroom tiles be completely removed?',
          a: 'Yes, our specialized descaling formulations significantly reduce or eliminate hard water scale depending on surface age.'
        }
      ]
    },
    {
      id: 'sofa-cleaning',
      slug: 'sofa-cleaning',
      title: 'Sofa Cleaning',
      shortDescription: 'Shampooing, deep vacuuming and stain removal for fabric and leather sofas.',
      description: 'Revive your upholstery with our professional sofa shampooing and stain extraction service. We remove embedded dust, sweat marks, pet hair, and localized stains.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200',
      duration: '2 - 4 Hours',
      benefits: [
        'Eliminates dust mites, allergens, and bacteria',
        'Removes tough stains and refreshes fabric colors',
        'Gentle care for delicate fabric and leather upholstery',
        'Quick drying extraction technology'
      ],
      process: [
        'Thorough dry vacuuming to extract loose dust and crumbs',
        'Pre-treatment of stubborn spots and stains',
        'Foam shampooing and gentle machine brushing',
        'Extraction of dirty moisture using high-suction vacuum'
      ],
      inclusions: [
        'Deep dry vacuuming',
        'Shampoo scrubbing for fabric sofas',
        'Conditioning and cleaning for leather sofas',
        'Stain treatment where possible'
      ],
      faq: [
        {
          q: 'How long does it take for the sofa to dry after cleaning?',
          a: 'Typically, sofas dry within 4 to 6 hours in ventilated indoor conditions.'
        }
      ]
    },
    {
      id: 'carpet-cleaning',
      slug: 'carpet-cleaning',
      title: 'Carpet Cleaning',
      shortDescription: 'Deep steam shampooing and dirt extraction for fresh, allergen-free carpets.',
      description: 'Carpets trap dust, grit, and allergens deep within their fibers. Our professional carpet cleaning lifts embedded dirt and restores plushness and freshness.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      duration: '2 - 3 Hours',
      benefits: [
        'Removes deep-seated dirt and allergens',
        'Eliminates unpleasant odors',
        'Restores carpet pile texture and vibrancy'
      ],
      process: [
        'Power dry vacuuming',
        'Shampooing with rotary brush or extraction machine',
        'Moisture extraction'
      ],
      inclusions: [
        'Dry vacuuming',
        'Shampooing & stain extraction',
        'Odor neutralization'
      ],
      faq: [
        {
          q: 'Can all carpet stains be removed?',
          a: 'Most organic and mud stains are successfully removed. Permanent dye or chemical stains may have limitations.'
        }
      ]
    },
    {
      id: 'office-cleaning',
      slug: 'office-cleaning',
      title: 'Office Cleaning',
      shortDescription: 'Professional corporate and commercial workspace cleaning solutions in Surat.',
      description: 'Keep your workplace hygienic, organized, and welcoming for clients and employees. We offer customizable commercial cleaning schedules for offices, retail stores, and showrooms.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
      duration: 'Flexible',
      benefits: [
        'Professional work environment for employees and visitors',
        'Clean workstations, conference rooms, and reception areas',
        'Flexible timing (morning, evening, or weekend slots)'
      ],
      process: [
        'Site assessment and custom checklist creation',
        'Workstation dusting and computer screen cleaning',
        'Floor polishing and restroom sanitization'
      ],
      inclusions: [
        'Workstation dusting',
        'Glass door and window cleaning',
        'Floor sweeping and mopping',
        'Restroom disinfection'
      ],
      faq: [
        {
          q: 'Do you offer contract-based monthly office cleaning?',
          a: 'Yes, we provide both one-time deep cleaning and regular weekly/monthly maintenance contracts for offices in Surat.'
        }
      ]
    }
  ],
  blogs: [
    {
      id: '10-essential-home-cleaning-tips',
      slug: '10-essential-home-cleaning-tips-surat',
      title: '10 Essential Home Cleaning Tips for a Spotless Home in Surat',
      category: 'Home Cleaning Tips',
      date: 'June 12, 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=1200',
      excerpt: 'Discover practical home cleaning routines and professional tricks to keep your house immaculate in Surat’s climate.',
      content: `Maintaining a clean home in Surat requires balancing coastal humidity and daily dust. Here are 10 essential tips:\n\n1. Adopt a Top-to-Bottom Rule: Always dust ceilings, fans, and upper shelves before cleaning floors so debris falls downward.\n2. Use Microfiber Cloths: Microfiber traps dust effectively without scratching delicate wooden surfaces.\n3. Keep Entryways Clean: Place doormats at every entrance to minimize dust tracking into your living room.\n4. Ventilate Daily: Open windows early in the morning to allow fresh air circulation.\n5. Deep Clean Kitchen Grease Promptly: Wipe stovetops and chimneys immediately after cooking to prevent stubborn buildup.\n6. Schedule Professional Deep Cleaning: Book seasonal deep cleaning with H&D House Cleaning Services for hard-to-reach areas.\n7. Declutter Regularly: Fewer items mean less surface area for dust accumulation.\n8. Clean Bathroom Tiles Weekly: Prevent soap scum buildup with regular scrubbing.\n9. Vacuum Upholstery: Use vacuum attachments on sofas and mattresses monthly.\n10. Establish a Daily 15-Minute Tidy-up Habit.`
    },
    {
      id: 'why-professional-deep-cleaning-is-important',
      slug: 'why-professional-deep-cleaning-is-important',
      title: 'Why Professional Deep Cleaning Is Important for Your Home',
      category: 'Deep Cleaning Guides',
      date: 'May 28, 2026',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=1200',
      excerpt: 'Regular sweeping isn’t enough. Learn why professional deep cleaning protects your health and home longevity.',
      content: `Standard daily sweeping and mopping only address surface-level dust. Professional deep cleaning targets hidden allergens, grease behind kitchen appliances, and mineral deposits in bathrooms.\n\nKey Benefits:\n- Healthier Indoor Air: Eliminates dust mites, pet dander, and mold spores.\n- Surface Longevity: Prevents permanent corrosion on tiles, taps, and wooden fixtures.\n- Stress Reduction: Enjoy an immaculate living space without spending your entire weekend scrubbing.`
    }
  ],
  testimonials: [
    {
      id: '1',
      name: 'Ramesh Patel',
      location: 'Vesu, Surat',
      rating: 5,
      comment: 'H&D House Cleaning Services did an exceptional job with our 3 BHK deep cleaning before our housewarming. Very professional team and punctual!',
      date: 'Last week'
    },
    {
      id: '2',
      name: 'Pooja Desai',
      location: 'Piplod, Surat',
      rating: 5,
      comment: 'Their kitchen and bathroom cleaning service is outstanding. All the stubborn oil stains and hard water marks are completely gone. Highly recommended!',
      date: '2 weeks ago'
    },
    {
      id: '3',
      name: 'Dr. Manish Shah',
      location: 'Adajan, Surat',
      rating: 5,
      comment: 'Very thorough sofa and carpet shampooing. They arrived right on time with professional equipment and restored our living room furniture completely.',
      date: '3 weeks ago'
    },
    {
      id: '4',
      name: 'Ketan Contractor',
      location: 'City Light, Surat',
      rating: 5,
      comment: 'Excellent office cleaning service! Our commercial workspace looks immaculate and pristine. The staff is well-trained and courteous.',
      date: 'A month ago'
    }
  ],
  gallery: {
    beforeAfter: [],
    reels: [
      {
        id: '1',
        title: 'Complete 3 BHK Deep Cleaning in Vesu',
        videoUrl: 'https://www.instagram.com/reel/example1/',
        thumbnail: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=600'
      }
    ]
  },
  bookings: [
    {
      id: 'HD-9824',
      service: 'Home Deep Cleaning',
      propertyType: '3 BHK',
      propertySize: '3 BHK',
      rooms: '4 Rooms + 3 Bathrooms',
      date: '2026-12-20',
      time: '09:30 AM',
      flexible: 'Yes',
      name: 'Rajesh Mehta',
      phone: '+91 98765 43210',
      email: 'rajesh.mehta@example.com',
      address: 'Flat 402, Sunshine Residency, Althan, Surat',
      notes: 'Please bring ladder for high ceilings.',
      status: 'Pending',
      createdAt: new Date().toISOString()
    }
  ],
  inquiries: [
    {
      id: 'INQ-101',
      name: 'Kiran Shah',
      phone: '+91 99000 11223',
      email: 'kiran.shah@example.com',
      service: 'Home Deep Cleaning',
      message: 'Need quotation for 3 BHK in Vesu.',
      createdAt: new Date().toISOString()
    }
  ],
  settings: {
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.439853926831!2d72.7842!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04dec81432f89%3A0x8031548e678a1a38!2sPiplod%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin',
    heroImages: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000'
    ]
  }
};

if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), 'utf-8');
}

const readDb = () => {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(data);
    if (!parsed.inquiries) parsed.inquiries = [];
    if (!parsed.settings) parsed.settings = defaultDb.settings;
    if (!parsed.settings.heroImages) parsed.settings.heroImages = defaultDb.settings.heroImages;
    if (!parsed.gallery) parsed.gallery = defaultDb.gallery;
    if (!parsed.gallery.reels) parsed.gallery.reels = defaultDb.gallery.reels;
    if (!parsed.testimonials || parsed.testimonials.length < 4) parsed.testimonials = defaultDb.testimonials;
    if (!parsed.services) parsed.services = defaultDb.services;
    if (!parsed.blogs) parsed.blogs = defaultDb.blogs;
    return parsed;
  } catch (e) {
    return defaultDb;
  }
};

const writeDb = (data: any) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  app.get('/api/data', (req, res) => {
    res.json(readDb());
  });

  // Bookings
  app.get('/api/bookings', (req, res) => {
    const db = readDb();
    res.json(db.bookings);
  });

  app.post('/api/bookings', (req, res) => {
    const db = readDb();
    const newBooking = {
      id: `HD-${Math.floor(1000 + Math.random() * 9000)}`,
      ...req.body,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    db.bookings.unshift(newBooking);
    writeDb(db);
    res.json({ success: true, booking: newBooking });
  });

  app.patch('/api/bookings/:id', (req, res) => {
    const db = readDb();
    const { id } = req.params;
    const { status } = req.body;
    const booking = db.bookings.find((b: any) => b.id === id);
    if (booking) {
      booking.status = status;
      writeDb(db);
      res.json({ success: true, booking });
    } else {
      res.status(404).json({ error: 'Booking not found' });
    }
  });

  // Inquiries
  app.get('/api/inquiries', (req, res) => {
    const db = readDb();
    res.json(db.inquiries);
  });

  app.post('/api/inquiries', (req, res) => {
    const db = readDb();
    const newInquiry = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      ...req.body,
      createdAt: new Date().toISOString()
    };
    db.inquiries.unshift(newInquiry);
    writeDb(db);
    res.json({ success: true, inquiry: newInquiry });
  });

  app.delete('/api/inquiries/:id', (req, res) => {
    const db = readDb();
    const { id } = req.params;
    db.inquiries = db.inquiries.filter((i: any) => i.id !== id);
    writeDb(db);
    res.json({ success: true });
  });

  // Settings (Map embed URL & heroImages)
  app.get('/api/settings', (req, res) => {
    const db = readDb();
    res.json(db.settings);
  });

  app.put('/api/settings', (req, res) => {
    const db = readDb();
    db.settings = { ...db.settings, ...req.body };
    writeDb(db);
    res.json({ success: true, settings: db.settings });
  });

  // Services CRUD
  app.post('/api/services', (req, res) => {
    try {
      const db = readDb();
      if (!db.services) db.services = defaultDb.services;
      const newService = {
        id: (req.body.title || 'service').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        slug: (req.body.title || 'service').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        ...req.body
      };
      db.services.push(newService);
      writeDb(db);
      res.json({ success: true, service: newService });
    } catch (err) {
      console.error('Error adding service:', err);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  app.put('/api/services/:id', (req, res) => {
    const db = readDb();
    const { id } = req.params;
    const index = db.services.findIndex((s: any) => s.id === id || s.slug === id);
    if (index !== -1) {
      db.services[index] = { ...db.services[index], ...req.body };
      writeDb(db);
      res.json({ success: true, service: db.services[index] });
    } else {
      res.status(404).json({ error: 'Service not found' });
    }
  });

  app.delete('/api/services/:id', (req, res) => {
    const db = readDb();
    const { id } = req.params;
    db.services = db.services.filter((s: any) => s.id !== id && s.slug !== id);
    writeDb(db);
    res.json({ success: true });
  });

  // Blogs CRUD
  app.post('/api/blogs', (req, res) => {
    const db = readDb();
    const newBlog = {
      id: req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40),
      slug: req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40),
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      readTime: '4 min read',
      ...req.body
    };
    db.blogs.unshift(newBlog);
    writeDb(db);
    res.json({ success: true, blog: newBlog });
  });

  app.put('/api/blogs/:id', (req, res) => {
    const db = readDb();
    const { id } = req.params;
    const index = db.blogs.findIndex((b: any) => b.id === id || b.slug === id);
    if (index !== -1) {
      db.blogs[index] = { ...db.blogs[index], ...req.body };
      writeDb(db);
      res.json({ success: true, blog: db.blogs[index] });
    } else {
      res.status(404).json({ error: 'Blog not found' });
    }
  });

  app.delete('/api/blogs/:id', (req, res) => {
    const db = readDb();
    const { id } = req.params;
    db.blogs = db.blogs.filter((b: any) => b.id !== id && b.slug !== id);
    writeDb(db);
    res.json({ success: true });
  });

  // Reels CRUD
  app.post('/api/reels', (req, res) => {
    try {
      const db = readDb();
      if (!db.gallery) db.gallery = { beforeAfter: [], reels: [] };
      if (!db.gallery.reels) db.gallery.reels = [];
      const newReel = {
        id: Date.now().toString(),
        ...req.body
      };
      db.gallery.reels.unshift(newReel);
      writeDb(db);
      res.json({ success: true, reel: newReel });
    } catch (err) {
      console.error('Error adding reel:', err);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  app.delete('/api/reels/:id', (req, res) => {
    try {
      const db = readDb();
      const { id } = req.params;
      if (!db.gallery) db.gallery = { beforeAfter: [], reels: [] };
      if (!db.gallery.reels) db.gallery.reels = [];
      db.gallery.reels = db.gallery.reels.filter((r: any) => String(r.id) !== String(id));
      writeDb(db);
      res.json({ success: true });
    } catch (err) {
      console.error('Error deleting reel:', err);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  // Testimonials CRUD
  app.post('/api/testimonials', (req, res) => {
    try {
      const db = readDb();
      if (!db.testimonials) db.testimonials = [];
      const newTestimonial = {
        id: Date.now().toString(),
        date: 'Just now',
        ...req.body
      };
      db.testimonials.unshift(newTestimonial);
      writeDb(db);
      res.json({ success: true, testimonial: newTestimonial });
    } catch (err) {
      console.error('Error adding testimonial:', err);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });

  app.delete('/api/testimonials/:id', (req, res) => {
    try {
      const db = readDb();
      const { id } = req.params;
      if (!db.testimonials) db.testimonials = [];
      db.testimonials = db.testimonials.filter((t: any) => String(t.id) !== String(id));
      writeDb(db);
      res.json({ success: true });
    } catch (err) {
      console.error('Error deleting testimonial:', err);
      res.status(500).json({ success: false, error: 'Internal server error' });
    }
  });



  // Admin Login with requested credentials
  app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    const cleanUser = (username || '').trim();
    const cleanPass = (password || '').trim();
    if (cleanUser === 'h.dcleaningservice2026@gmail.com' && cleanPass === 'ABhd@123') {
      res.json({ success: true, token: 'hd-admin-token-secure-999' });
    } else {
      res.status(401).json({ success: false, error: 'Invalid username or password' });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production' || fs.existsSync(path.join(__dirname, 'dist/index.html'));

  if (isProduction) {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) {
        return next();
      }
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`H&D House Cleaning Services server running on port ${PORT}`);
  });
}

startServer();
