// ==========================================
// SITE CONFIGURATION
// Stewart Construction & Management, Inc. — Gainesville, FL
// ==========================================

const CONFIG = {
  // ================================
  // BRAND IDENTITY
  // ================================
  brand: {
    name: "Stewart Construction & Management, Inc.",
    companySlug: "stewart-construction",
    tagline: "Gainesville's Trusted General Contractor",
    phone: "(352) 871-7334",
    phoneRaw: "3528717334",
    email: "info@stewartconstructionfl.com",
    domain: "stewartconstructionfl.com",
    trade: "General Contracting",
    tradeType: "General Contractor",
    city: "Gainesville",
    state: "FL",
    address: "4128 NW 47 Pl, Gainesville, FL 32606",
    fullAddress: "4128 NW 47 Pl, Gainesville, FL 32606",
    hours: "Mon–Sat 8AM–5PM",
    license: "Licensed & Insured",
    logo: "assets/clients/active/logo.svg",
    logoIcon: "home",
    favicon: "/favicon.svg",
    yearEstablished: "",
    googleBusinessUrl: "",
    showAddress: true,
  },

  // ================================
  // THEME & COLORS
  // ================================
  theme: {
    primaryColor: "#2B3A42",
    primaryDark: "#1A2830",
    primaryLight: "#3D5060",
    accentColor: "#C17B2E",
    accentDark: "#A56820",
    accentLight: "#D89548",
    gold: "#C17B2E",
    green: "#28A745",
    gradientPrimary: "#2B3A42",
    gradientAccent: "#C17B2E",
    glassBg: "rgba(255, 255, 255, 1)",
    shadowSoft: "0 4px 20px rgba(0, 0, 0, 0.08)",
    shadowMedium: "0 8px 30px rgba(0, 0, 0, 0.12)",
    shadowStrong: "0 15px 50px rgba(0, 0, 0, 0.15)",
  },

  // ================================
  // NAVIGATION
  // ================================
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "Contact", href: "contact.html" },
  ],

  // ================================
  // TOP BAR
  // ================================
  topBar: {
    emergencyText: "Quality Construction & Remodeling",
    showAddress: true,
    showHours: true,
    phoneLabel: "Call Now - Free Estimate",
  },

  // ==========================================
  // PROMO BANNER
  // ==========================================
  promoBanner: {
    enabled: false,
    text: "",
    linkText: "",
    linkHref: "#quote",
  },

  // ==========================================
  // TRUST LOGOS
  // ==========================================
  trustLogos: {
    enabled: true,
    title: "Trusted & Certified",
    logos: [
      { name: "Google", rating: "4.7" },
      { name: "BBB", rating: "A+" },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  // ==========================================
  // SEO
  // ==========================================
  seo: {
    home: {
      title: "Stewart Construction & Management | General Contractor in Gainesville, FL",
      description: "Gainesville's trusted general contractor. Kitchen & bathroom remodeling, home additions, new construction, and custom carpentry. 4.7★ on Google. Call (352) 871-7334",
    },
    about: {
      title: "About Us | Stewart Construction & Management — Gainesville, FL",
      description: "Meet the Stewart Construction team — serving Gainesville and Alachua County with expert construction and remodeling. 4.7 stars on Google with 13 reviews.",
    },
    services: {
      title: "Construction Services | Stewart Construction — Gainesville, FL",
      description: "Complete construction and remodeling services: kitchens, bathrooms, home additions, custom carpentry, flooring, and more in Gainesville and Alachua County.",
    },
    contact: {
      title: "Contact | Stewart Construction & Management — Gainesville, FL",
      description: "Need a general contractor in Gainesville? Call (352) 871-7334 or request a free estimate online. Quality craftsmanship guaranteed.",
    },
    serviceArea: {
      title: "Service Areas | Stewart Construction & Management — Gainesville, FL",
      description: "General contracting and remodeling services in Gainesville, Alachua, Newberry, High Springs, and throughout Alachua County.",
    },
    ourWork: {
      title: "Our Work | Stewart Construction & Management — Gainesville, FL",
      description: "See examples of our recent construction and remodeling projects in Gainesville and Alachua County. Kitchens, bathrooms, custom carpentry, and more.",
    },
  },

  // ==========================================
  // IMAGES
  // ==========================================
  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/unnamed (1).webp",
    about: "/assets/clients/active/unnamed (5).webp",
    whyUs: "/assets/clients/active/unnamed (3).webp",
    contact: "/assets/clients/active/unnamed.webp",
    og: "/assets/clients/active/unnamed (1).webp",
    favicon: "/favicon.svg",

    services: {
      "kitchen-remodeling": "/assets/clients/active/unnamed (1).webp",
      "bathroom-remodeling": "/assets/clients/active/unnamed.webp",
      "home-additions": "/assets/clients/active/unnamed (2).webp",
      "new-construction": "/assets/clients/active/unnamed (4).webp",
      "flooring-tile": "/assets/clients/active/unnamed (3).webp",
      "custom-carpentry": "/assets/clients/active/unnamed (6).webp",
      "interior-renovations": "/assets/clients/active/unnamed (5).webp",
      "exterior-renovations": "/assets/clients/active/unnamed (2).webp",
    },

    gallery: {
      enabled: true,
      title: "Recent Work",
      subtitle: "Real projects completed for Alachua County homeowners",
      items: [
        { src: "/assets/clients/active/unnamed (1).webp", alt: "Kitchen remodel with quartz countertops and black beam ceiling" },
        { src: "/assets/clients/active/unnamed.webp", alt: "Custom bathroom with geometric tile shower" },
        { src: "/assets/clients/active/unnamed (5).webp", alt: "Classic kitchen with pendant lights and hardwood floors" },
        { src: "/assets/clients/active/unnamed (3).webp", alt: "Subway tile shower with mosaic floor" },
        { src: "/assets/clients/active/unnamed (4).webp", alt: "Full kitchen remodel with white cabinets and quartz" },
        { src: "/assets/clients/active/unnamed (2).webp", alt: "Open concept kitchen with wood island and exposed beams" },
        { src: "/assets/clients/active/unnamed (6).webp", alt: "Custom built-in shelving with barn door" },
      ],
    },
    fallback: "/assets/clients/active/unnamed (1).webp",
  },

  // ==========================================
  // HERO
  // ==========================================
  hero: {
    label: "Gainesville's Trusted Contractor",
    badge: "Licensed & Insured",
    headline: "Build It Right",
    headlineAccent: "The First Time",
    subhead: "From stunning kitchen remodels to custom home additions — we deliver expert construction with quality materials and craftsmanship you can trust.",
    features: [
      "Free Estimates",
      "4.7 Star Rated",
      "Kitchen & Bath Specialists"
    ],
    trustStrip: {
      enabled: true,
      items: [
        "Licensed & Insured",
        "4.7 ★ Google Rating",
        "13 Five-Star Reviews",
        "Quality Craftsmanship",
        "Serving All of Alachua County",
      ],
    },
    guaranteeBadge: {
      enabled: false,
      text: "",
      subtext: "",
    },
    ctaPrimary: {
      text: "Get a Free Estimate",
      href: "#quote",
    },
  },

  // ==========================================
  // LEAD CAPTURE FORM
  // ==========================================
  form: {
    title: "Get a Free Estimate",
    subtitle: "Tell us about your project and we'll get back to you fast.",
    formTitle: "Get Your Free Estimate",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Fast Response Time",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Estimate",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What's the project? (kitchen remodel, bathroom update, home addition, custom carpentry, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "https://services.leadconnectorhq.com/hooks/REPLACE_WITH_YOUR_WEBHOOK",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(352) 871-7334", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: [
      "Free Estimates",
      "Quality Craftsmanship",
      "Licensed & Insured",
      "Satisfaction Guaranteed",
    ],
  },

  // ==========================================
  // TRUST BADGES
  // ==========================================
  trustBadges: [
    { icon: "users", text: "Expert Team" },
    { icon: "star", text: "4.7 Star Rated" },
    { icon: "clock", text: "On-Time Delivery" },
    { icon: "check", text: "Satisfaction Guaranteed" },
  ],

  // ==========================================
  // SERVICES
  // ==========================================
  services: {
    title: "Our Services",
    subtitle: "Complete construction and remodeling services for Gainesville and Alachua County homeowners",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "kitchen-remodeling",
        title: "Kitchen Remodeling",
        shortDesc: "Complete kitchen renovations — cabinets, countertops, islands, and full layout redesigns.",
        fullDesc: "Transform your kitchen with expert design and quality construction. From quartz countertop islands to custom cabinetry and modern backsplashes, we build kitchens that are beautiful and functional.",
        icon: "home",
        image: "/assets/clients/active/unnamed (1).webp",
        features: [
          "Custom Cabinetry",
          "Quartz & Granite Countertops",
          "Island & Layout Design",
          "Full Gut Renovations",
        ],
      },
      {
        id: "bathroom-remodeling",
        title: "Bathroom Remodeling",
        shortDesc: "Custom tile work, glass showers, vanities, and complete bathroom renovations.",
        fullDesc: "Create your dream bathroom with custom tile work, frameless glass showers, modern vanities, and premium fixtures. From powder rooms to master baths, we deliver stunning results on every project.",
        icon: "droplet",
        image: "/assets/clients/active/unnamed.webp",
        features: [
          "Custom Tile & Mosaic",
          "Glass Shower Enclosures",
          "Vanity Installation",
          "Full Bath Renovations",
        ],
      },
      {
        id: "home-additions",
        title: "Home Additions",
        shortDesc: "Room additions, sunrooms, and expanded living spaces built to code.",
        fullDesc: "Need more space? We design and build home additions that blend seamlessly with your existing structure. From extra bedrooms to sunrooms and bonus spaces, we handle everything from permits to final finishes.",
        icon: "grid",
        image: "/assets/clients/active/unnamed (2).webp",
        features: [
          "Room Additions",
          "Sunrooms & Enclosed Porches",
          "Second Story Additions",
          "Permit Management",
        ],
      },
      {
        id: "new-construction",
        title: "New Construction",
        shortDesc: "Custom home building from foundation to finish.",
        fullDesc: "Build your dream home from the ground up. We manage every phase of new construction — from site prep and foundation to framing, finishes, and final walkthrough. Quality materials and expert craftsmanship throughout.",
        icon: "settings",
        image: "/assets/clients/active/unnamed (4).webp",
        features: [
          "Custom Home Building",
          "Foundation to Finish",
          "Project Management",
          "Quality Materials",
        ],
      },
      {
        id: "flooring-tile",
        title: "Flooring & Tile",
        shortDesc: "Hardwood, tile, luxury vinyl, and custom flooring installation.",
        fullDesc: "Beautiful floors set the foundation for every room. We install all flooring types — hardwood, porcelain tile, luxury vinyl plank, and custom mosaic patterns. Precise cuts and seamless transitions throughout your home.",
        icon: "grid",
        image: "/assets/clients/active/unnamed (3).webp",
        features: [
          "Hardwood & Laminate",
          "Porcelain & Ceramic Tile",
          "Luxury Vinyl Plank",
          "Custom Patterns & Mosaic",
        ],
      },
      {
        id: "custom-carpentry",
        title: "Custom Carpentry",
        shortDesc: "Built-in shelving, barn doors, trim work, and custom woodworking.",
        fullDesc: "Add character and function to your home with custom carpentry. We build floating shelves, barn doors, crown molding, wainscoting, and custom storage solutions — all crafted with care and precision.",
        icon: "tool",
        image: "/assets/clients/active/unnamed (6).webp",
        features: [
          "Built-In Shelving",
          "Barn Doors",
          "Crown Molding & Trim",
          "Custom Storage Solutions",
        ],
      },
      {
        id: "interior-renovations",
        title: "Interior Renovations",
        shortDesc: "Whole-home interior updates, open-concept conversions, and modern upgrades.",
        fullDesc: "Modernize your home with expert interior renovations. We handle open-concept conversions, room reconfiguration, lighting upgrades, and complete interior transformations that bring your vision to life.",
        icon: "star",
        image: "/assets/clients/active/unnamed (5).webp",
        features: [
          "Open-Concept Conversions",
          "Lighting & Electrical",
          "Drywall & Painting",
          "Complete Interior Updates",
        ],
      },
      {
        id: "exterior-renovations",
        title: "Exterior Renovations",
        shortDesc: "Siding, decks, porches, and exterior upgrades that boost curb appeal.",
        fullDesc: "Upgrade your home's exterior with quality construction. From new siding and deck builds to porch enclosures and exterior painting, we improve your home's curb appeal and value.",
        icon: "sun",
        image: "/assets/clients/active/unnamed (2).webp",
        features: [
          "Siding & Facades",
          "Deck & Porch Construction",
          "Exterior Painting",
          "Curb Appeal Upgrades",
        ],
      },
    ],
  },

  // ==========================================
  // PROCESS / HOW IT WORKS
  // ==========================================
  process: {
    label: "How It Works",
    title: "Simple & Easy Process",
    steps: [
      {
        number: "1",
        title: "Call or Text Us",
        desc: "Tell us about your project. We'll give you an honest assessment and schedule a time for a consultation.",
      },
      {
        number: "2",
        title: "Free Consultation",
        desc: "We visit your home, discuss your vision, review the scope, and provide a detailed written estimate.",
      },
      {
        number: "3",
        title: "Expert Construction",
        desc: "Our team builds it right — on time, on budget, and to the highest standards. We don't leave until you're happy.",
      },
    ],
  },

  // ==========================================
  // WHY CHOOSE US
  // ==========================================
  whyUs: {
    title: "Why Choose Stewart Construction",
    subtitle: "Quality construction, honest pricing, and results that speak for themselves.",
    image: null,
    items: [
      {
        icon: "users",
        title: "Expert Builders",
        description: "A skilled team with the experience and tools to handle any construction or remodeling project — big or small.",
      },
      {
        icon: "star",
        title: "4.7 Star Rating",
        description: "13 reviews on Google. Our customers trust us to deliver quality work on time and on budget.",
      },
      {
        icon: "clock",
        title: "On-Time & On-Budget",
        description: "We respect your time and your investment. Clear timelines, transparent pricing, and no surprises.",
      },
      {
        icon: "check",
        title: "Quality Guaranteed",
        description: "Premium materials, expert craftsmanship, and attention to detail on every project. Your satisfaction is guaranteed.",
      },
    ],
  },

  // ==========================================
  // OUR WORK / GALLERY
  // ==========================================
  ourWork: {
    label: "Our Work",
    title: "Recent Projects",
    subtitle: "See the quality and craftsmanship we bring to every project.",
  },

  // ==========================================
  // STATISTICS
  // ==========================================
  stats: [
    { value: "13+", label: "Google Reviews" },
    { value: "4.7", label: "Google Rating" },
    { value: "100%", label: "Satisfaction Rate" },
    { value: "Free", label: "Estimates" },
  ],

  // ==========================================
  // REVIEWS
  // ==========================================
  reviews: {
    title: "What Gainesville Homeowners Say",
    subtitle: "Real reviews from real customers",
    google: {
      enabled: true,
      rating: 4.7,
      reviewCount: 13,
      url: "",
    },
    items: [
      {
        text: "Stewart Construction did an amazing job on our kitchen remodel. The quartz countertops and cabinets look incredible. Highly recommend!",
        author: "Google Reviewer",
        location: "Gainesville, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Professional, reliable, and the quality of work is outstanding. Our bathroom renovation exceeded our expectations.",
        author: "Google Reviewer",
        location: "Gainesville, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Great communication from start to finish. They stayed on budget and delivered exactly what they promised. Would hire again.",
        author: "Google Reviewer",
        location: "Gainesville, FL",
        rating: 5,
        avatar: null,
      },
    ],
  },

  // ==========================================
  // CTA SECTION
  // ==========================================
  cta: {
    title: "Ready to Start Your Project?",
    subtitle: "Call or text us — let's build something great together.",
    buttonText: "Get a Free Estimate",
    buttonLink: "contact.html",
    showPhone: true,
  },

  // ==========================================
  // FAQ
  // ==========================================
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Got questions? We've got answers.",
    items: [
      {
        question: "What types of projects do you handle?",
        answer: "We handle kitchen and bathroom remodels, home additions, new construction, custom carpentry, flooring, and general interior and exterior renovations.",
      },
      {
        question: "Do you offer free estimates?",
        answer: "Yes. We'll visit your home, discuss your project, and provide a detailed written estimate — no obligation, no pressure.",
      },
      {
        question: "How long does a kitchen remodel take?",
        answer: "It depends on the scope. A cabinet and countertop update might take 1-2 weeks, while a full gut renovation typically takes 4-6 weeks. We'll give you a clear timeline upfront.",
      },
      {
        question: "What areas do you serve?",
        answer: "We serve all of Alachua County including Gainesville, Alachua, Newberry, High Springs, Archer, Hawthorne, Micanopy, and surrounding areas.",
      },
      {
        question: "Are you licensed and insured?",
        answer: "Yes. Stewart Construction & Management, Inc. is fully licensed and insured in the state of Florida.",
      },
      {
        question: "Do you handle permits?",
        answer: "Yes. For projects that require permits, we manage the entire permitting process so you don't have to worry about it.",
      },
      {
        question: "Can I see examples of your work?",
        answer: "Absolutely. Check out our Our Work page for photos of recent projects, or ask us for references from past clients in your area.",
      },
    ],
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer: {
    description: "Gainesville's trusted general contractor. Kitchen & bathroom remodeling, home additions, new construction, custom carpentry, and more. Serving Gainesville and all of Alachua County.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "", icon: "facebook" },
      { platform: "instagram", url: "", icon: "instagram" },
      { platform: "google", url: "", icon: "google" },
    ],
  },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about: {
    title: "About Stewart Construction & Management",
    subtitle: "Expert construction and remodeling for Alachua County",
    story: {
      title: "Our Story",
      image: null,
      paragraphs: [
        "Stewart Construction & Management, Inc. is a full-service general contractor based in Gainesville, Florida. We specialize in kitchen and bathroom remodeling, home additions, new construction, and custom carpentry.",
        "Our team brings years of hands-on experience and a commitment to quality on every project. From stunning quartz countertop kitchens to custom tile showers and built-in cabinetry, we build with precision and pride.",
        "With a 4.7-star rating on Google and 13 reviews, our reputation speaks for itself. We believe in honest pricing, clear communication, and delivering results that exceed expectations.",
      ],
    },
    values: {
      title: "Why We're Different",
      subtitle: "What sets Stewart Construction apart",
      items: [
        {
          icon: "users",
          title: "Expert Team",
          description: "Skilled builders and craftsmen with the experience to handle any construction challenge.",
        },
        {
          icon: "star",
          title: "Quality",
          description: "Premium materials, expert techniques, and finishes that stand the test of time.",
        },
        {
          icon: "check",
          title: "Trust",
          description: "4.7 stars on Google with 13+ reviews. Homeowners trust us with their biggest investments.",
        },
      ],
    },
    team: {
      title: "Meet Our Team",
      subtitle: "The experts behind Stewart Construction",
      showTeam: false,
      members: [],
    },
  },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact: {
    title: "Contact Us",
    subtitle: "Ready to start your project? We're a call or text away.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110670.8936128965!2d-82.45!3d29.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e8a30cbe3a2207%3A0xceaborec5e93f0a4!2sGainesville%2C%20FL!5e0!3m2!1sen!2sus",
    infoTitle: "Get In Touch",
    infoSubtitle: "Have a question about your project? We'd love to hear from you.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Saturday", time: "8:00 AM - 5:00 PM" },
      { days: "Sunday", time: "Closed" },
    ],
    emergencyNote: "Call or text anytime for project inquiries",
    formTitle: "Request a Free Estimate",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Project Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "Tell us about your project (kitchen remodel, bathroom update, home addition, etc.)", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Estimate",
  },

  // ==========================================
  // SERVICE AREA PAGE
  // ==========================================
  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Construction and remodeling services throughout Gainesville and Alachua County",
    description: "We provide expert construction and remodeling services throughout Alachua County and surrounding communities. If you don't see your area listed, give us a call — we may still be able to help!",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110670.8936128965!2d-82.45!3d29.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e8a30cbe3a2207%3A0xce0borec5e93f0a4!2sGainesville%2C%20FL!5e0!3m2!1sen!2sus",
    primaryAreas: {
      title: "Primary Service Areas",
      subtitle: "Fast response typically available",
      areas: [
        "Gainesville",
        "Alachua",
        "Newberry",
        "High Springs",
      ],
    },
    secondaryAreas: {
      title: "Extended Service Areas",
      subtitle: "Service available throughout Alachua County",
      areas: [
        "Archer",
        "Hawthorne",
        "Micanopy",
        "Waldo",
      ],
    },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  // ==========================================
  // INDIVIDUAL SERVICE AREA PAGES
  // ==========================================
  serviceAreas: [
    {
      id: "gainesville",
      name: "Gainesville",
      slug: "gainesville",
      headline: "General Contractor in Gainesville, FL",
      description: "Stewart Construction serves all of Gainesville with expert construction and remodeling. Kitchen remodels, bathroom renovations, home additions, and custom carpentry.",
      features: [
        "Free estimates",
        "Licensed & insured",
        "Quality craftsmanship",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Haile Plantation",
        "Tioga",
        "Duck Pond",
        "Millhopper",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Gainesville,+FL&output=embed",
    },
    {
      id: "alachua",
      name: "Alachua",
      slug: "alachua",
      headline: "General Contractor in Alachua, FL",
      description: "Professional construction and remodeling services in Alachua. Kitchen and bathroom renovations, home additions, and quality craftsmanship.",
      features: [
        "Free estimates",
        "On-time delivery",
        "Clean, professional work",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Turkey Creek",
        "Downtown Alachua",
        "San Felasco",
        "Hickory Hammock",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Alachua,+FL&output=embed",
    },
    {
      id: "newberry",
      name: "Newberry",
      slug: "newberry",
      headline: "General Contractor in Newberry, FL",
      description: "Expert construction and remodeling in Newberry. Full-service general contracting for kitchens, bathrooms, additions, and custom builds.",
      features: [
        "Free estimates",
        "Licensed & insured",
        "Quality materials",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown Newberry",
        "Jonesville",
        "Tioga",
        "Oak Park",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Newberry,+FL&output=embed",
    },
    {
      id: "high-springs",
      name: "High Springs",
      slug: "high-springs",
      headline: "General Contractor in High Springs, FL",
      description: "Trusted construction and remodeling services in High Springs. Kitchen remodels, bathroom renovations, and expert home improvements.",
      features: [
        "Free estimates",
        "Expert craftsmanship",
        "On-time completion",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown High Springs",
        "Poe Springs",
        "Ginnie Springs Area",
        "Fort White",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=High+Springs,+FL&output=embed",
    },
    {
      id: "archer",
      name: "Archer",
      slug: "archer",
      headline: "General Contractor in Archer, FL",
      description: "Quality construction and remodeling in Archer. From kitchen renovations to home additions, we build with care and precision.",
      features: [
        "Free estimates",
        "Licensed & insured",
        "Quality workmanship",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown Archer",
        "Bronson",
        "Williston",
        "Morriston",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Archer,+FL&output=embed",
    },
    {
      id: "hawthorne",
      name: "Hawthorne",
      slug: "hawthorne",
      headline: "General Contractor in Hawthorne, FL",
      description: "Professional construction services in Hawthorne. Kitchen and bathroom remodeling, home additions, and general contracting.",
      features: [
        "Free estimates",
        "On-time arrival",
        "Clean, professional work",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown Hawthorne",
        "Island Grove",
        "Lochloosa",
        "Cross Creek",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Hawthorne,+FL&output=embed",
    },
    {
      id: "micanopy",
      name: "Micanopy",
      slug: "micanopy",
      headline: "General Contractor in Micanopy, FL",
      description: "Expert construction and remodeling in Micanopy. Quality kitchen and bathroom renovations, custom carpentry, and home improvements.",
      features: [
        "Free estimates",
        "Historic home experience",
        "Quality craftsmanship",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown Micanopy",
        "Evinston",
        "McIntosh",
        "Orange Lake",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Micanopy,+FL&output=embed",
    },
    {
      id: "waldo",
      name: "Waldo",
      slug: "waldo",
      headline: "General Contractor in Waldo, FL",
      description: "Reliable construction and remodeling services in Waldo. Kitchen remodels, bathroom updates, flooring, and general home improvements.",
      features: [
        "Free estimates",
        "Fast scheduling",
        "Quality craftsmanship",
        "Satisfaction guaranteed",
      ],
      neighborhoods: [
        "Downtown Waldo",
        "Hampton",
        "Earleton",
        "Melrose",
      ],
      mapEmbedUrl: "https://www.google.com/maps?q=Waldo,+FL&output=embed",
    },
  ],

  // ==========================================
  // UI TEXT
  // ==========================================
  ui: {
    callNow: "Call Now",
    callNowShort: "Call Now",
    freeQuoteShort: "Free Estimate",
    phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Estimate",
    learnMore: "Learn More",
    viewAll: "View All",
    readMore: "Read More",
    submitForm: "Submit",
    loading: "Loading...",
    success: "Success!",
    error: "Something went wrong. Please try again.",
    required: "Required",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved.",
    emergencyService: "Quality Construction",
    freeEstimate: "Free Estimate",
    satisfactionGuarantee: "Satisfaction Guaranteed",
  },

  // ==========================================
  // TRACKING / ANALYTICS
  // ==========================================
  tracking: {
    gtm: "",
    ga4: "",
    fbPixel: "",
  },
};

// Make CONFIG globally available
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
