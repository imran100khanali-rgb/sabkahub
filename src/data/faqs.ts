export interface FaqItem {
  question: string;
  answer: string;
  category: "General" | "SEO & AI Search" | "Social & Paid Ads" | "Web Development" | "Graphic Design & Branding";
}

export const homeFaqs: FaqItem[] = [
  {
    category: "General",
    question: "What services does SAB KA HUB DIGITAL WORLD provide?",
    answer:
      "SAB KA HUB DIGITAL WORLD is a Digital Marketing, Web Development and Graphic Designing Agency in Ajmer and Jaipur, Rajasthan. We help businesses build their online presence through digital marketing strategies, professional websites, e-commerce stores, video editing, UGC content creation, and creative visual branding.",
  },
  {
    category: "SEO & AI Search",
    question: "What digital marketing services do you offer?",
    answer:
      "Our Digital Marketing Services include SEO, Local SEO, Social Media Marketing, Google Ads, Google Business Profile Optimization, Content Marketing, AI SEO, Generative Engine Optimization (GEO), Email & WhatsApp Marketing, and digital marketing strategy tailored to your business goals and target audience.",
  },
  {
    category: "SEO & AI Search",
    question: "Do you provide SEO services in Ajmer and Jaipur?",
    answer:
      "Yes. We provide SEO Services in Ajmer and Jaipur including keyword research, on-page SEO, technical SEO, content optimization, Local SEO, and Google Business Profile optimization to improve online visibility and search engine performance.",
  },
  {
    category: "Web Development",
    question: "What type of websites do you develop?",
    answer:
      "We develop professional, responsive, and SEO-friendly websites for businesses, startups, service providers, educational institutions, hospitality brands, e-commerce stores, and organizations. Our Web Development Services focus on performance, user experience, mobile responsiveness, and lead generation.",
  },
  {
    category: "Web Development",
    question: "Do you provide custom website development and WordPress websites?",
    answer:
      "Yes. We create both custom business websites and WordPress websites tailored to your brand identity, functionality requirements, and business objectives, rather than relying only on generic layouts.",
  },
  {
    category: "Graphic Design & Branding",
    question: "What graphic design services do you offer?",
    answer:
      "Our Graphic Designing Services include logo design, brand identity, social media creatives, brochures, flyers, banners, product packaging design, YouTube thumbnails, business cards, and other digital and print marketing materials.",
  },
  {
    category: "Graphic Design & Branding",
    question: "Can you create a complete brand identity?",
    answer:
      "Yes. We provide Brand Identity Design including logo development, colour palette, typography, visual guidelines, and supporting marketing creatives to create a consistent and professional brand image.",
  },
  {
    category: "Social & Paid Ads",
    question: "Do you provide Social Media Marketing and Graphic Design together?",
    answer:
      "Yes. Our digital marketing and graphic design teams work together to create SEO-focused social media content, professional creatives, Reels, campaign designs, and content strategies aligned with your overall brand.",
  },
  {
    category: "Social & Paid Ads",
    question: "Do you offer Google Ads and PPC management?",
    answer:
      "Yes. We provide Google Ads and PPC services, including campaign planning, keyword targeting, ad creation, audience targeting, conversion tracking, and campaign optimization.",
  },
  {
    category: "General",
    question: "Do you work with businesses outside Ajmer?",
    answer:
      "Yes. SAB KA HUB DIGITAL WORLD operates from Ajmer and Jaipur, Rajasthan, and provides Digital Marketing, Web Development, and Graphic Design services to businesses across India as well as international clients in Dubai, the Bahamas, and other global markets.",
  },
  {
    category: "General",
    question: "Can I hire SAB KA HUB for website, branding, and digital marketing together?",
    answer:
      "Yes. Businesses can work with us for a complete digital presence—from website development and professional branding to SEO, social media marketing, video editing, and online advertising—so every channel works together.",
  },
  {
    category: "General",
    question: "How can I get started with a project?",
    answer:
      "Contact SAB KA HUB DIGITAL WORLD via our enquiry builder, phone (+91 82786 75843), email (info@sabkahub.com), or WhatsApp. Share your business goals and requirements, and our team will recommend a clear scope and proposal.",
  },
];

export const fullFaqs: FaqItem[] = [
  ...homeFaqs,
  {
    category: "SEO & AI Search",
    question: "How long does SEO take to show results?",
    answer:
      "SEO takes time, and results vary according to competition, website condition, content quality, technical issues, and the resources invested. Meaningful improvements may take several months. We focus on sustainable optimization rather than promising instant rankings.",
  },
  {
    category: "SEO & AI Search",
    question: "What is Generative Engine Optimization (GEO) & AI SEO?",
    answer:
      "AI SEO strengthens discoverability across search experiences using AI-assisted workflows and sound SEO fundamentals. Generative Engine Optimization (GEO) focuses on making your information clear, structured, entity-consistent, and well-supported for AI-powered answer systems like ChatGPT, Google AI Search, Gemini, and Perplexity.",
  },
  {
    category: "Social & Paid Ads",
    question: "Is the Google Ads or Meta Ads budget included in your management fee?",
    answer:
      "Advertising spend paid directly to Google or Meta and agency management fees are separate unless your written proposal states otherwise. We clarify ad spend, management charges, and tracking setup before launching campaigns.",
  },
  {
    category: "Web Development",
    question: "Can you redesign an existing website without losing SEO visibility?",
    answer:
      "Yes. Website redesign services include updating the visual appearance, improving navigation, restructuring content, and enhancing mobile usability while carefully planning URL structures, redirects, and technical SEO foundations.",
  },
  {
    category: "Web Development",
    question: "Do you provide website maintenance and technical support?",
    answer:
      "Yes. Website maintenance can be arranged as an ongoing plan or on-demand support, covering software updates, backups, security checks, troubleshooting, performance monitoring, and content updates.",
  },
  {
    category: "Graphic Design & Branding",
    question: "Which file formats can I receive for my logo and graphic designs?",
    answer:
      "Common delivery formats include high-resolution PNG and JPG alongside print-ready PDF and editable vector formats (such as SVG, AI, or EPS) according to your agreed project scope.",
  },
];
