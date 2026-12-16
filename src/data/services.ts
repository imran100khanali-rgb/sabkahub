export type ServicePillar =
  | "Digital Marketing & SEO"
  | "Website Design & Development"
  | "Graphic Design & Branding"
  | "Video & Content";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  pillar: ServicePillar;
  tagline: string;
  shortDescription: string;
  overview: string;
  icon: string;
  image: string;
  ctaLabel: string;
  highlights: string[];
  deliverables: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export const servicePillars: {
  id: ServicePillar;
  title: string;
  description: string;
  slugs: string[];
}[] = [
  {
    id: "Digital Marketing & SEO",
    title: "Digital Marketing & SEO",
    description:
      "Build search visibility, attract relevant audiences, and generate qualified business enquiries across Google Search, Maps, AI discovery, and social platforms.",
    slugs: [
      "digital-marketing",
      "seo",
      "local-seo",
      "ai-seo-geo",
      "social-media-marketing",
      "google-ads",
    ],
  },
  {
    id: "Website Design & Development",
    title: "Website Design & Development",
    description:
      "Responsive, SEO-aware business websites, custom WordPress builds, and conversion-focused e-commerce stores engineered for clarity and speed.",
    slugs: [
      "website-development",
      "wordpress-development",
      "ecommerce-development",
    ],
  },
  {
    id: "Graphic Design & Branding",
    title: "Graphic Design & Branding",
    description:
      "Create a consistent, memorable visual identity through custom logo marks, brand guidelines, social creatives, brochures, and packaging.",
    slugs: ["graphic-design", "logo-design"],
  },
  {
    id: "Video & Content",
    title: "Video, Content & Messaging",
    description:
      "Communicate your brand with SEO-focused content, short-form Reels, promotional brand films, and permission-based Email & WhatsApp workflows.",
    slugs: ["video-editing", "content-marketing", "email-whatsapp-marketing"],
  },
];

