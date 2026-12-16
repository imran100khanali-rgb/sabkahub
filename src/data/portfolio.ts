export type PortfolioCategory =
  | "All Projects"
  | "Business & Retail"
  | "Education"
  | "Hospitality"
  | "Technology"
  | "Industry"
  | "Community";

export interface PortfolioProject {
  id: string;
  number: string;
  name: string;
  sector: string;
  category: Exclude<PortfolioCategory, "All Projects">;
  websiteType: string;
  service: string;
  description: string;
  image: string;
  url: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  "All Projects",
  "Business & Retail",
  "Education",
  "Hospitality",
  "Technology",
  "Industry",
  "Community",
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "gk-solar-systems",
    number: "01",
    name: "GK Solar Systems",
    sector: "Solar & Renewable Energy",
    category: "Business & Retail",
    websiteType: "Solar Energy Website",
    service: "Website Design & Development",
    description:
      "A professional website concept for solar energy solutions, helping homeowners and businesses explore renewable power services.",
    image: "/images/portfolio/gk-solar-systems.webp",
    url: "https://gksolarsystems.com/",
  },
  {
    id: "avanti-namkeens",
    number: "02",
    name: "Avanti Namkeens",
    sector: "Food & FMCG",
    category: "Business & Retail",
    websiteType: "FMCG & Product Website",
    service: "Website Design & Development",
    description:
      "A product-focused website for a namkeen brand, presenting its Rajasthani identity, snack range, and brand story.",
    image: "/images/portfolio/avanti-namkeens.webp",
    url: "https://avantinamkeens.com/",
  },
  {
    id: "sufi-maharaj-ajmer",
    number: "03",
    name: "Sufi Maharaj Ajmer",
    sector: "Spiritual & Community",
    category: "Community",
    websiteType: "Spiritual & Community Website",
    service: "Website Design & Development",
    description:
      "An informational website designed to introduce the Sufi Maharaj family, heritage, background, and community information.",
    image: "/images/portfolio/sufi-maharaj-ajmer.webp",
    url: "https://sufimaharajajmer.com/",
  },
  {
    id: "a1pc",
    number: "04",
    name: "A1PC.in",
    sector: "Custom PC & Technology",
    category: "Technology",
    websiteType: "Technology & E-commerce Website",
    service: "Website Design & Development",
    description:
      "A technology-focused web experience for custom PCs, gaming systems, workstations, and performance computing solutions.",
    image: "/images/portfolio/a1pc.webp",
    url: "https://a1pc.in/",
  },
  {
    id: "mere-sarkaar-foundation",
    number: "05",
    name: "Mere Sarkaar Foundation Society Ajmer",
    sector: "NGO & Social Impact",
    category: "Community",
    websiteType: "NGO Website",
    service: "Website Design & Development",
    description:
      "A nonprofit website communicating the society's mission, community initiatives, social welfare work, and ways to get involved.",
    image: "/images/portfolio/mere-sarkaar-foundation.webp",
    url: "https://meresarkaarfoundation.org/",
  },
  {
    id: "satnam-english-classes",
    number: "06",
    name: "Satnam English Classes",
    sector: "English Learning",
    category: "Education",
    websiteType: "Education Website",
    service: "Website Design & Development",
    description:
      "An education website presenting English learning, coaching information, course options, and student enquiry pathways.",
    image: "/images/portfolio/satnam-english-classes.webp",
    url: "https://englishwhalesardarji.com/",
  },
  {
    id: "ajaypalgarh-resort",
    number: "07",
    name: "Ajaypalgarh Resort",
    sector: "Resort & Stays",
    category: "Hospitality",
    websiteType: "Hospitality Website",
    service: "Website Design & Development",
    description:
      "A resort website focused on accommodation, destination appeal, guest information, and stay enquiries.",
    image: "/images/portfolio/ajaypalgarh-resort.webp",
    url: "https://ajaypalgarhresort.com/",
  },
  {
    id: "govind-minerals",
    number: "08",
    name: "Govind Minerals",
    sector: "Minerals & Industry",
    category: "Industry",
    websiteType: "Industrial Website",
    service: "Website Design & Development",
    description:
      "A B2B website concept for a minerals and industrial business, highlighting company information and product-led enquiries.",
    image: "/images/portfolio/govind-minerals.webp",
    url: "https://govindlimeindustries.com/",
  },
  {
    id: "kesar-devi-school",
    number: "09",
    name: "Kesar Devi School",
    sector: "School & Education",
    category: "Education",
    websiteType: "School Website",
    service: "Website Design & Development",
    description:
      "A school website designed to communicate academics, school information, student life, and admission-related content.",
    image: "/images/portfolio/kesar-devi-school.webp",
    url: "https://kesardevschool.com/",
  },
  {
    id: "rd-classes-ajmer",
    number: "10",
    name: "RD Classes Ajmer",
    sector: "Competitive Exam Coaching",
    category: "Education",
    websiteType: "Coaching Institute Website",
    service: "Website Design & Development",
    description:
      "A coaching website presenting government-exam preparation, course information, and enquiry options for prospective students.",
    image: "/images/portfolio/rd-classes-ajmer.webp",
    url: "https://rdclasses.in/",
  },
  {
    id: "starlit-hotel",
    number: "11",
    name: "Starlit Hotel",
    sector: "Hotel & Hospitality",
    category: "Hospitality",
    websiteType: "Hotel Website",
    service: "Website Design & Development",
    description:
      "A hospitality website presenting hotel ambience, guest facilities, room information, and booking enquiries.",
    image: "/images/portfolio/starlit-hotel.webp",
    url: "https://hotelstarlit.com/",
  },
  {
    id: "sonam-mehndi-pushkar",
    number: "12",
    name: "Sonam Mehndi Pushkar",
    sector: "Mehndi Artist",
    category: "Business & Retail",
    websiteType: "Beauty & Services Website",
    service: "Website Design & Development",
    description:
      "A visual service website for mehndi artistry, showcasing traditional and contemporary designs and enquiry opportunities.",
    image: "/images/portfolio/sonam-mehndi-pushkar.webp",
    url: "https://sonammehndi.in/",
  },
  {
    id: "as-furnitech",
    number: "13",
    name: "AS Furnitech",
    sector: "Furniture & Interiors",
    category: "Industry",
    websiteType: "Manufacturing & Interiors Website",
    service: "Website Design & Development",
    description:
      "A business website for furniture and interior fitting services, communicating craftsmanship, services, and customer enquiries.",
    image: "/images/portfolio/as-furnitech.webp",
    url: "https://asfurnitech.com/",
  },
  {
    id: "the-shire-kalgha",
    number: "14",
    name: "The Shire Kalgha",
    sector: "Mountain Retreat",
    category: "Hospitality",
    websiteType: "Travel & Hospitality Website",
    service: "Website Design & Development",
    description:
      "A mountain-stay website designed to present the destination, accommodation experience, scenic surroundings, and stay enquiries.",
    image: "/images/portfolio/the-shire-kalgha.webp",
    url: "https://theshirekalgha.com/",
  },
  {
    id: "chazecloud",
    number: "15",
    name: "ChazeCloud Services Pvt. Ltd.",
    sector: "Cloud & Salesforce Solutions",
    category: "Technology",
    websiteType: "Technology Services Website",
    service: "Website Design & Development",
    description:
      "A technology services website presenting cloud and Salesforce-focused capabilities, service information, and business enquiry pathways.",
    image: "/images/portfolio/chazecloud.webp",
    url: "https://chazecloud.com/",
  },
  {
    id: "mission-e-chishtiya-foundation",
    number: "16",
    name: "Mission E Chishtiya Foundation",
    sector: "Nonprofit & Social Impact",
    category: "Community",
    websiteType: "Foundation Website",
    service: "Website Design & Development",
    description:
      "A mission-led nonprofit website designed to communicate foundation information, community initiatives, and ways to connect with its work.",
    image: "/images/portfolio/mission-e-chishtiya-foundation.webp",
    url: "https://mission-e-chishtiyafoundation.org/",
  },
  {
    id: "supta-technology",
    number: "17",
    name: "Supta Technology",
    sector: "Technology & Product Innovation",
    category: "Technology",
    websiteType: "Technology Website",
    service: "Website Design & Development",
    description:
      "A modern technology-focused web experience presenting digital product concepts, technical capabilities, and a clear route for business enquiries.",
    image: "/images/portfolio/supta-technology.webp",
    url: "https://suptatech.com/",
  },
  {
    id: "as-windoor-system",
    number: "18",
    name: "AS Windoor System",
    sector: "Windows & Door Solutions",
    category: "Industry",
    websiteType: "Manufacturing Services Website",
    service: "Website Design & Development",
    description:
      "A service-oriented website presenting window and door solutions, key service information, and enquiry options for prospective customers.",
    image: "/images/portfolio/as-windoor-system.webp",
    url: "https://aswindoorsystems.com/",
  },
];