export const services: ServiceItem[] = [
  {
    slug: "digital-marketing",
    title: "Digital Marketing Services",
    shortTitle: "Digital Marketing",
    pillar: "Digital Marketing & SEO",
    tagline: "Integrated strategies for online visibility and qualified enquiries",
    shortDescription:
      "Integrated digital strategies to improve online visibility, reach your target audience, and generate business enquiries across Ajmer, Jaipur, India, and global markets.",
    overview:
      "SAB KA HUB DIGITAL WORLD helps businesses, startups, and established brands grow online through strategic, data-driven digital marketing solutions. We align SEO, Local SEO, Google Ads, Meta Ads, social media marketing, and content strategy into one coordinated growth ecosystem.",
    icon: "TrendingUp",
    image: "/images/services/digital-marketing.jpg",
    ctaLabel: "Plan Your Marketing Strategy",
    highlights: [
      "Full-funnel SEO, paid ads & social media integration",
      "Transparent reporting & measurable campaign tracking",
      "Tailored for Ajmer, Jaipur, India & international markets",
      "Dedicated strategy, creative & technical execution under one roof",
    ],
    deliverables: [
      {
        title: "Search Engine & Local SEO",
        description:
          "Technical optimization, keyword strategy, and Google Business Profile management for organic search visibility.",
      },
      {
        title: "Social Media & Meta Advertising",
        description:
          "Platform-specific content calendars, Reels, community engagement, and targeted Facebook & Instagram campaigns.",
      },
      {
        title: "Google Ads & PPC Campaigns",
        description:
          "High-intent search, display, and YouTube campaigns built with conversion tracking and disciplined budget management.",
      },
      {
        title: "Content & AI Search Readiness",
        description:
          "SEO website copy, blog articles, and structured content prepared for Google Search and generative AI platforms.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Business & Market Audit",
        description:
          "We review your current website, brand positioning, competitors, and target audience across Ajmer, Jaipur, or global regions.",
      },
      {
        step: "02",
        title: "Channel & Strategy Roadmap",
        description:
          "We define the right mix of SEO, paid advertising, social media, and creative production aligned to your budget.",
      },
      {
        step: "03",
        title: "Creative & Campaign Execution",
        description:
          "Our designers, writers, and marketing specialists launch structured campaigns with tracking in place.",
      },
      {
        step: "04",
        title: "Performance Review & Optimization",
        description:
          "We monitor traffic, enquiries, and ad efficiency to refine messaging and improve ROI over time.",
      },
    ],
    faqs: [
      {
        question: "How do I choose which digital marketing channels I need?",
        answer:
          "During consultation, we evaluate your industry, sales cycle, location, and budget to recommend whether SEO, Local SEO, Google Ads, Social Media, or a combined approach fits best.",
      },
      {
        question: "Do you work with businesses outside Rajasthan?",
        answer:
          "Yes. While our offices are in Ajmer and Jaipur, we serve clients across India as well as international businesses in Dubai, the Bahamas, and global markets.",
      },
    ],
  },
  {
    slug: "seo",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "Search Engine Optimization",
    pillar: "Digital Marketing & SEO",
    tagline: "Sustainable organic visibility & technical search excellence",
    shortDescription:
      "Technical SEO, on-page optimization, keyword research, and content improvements built for long-term organic search visibility.",
    overview:
      "Having a website is not enough if potential customers cannot find you when searching on Google. At SAB KA HUB DIGITAL WORLD, we deliver structured, ethical SEO combining technical audits, search-intent keyword mapping, on-page optimization, and authoritative content improvements.",
    icon: "Search",
    image: "/images/services/seo.jpg",
    ctaLabel: "Request an SEO Audit",
    highlights: [
      "Comprehensive keyword research & competitor gap analysis",
      "Clean heading hierarchy, metadata & internal linking",
      "Technical crawlability, Core Web Vitals & schema markup",
      "Honest, sustainable optimization without spam tactics",
    ],
    deliverables: [
      {
        title: "Keyword Research & Mapping",
        description:
          "Identify high-intent commercial, informational, and local keywords matched to specific landing pages.",
      },
      {
        title: "On-Page SEO Optimization",
        description:
          "Optimize title tags, meta descriptions, H1–H3 structure, clean URLs, image alt text, and internal link architecture.",
      },
      {
        title: "Technical SEO Foundations",
        description:
          "Improve site speed, mobile responsiveness, XML sitemaps, robots directives, canonicals, and structured schema.",
      },
      {
        title: "Content SEO & Monitoring",
        description:
          "Expand service pages and helpful blog clusters with ongoing Search Console and analytics review.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Technical & Content Audit",
        description:
          "Inspect indexing, crawl health, page speed, and current keyword rankings.",
      },
      {
        step: "02",
        title: "Keyword & Page Architecture",
        description:
          "Map target search queries to existing and new service or guide pages.",
      },
      {
        step: "03",
        title: "On-Page & Schema Implementation",
        description:
          "Deploy optimized copy, structured metadata, and technical improvements.",
      },
      {
        step: "04",
        title: "Reporting & Iteration",
        description:
          "Track organic impressions, clicks, and conversions to refine priorities monthly.",
      },
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer:
          "SEO is a continuous process; meaningful improvements typically develop over several months depending on competition, site condition, and content quality.",
      },
      {
        question: "Do you guarantee #1 Google rankings?",
        answer:
          "No ethical agency can guarantee specific rankings because search algorithms and competition fluctuate. We focus on measurable technical, content, and visibility improvements.",
      },
    ],
  },
  {
    slug: "local-seo",
    title: "Local SEO & Google Business Profile",
    shortTitle: "Local SEO & GBP",
    pillar: "Digital Marketing & SEO",
    tagline: "Help nearby customers discover your business on Search & Maps",
    shortDescription:
      "Google Business Profile optimization, NAP consistency, and local search strategies for relevant nearby customer discovery in Ajmer, Jaipur, and beyond.",
    overview:
      "People searching for nearby services compare businesses, read reviews, check opening hours, and tap for directions or phone calls. We optimize your Google Business Profile and local website signals so nearby customers find accurate, trustworthy information.",
    icon: "MapPin",
    image: "/images/services/local-seo.jpg",
    ctaLabel: "Optimize Local Presence",
    highlights: [
      "Complete Google Business Profile setup & category optimization",
      "Accurate Name, Address & Phone (NAP) consistency",
      "Location-specific service pages & local keyword targeting",
      "Practical review request & response workflows",
    ],
    deliverables: [
      {
        title: "Google Business Profile Optimization",
        description:
          "Refine primary and secondary categories, business description, services list, attributes, photos, and hours.",
      },
      {
        title: "Local Website SEO",
        description:
          "Structure location-aware service pages with clear local schema, headings, and contact cues.",
      },
      {
        title: "NAP & Citation Review",
        description:
          "Audit business listings across directories to eliminate conflicting addresses or phone numbers.",
      },
      {
        title: "Google Posts & Review Strategy",
        description:
          "Plan consistent profile updates and ethical workflows for requesting and responding to genuine customer reviews.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Profile & Local Audit",
        description:
          "Review your current Google Business Profile, categories, citations, and local competitors.",
      },
      {
        step: "02",
        title: "Profile & Website Alignment",
        description:
          "Update GBP details and align local landing pages with city and service intent.",
      },
      {
        step: "03",
        title: "Citations & Local Signals",
        description:
          "Standardize directory information and implement LocalBusiness structured data.",
      },
      {
        step: "04",
        title: "Ongoing Updates & Insights",
        description:
          "Publish updates, upload authentic photos, and review calls, directions, and click trends.",
      },
    ],
    faqs: [
      {
        question: "Do you serve local businesses in both Ajmer and Jaipur?",
        answer:
          "Yes. We have offices in both Ajmer and Jaipur and specialize in helping local Rajasthan businesses improve their Google Search and Maps presence.",
      },
    ],
  },
  {
    slug: "ai-seo-geo",
    title: "AI SEO & Generative Engine Optimization (GEO)",
    shortTitle: "AI SEO & GEO",
    pillar: "Digital Marketing & SEO",
    tagline: "Prepare your brand for ChatGPT, Google AI, Gemini & Perplexity",
    shortDescription:
      "Structured, helpful content, entity clarity, and technical improvements designed for discoverability across evolving AI search experiences.",
    overview:
      "Search is evolving rapidly as buyers turn to AI assistants and answer engines alongside traditional search results. SAB KA HUB DIGITAL WORLD helps businesses strengthen entity clarity, structured data, and authoritative answer-focused content for AI-powered discovery.",
    icon: "Sparkles",
    image: "/images/services/ai-seo.jpg",
    ctaLabel: "Get an AI SEO Consultation",
    highlights: [
      "Entity clarity for your brand, founders, services & locations",
      "JSON-LD structured data (Organization, Service, FAQPage, Article)",
      "Question-led, well-cited & scannable content architecture",
      "Complements strong technical & organic SEO foundations",
    ],
    deliverables: [
      {
        title: "AI Search Readiness Audit",
        description:
          "Assess topical depth, entity consistency, crawl accessibility, and how clearly your expertise is communicated.",
      },
      {
        title: "Answer-Focused Content Planning",
        description:
          "Create concise, evidence-led guides, FAQs, and comparison blocks structured for human readers and AI retrieval.",
      },
      {
        title: "Entity & Schema Implementation",
        description:
          "Implement and validate machine-readable schema linking your brand, locations, and service offerings.",
      },
      {
        title: "Cross-Channel Authority Signals",
        description:
          "Align website messaging with Google Business Profile, social channels, and directory entities.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Entity & Content Gap Audit",
        description:
          "Evaluate how clearly your brand and services are defined across your site and the web.",
      },
      {
        step: "02",
        title: "Structured Content Architecture",
        description:
          "Organize pages with clear definitions, FAQs, and logical topical clusters.",
      },
      {
        step: "03",
        title: "Schema & Technical Clarity",
        description:
          "Add clean structured data and remove crawl barriers for search and AI indexers.",
      },
      {
        step: "04",
        title: "Iterative Expansion",
        description:
          "Expand authoritative guides and monitor emerging AI discovery patterns.",
      },
    ],
    faqs: [
      {
        question: "Does GEO replace traditional SEO?",
        answer:
          "No. GEO builds directly on sound technical SEO, crawlable pages, helpful content, and strong brand authority.",
      },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing & Meta Ads",
    shortTitle: "Social Media Marketing",
    pillar: "Digital Marketing & SEO",
    tagline: "Consistent brand storytelling, Reels, and paid social campaigns",
    shortDescription:
      "Platform-specific content calendars, branded graphics, Reels, community management, and Meta Ads across Instagram, Facebook, LinkedIn, and YouTube.",
    overview:
      "Social media is more than occasional posting—it is an ongoing channel to communicate your brand voice, showcase products, and convert attention into enquiries. Our social media and graphic design teams collaborate closely so every post, Reel, and ad creative reinforces your identity.",
    icon: "Share2",
    image: "/images/services/social-media.jpg",
    ctaLabel: "Discuss Social Media Strategy",
    highlights: [
      "Instagram, Facebook, LinkedIn & YouTube channel management",
      "Branded carousels, festival creatives & promotional Reels",
      "Targeted Facebook & Instagram (Meta) lead generation ads",
      "Unified visual identity & monthly content calendars",
    ],
    deliverables: [
      {
        title: "Social Strategy & Content Calendar",
        description:
          "Define content pillars, posting cadence, brand tone, and channel priorities tailored to your audience.",
      },
      {
        title: "Branded Post & Carousel Design",
        description:
          "Custom-designed graphics, product highlights, and announcements aligned with your brand system.",
      },
      {
        title: "Reels & Short-Form Video",
        description:
          "Engaging vertical video edits with hooks, captions, and pacing built for Instagram Reels and YouTube Shorts.",
      },
      {
        title: "Meta Ads & Performance Reporting",
        description:
          "Structured Facebook and Instagram ad campaigns with audience testing and clear monthly insights.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Brand & Audience Alignment",
        description:
          "Review your brand identity, competitors, and ideal customer segments.",
      },
      {
        step: "02",
        title: "Monthly Calendar & Creative",
        description:
          "Plan topics, write captions, design graphics, and edit Reels for approval.",
      },
      {
        step: "03",
        title: "Publishing & Paid Amplification",
        description:
          "Schedule consistent organic content and launch targeted Meta Ads campaigns.",
      },
      {
        step: "04",
        title: "Engagement & Analytics Review",
        description:
          "Track reach, saves, leads, and ad performance to refine the next month's mix.",
      },
    ],
    faqs: [
      {
        question: "Do you handle both organic content and paid Meta Ads?",
        answer:
          "Yes. We manage both organic social media pages and paid Facebook & Instagram advertising campaigns, or either service independently.",
      },
    ],
  },
  {
    slug: "google-ads",
    title: "Google Ads & PPC Management",
    shortTitle: "Google Ads & PPC",
    pillar: "Digital Marketing & SEO",
    tagline: "Capture high-intent demand with conversion-tracked search campaigns",
    shortDescription:
      "Search, Display, YouTube, and Performance Max campaigns managed with keyword precision, ad copy testing, and conversion tracking.",
    overview:
      "Put your business directly in front of buyers actively searching for your products and services. SAB KA HUB DIGITAL WORLD plans and manages Google Ads campaigns focused on search intent, negative keyword hygiene, landing page alignment, and transparent ROI tracking.",
    icon: "MousePointerClick",
    image: "/images/services/google-ads.jpg",
    ctaLabel: "Launch Google Ads Campaign",
    highlights: [
      "Google Search, Display, YouTube & Performance Max campaigns",
      "Negative keyword filtering to protect ad spend",
      "Conversion tracking for forms, calls & WhatsApp clicks",
      "Landing page recommendations to lift conversion rates",
    ],
    deliverables: [
      {
        title: "Keyword & Campaign Architecture",
        description:
          "Intent-segmented ad groups, match-type strategy, and negative keyword lists to reduce wasted clicks.",
      },
      {
        title: "Compelling Ad Copy & Extensions",
        description:
          "Responsive search headlines, descriptions, callouts, and location/call assets tailored to your offer.",
      },
      {
        title: "Conversion Tracking Setup",
        description:
          "Configure Google Analytics / Tag Manager conversion events for leads, calls, and e-commerce orders.",
      },
      {
        title: "Bid & Budget Optimization",
        description:
          "Ongoing search-term audits, bid refinements, and remarketing audiences.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Offer & Keyword Research",
        description:
          "Analyze search volume, CPC benchmarks, and target locations.",
      },
      {
        step: "02",
        title: "Campaign & Tracking Setup",
        description:
          "Build structured campaigns and verify conversion measurement.",
      },
      {
        step: "03",
        title: "Launch & Search Term Filtering",
        description:
          "Monitor early clicks closely and exclude irrelevant queries.",
      },
      {
        step: "04",
        title: "Scaling & Reporting",
        description:
          "Shift budget toward top-converting ad groups and share clear cost-per-lead reports.",
      },
    ],
    faqs: [
      {
        question: "Is ad spend included in your management fee?",
        answer:
          "No. Media spend is paid directly to Google from your ad account, separate from our campaign management fee.",
      },
    ],
  },
  {
    slug: "website-development",
    title: "Website Design & Development",
    shortTitle: "Website Development",
    pillar: "Website Design & Development",
    tagline: "High-performance business websites engineered for trust & conversion",
    shortDescription:
      "Responsive business, corporate, and custom websites built around usability, clean code, speed, and conversion goals.",
    overview:
      "Your website is your 24/7 digital flagship. At SAB KA HUB DIGITAL WORLD, we combine strategic UX planning, refined visual design, responsive mobile engineering, and SEO-aware structure so visitors understand your value clearly and take action.",
    icon: "Layout",
    image: "/images/services/website-development.jpg",
    ctaLabel: "Start Your Website Project",
    highlights: [
      "Custom UI/UX tailored to your brand—never cookie-cutter",
      "Mobile-first responsive engineering across all viewports",
      "SEO-aware headings, metadata, speed & clean architecture",
      "Integrated enquiry forms, WhatsApp & analytics tracking",
    ],
    deliverables: [
      {
        title: "Business & Corporate Websites",
        description:
          "Authoritative multi-page websites for service providers, manufacturers, schools, resorts, and startups.",
      },
      {
        title: "High-Converting Landing Pages",
        description:
          "Focused campaign landing pages built specifically for Google Ads, Meta Ads, and product launches.",
      },
      {
        title: "Website Redesign & Modernization",
        description:
          "Upgrade outdated layouts, improve mobile usability, and preserve search equity with clean redirects.",
      },
      {
        title: "Maintenance & Technical Care",
        description:
          "Ongoing backups, security checks, speed improvements, and content updates.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Understand & Plan",
        description:
          "Clarify your business model, target customers, required pages, and project scope.",
      },
      {
        step: "02",
        title: "Design the Experience",
        description:
          "Structure navigation, visual hierarchy, typography, and clear enquiry pathways.",
      },
      {
        step: "03",
        title: "Develop & Optimize",
        description:
          "Build responsive layouts, optimize assets, and implement technical SEO foundations.",
      },
      {
        step: "04",
        title: "Review & Launch",
        description:
          "Verify forms, mobile breakpoints, and performance before going live.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to build a business website?",
        answer:
          "Timelines depend on page count, content readiness, custom functionality, and feedback cycles. A typical business website takes 2–4 weeks once scope and content are finalized.",
      },
    ],
  },
  {
    slug: "wordpress-development",
    title: "WordPress Website Development",
    shortTitle: "WordPress Development",
    pillar: "Website Design & Development",
    tagline: "Flexible, easy-to-manage WordPress sites built for speed & SEO",
    shortDescription:
      "Custom WordPress business websites, service portals, and editorial blogs designed for effortless content control and clean performance.",
    overview:
      "We build tailored WordPress websites that empower your team to publish articles, update pages, and scale features without technical headaches—backed by clean theme architecture, mobile responsiveness, and security best practices.",
    icon: "Globe",
    image: "/images/services/wordpress.jpg",
    ctaLabel: "Build on WordPress",
    highlights: [
      "Custom page layouts tailored to your brand guidelines",
      "Easy-to-edit CMS dashboard for blogs, pages & media",
      "Lightweight plugin stack & SEO-ready setup",
      "Security hardening, backups & post-launch training",
    ],
    deliverables: [
      {
        title: "Custom WordPress Architecture",
        description:
          "Purpose-built page templates, navigation menus, and reusable content blocks.",
      },
      {
        title: "Blog & Resource Hubs",
        description:
          "Category archives, author metadata, and clean reading experiences to fuel content marketing.",
      },
      {
        title: "Lead Capture & Integrations",
        description:
          "Contact forms, WhatsApp widgets, CRM webhooks, and Google Analytics / Site Kit setup.",
      },
      {
        title: "Speed & Security Setup",
        description:
          "Image compression, caching configuration, SSL, and backup routines.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Scope & Sitemap",
        description: "Map pages, post types, and editing workflows.",
      },
      {
        step: "02",
        title: "UI Design & Theme Build",
        description: "Craft clean layouts matching your visual brand identity.",
      },
      {
        step: "03",
        title: "SEO & Plugin Configuration",
        description: "Configure SEO metadata, forms, caching, and security.",
      },
      {
        step: "04",
        title: "QA & Handover",
        description: "Test responsiveness and guide your team on managing updates.",
      },
    ],
    faqs: [
      {
        question: "Will I be able to update text and blogs myself?",
        answer:
          "Yes. We configure an intuitive WordPress backend and provide clear guidance so your team can update pages, images, and blog posts easily.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Website Development",
    shortTitle: "E-commerce Development",
    pillar: "Website Design & Development",
    tagline: "Conversion-ready online stores with seamless checkout & payments",
    shortDescription:
      "Online stores built on Shopify, WooCommerce, or custom stacks with intuitive product discovery, mobile checkout, and secure payment gateways.",
    overview:
      "Turn browsers into buyers with an online store designed for mobile shoppers. We build fast, trustworthy e-commerce experiences featuring clear product categorization, Razorpay/Stripe/PayPal payment integration, shipping logic, and SEO-friendly product pages.",
    icon: "ShoppingBag",
    image: "/images/services/ecommerce-development.jpg",
    ctaLabel: "Start Selling Online",
    highlights: [
      "Shopify, WooCommerce & custom storefront builds",
      "Razorpay, Stripe & PayPal payment gateway integration",
      "Streamlined cart, checkout & order management",
      "SEO-structured product & category architecture",
    ],
    deliverables: [
      {
        title: "Storefront & Category Design",
        description:
          "Clean merchandising layouts with intuitive filters, product galleries, and mobile-first navigation.",
      },
      {
        title: "Payment & Shipping Setup",
        description:
          "Integrate Indian and international gateways, shipping zones, tax rules, and order notifications.",
      },
      {
        title: "Product SEO & Speed",
        description:
          "Optimize product imagery, schema markup, and fast-loading category templates.",
      },
      {
        title: "Social Commerce Readiness",
        description:
          "Connect Meta Pixel, Google Analytics e-commerce tracking, and WhatsApp order support.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Catalog & Platform Planning",
        description: "Select Shopify, WooCommerce, or custom architecture based on SKU count and workflow.",
      },
      {
        step: "02",
        title: "Storefront UX & Branding",
        description: "Design product pages, cart drawers, and trust-building checkout flows.",
      },
      {
        step: "03",
        title: "Payments, Shipping & QA",
        description: "Test end-to-end checkout, payment callbacks, and mobile responsiveness.",
      },
      {
        step: "04",
        title: "Launch & Growth Support",
        description: "Go live with analytics tracking ready for SEO and paid shopping ads.",
      },
    ],
    faqs: [
      {
        question: "Which e-commerce platforms do you support?",
        answer:
          "We develop stores on WooCommerce (WordPress), Shopify, and custom modern web stacks depending on your catalog, integrations, and budget.",
      },
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design & Brand Identity",
    shortTitle: "Graphic Design & Branding",
    pillar: "Graphic Design & Branding",
    tagline: "Visual systems that command attention and build instant credibility",
    shortDescription:
      "Creative social media graphics, complete brand identities, brochures, flyers, banners, packaging design, and marketing collateral.",
    overview:
      "First impressions happen in fractions of a second. SAB KA HUB DIGITAL WORLD crafts cohesive visual communication—from complete brand guidelines and social media templates to print-ready brochures, banners, and product packaging.",
    icon: "Palette",
    image: "/images/services/creative-branding.jpg",
    ctaLabel: "Explore Creative Design",
    highlights: [
      "Complete brand identity systems, colour palettes & typography",
      "Instagram, Facebook & LinkedIn post & carousel creatives",
      "Print-ready brochures, flyers, flex banners & stationery",
      "Product packaging, labels & YouTube thumbnails",
    ],
    deliverables: [
      {
        title: "Brand Identity & Guidelines",
        description:
          "Cohesive visual systems defining typography, colours, stationery, and brand usage rules.",
      },
      {
        title: "Social Media & Ad Creatives",
        description:
          "High-impact promotional posts, carousels, festival greetings, and performance ad graphics.",
      },
      {
        title: "Brochures, Flyers & Print Collateral",
        description:
          "Corporate profiles, product catalogues, event banners, and business cards ready for press.",
      },
      {
        title: "Packaging & Label Design",
        description:
          "Retail-ready packaging concepts aligned with brand positioning and shelf appeal.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Creative Brief & Positioning",
        description: "Align on audience, tone, visual references, and print/digital specifications.",
      },
      {
        step: "02",
        title: "Concept & Direction",
        description: "Develop initial layouts, colour systems, and visual hierarchy.",
      },
      {
        step: "03",
        title: "Feedback & Refinement",
        description: "Polish typography, imagery, and spacing through structured revision rounds.",
      },
      {
        step: "04",
        title: "Final Production Files",
        description: "Deliver crisp web-optimized and print-ready artwork.",
      },
    ],
    faqs: [
      {
        question: "Do you provide both digital and print-ready files?",
        answer:
          "Yes. Depending on your project scope, we deliver web formats (PNG/JPG/SVG) as well as CMYK print-ready PDF and vector source files.",
      },
    ],
  },
  {
    slug: "logo-design",
    title: "Professional Logo Design",
    shortTitle: "Logo Design",
    pillar: "Graphic Design & Branding",
    tagline: "Distinctive, versatile brand marks engineered to endure",
    shortDescription:
      "Custom wordmarks, lettermarks, monograms, emblems, and combination marks designed to work seamlessly across digital and print touchpoints.",
    overview:
      "A strong logo anchors how customers remember your business. Our designers research your industry and competitors to craft original, scalable brand marks—complete with colour, monochrome, and light/dark variations.",
    icon: "PenTool",
    image: "/images/services/logo-design.jpg",
    ctaLabel: "Commission a Logo",
    highlights: [
      "Original concepts built around your brand story",
      "Wordmark, lettermark, icon, emblem & combination styles",
      "Logo redesign & modernization for growing brands",
      "Full vector & high-resolution digital/print formats",
    ],
    deliverables: [
      {
        title: "Custom Concept Exploration",
        description:
          "Multiple thoughtful visual directions grounded in your brand personality.",
      },
      {
        title: "Responsive Logo Variations",
        description:
          "Primary lockup, stacked/horizontal layouts, favicon mark, and monochrome versions.",
      },
      {
        title: "Typography & Colour Pairing",
        description:
          "Curated brand font recommendations and hex/CMYK colour codes.",
      },
      {
        title: "Vector & Web Export Pack",
        description:
          "Scalable SVG/AI/EPS/PDF files alongside transparent PNG and social profile assets.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Brief",
        description: "Understand your brand values, audience, and preferred aesthetic.",
      },
      {
        step: "02",
        title: "Concept Sketching",
        description: "Explore distinct symbol, monogram, and typographic directions.",
      },
      {
        step: "03",
        title: "Refinement",
        description: "Fine-tune geometry, spacing, and colour balance on your chosen direction.",
      },
      {
        step: "04",
        title: "Final Brand Handover",
        description: "Deliver organized logo files ready for website, signage, and packaging.",
      },
    ],
    faqs: [
      {
        question: "Can you modernize an existing logo?",
        answer:
          "Yes. We refine existing logos to improve readability, balance, and scalability across modern digital screens and print.",
      },
    ],
  },
  {
    slug: "video-editing",
    title: "Video Editing, Reels & UGC Content",
    shortTitle: "Video Editing & Reels",
    pillar: "Video & Content",
    tagline: "Scroll-stopping Reels, promotional films & YouTube edits",
    shortDescription:
      "Short-form Reels & Shorts, corporate & promotional videos, YouTube editing, UGC content creation, captions, and sound refinement.",
    overview:
      "Turn raw footage into platform-ready stories that hold attention. SAB KA HUB DIGITAL WORLD produces crisp, brand-aligned video edits—from high-retention Instagram Reels and UGC ad creatives to long-form YouTube videos and corporate promos.",
    icon: "Film",
    image: "/images/services/video-solutions.jpg",
    ctaLabel: "Get a Video Quote",
    highlights: [
      "Instagram Reels, YouTube Shorts & Meta Video Ads",
      "Long-form YouTube & corporate promotional video editing",
      "Motion captions, subtitles, colour grading & audio cleanup",
      "UGC-style brand storytelling tailored to social feeds",
    ],
    deliverables: [
      {
        title: "Instagram Reels & YouTube Shorts",
        description:
          "Vertical edits with crisp pacing, engaging visual hooks, motion captions, and music sync.",
      },
      {
        title: "Business & Product Videos",
        description:
          "Structured promotional films highlighting your services, offers, and customer value.",
      },
      {
        title: "YouTube Long-Form Editing",
        description:
          "Clean cuts, B-roll integration, lower thirds, audio balancing, and custom thumbnails.",
      },
      {
        title: "Paid Video Ad Creatives",
        description:
          "Conversion-oriented video variations formatted for Meta Ads and YouTube campaigns.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Brief & Footage Intake",
        description: "Share raw clips, target platform, brand guidelines, and pacing references.",
      },
      {
        step: "02",
        title: "Assembly & Storytelling",
        description: "Structure the narrative, cuts, B-roll, motion text, and audio mix.",
      },
      {
        step: "03",
        title: "Draft Review",
        description: "Review time-coded drafts and request agreed refinements.",
      },
      {
        step: "04",
        title: "Platform-Ready Export",
        description: "Receive crisp exports in 9:16, 16:9, or 1:1 aspect ratios.",
      },
    ],
    faqs: [
      {
        question: "What video formats do you deliver?",
        answer:
          "We export in platform-specific aspect ratios (9:16 vertical for Reels/Shorts, 16:9 for YouTube/websites, and 1:1 or 4:5 for feed ads).",
      },
    ],
  },
  {
    slug: "content-marketing",
    title: "Content Marketing & SEO Copywriting",
    shortTitle: "Content Marketing",
    pillar: "Video & Content",
    tagline: "Clear, authoritative messaging that educates and converts",
    shortDescription:
      "Useful website copy, service pages, SEO blog articles, video scripts, and brand storytelling aligned with search intent and customer questions.",
    overview:
      "Great design and technical SEO need clear, persuasive words to convert. Our content team researches your industry and customer questions to craft website copy, SEO blog clusters, brand stories, and social captions that build trust.",
    icon: "FileText",
    image: "/images/services/content-marketing.jpg",
    ctaLabel: "Plan Your Content",
    highlights: [
      "Conversion-focused website & service page copywriting",
      "Research-backed SEO blog articles & local guides",
      "Consistent brand voice across web, social & email",
      "Scripts for Reels, YouTube & promotional videos",
    ],
    deliverables: [
      {
        title: "Website & Landing Page Copy",
        description:
          "Clear value propositions, structured service sections, and persuasive calls to action.",
      },
      {
        title: "SEO Blog & Resource Writing",
        description:
          "Helpful, original articles organized around search intent and customer pain points.",
      },
      {
        title: "Social Captions & Video Scripts",
        description:
          "Hook-driven short-form scripts and post copy aligned with your content calendar.",
      },
      {
        title: "Brand Storytelling & Profiles",
        description:
          "About pages, founder stories, and company profiles that build genuine credibility.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Voice & Topic Research",
        description: "Study your brand tone, audience questions, and keyword opportunities.",
      },
      {
        step: "02",
        title: "Editorial Roadmap",
        description: "Prioritize key landing pages and monthly article topics.",
      },
      {
        step: "03",
        title: "Drafting & SEO Structuring",
        description: "Write clear, scannable copy with structured headings and internal links.",
      },
      {
        step: "04",
        title: "Review & Publication",
        description: "Refine drafts with your team and publish with proper formatting.",
      },
    ],
    faqs: [
      {
        question: "Do you write SEO-friendly blogs and service pages?",
        answer:
          "Yes. All website copy and articles are written for human clarity first while incorporating natural keyword research, heading structure, and internal linking.",
      },
    ],
  },
  {
    slug: "email-whatsapp-marketing",
    title: "Email & WhatsApp Marketing",
    shortTitle: "Email & WhatsApp Marketing",
    pillar: "Video & Content",
    tagline: "Permission-based customer communication & lead follow-up workflows",
    shortDescription:
      "Permission-based customer communication, campaign planning, newsletter copy, and automated lead follow-up workflows via Email and WhatsApp.",
    overview:
      "Acquiring a lead is only half the journey—timely, helpful follow-up turns enquiries into loyal customers. We help businesses design permission-based email newsletters, WhatsApp Business communication workflows, and automated enquiry touchpoints.",
    icon: "MessageSquare",
    image: "/images/services/email-whatsapp.jpg",
    ctaLabel: "Setup Customer Workflows",
    highlights: [
      "Permission-based email newsletters & promotional campaigns",
      "WhatsApp Business profile, catalog & structured enquiry flows",
      "Lead nurturing sequences & customer retention messaging",
      "Clear messaging aligned with platform & privacy standards",
    ],
    deliverables: [
      {
        title: "Email Campaign Strategy & Copy",
        description:
          "Branded newsletters, onboarding emails, and product announcements built for engagement.",
      },
      {
        title: "WhatsApp Business Structuring",
        description:
          "Organize business profile, quick replies, catalogue guidance, and website enquiry routing.",
      },
      {
        title: "Lead Follow-Up Workflows",
        description:
          "Map timely follow-up touchpoints so incoming website and ad leads never go cold.",
      },
      {
        title: "Campaign Tracking",
        description:
          "Monitor open rates, link clicks, and enquiry responses to refine messaging.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Journey Mapping",
        description: "Identify key touchpoints from initial enquiry to post-purchase retention.",
      },
      {
        step: "02",
        title: "Message & Template Design",
        description: "Write concise, helpful email and WhatsApp templates tailored to your brand.",
      },
      {
        step: "03",
        title: "Workflow Integration",
        description: "Connect forms and enquiry channels cleanly with your communication tools.",
      },
      {
        step: "04",
        title: "Monitor & Improve",
        description: "Track response rates and optimize timing and offers.",
      },
    ],
    faqs: [
      {
        question: "Do you follow permission-based marketing practices?",
        answer:
          "Yes. We emphasize opt-in, permission-based customer communication that respects user consent and platform policies.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
