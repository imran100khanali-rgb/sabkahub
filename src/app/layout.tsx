import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { siteConfig } from "@/data/site";
import { MessageCircle } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif-editorial",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "SAB KA HUB DIGITAL WORLD | Digital Marketing, Web Development & Branding Agency",
    template: "%s | SAB KA HUB DIGITAL WORLD",
  },
  description:
    "Govt. Certified Digital Marketing, Website Design & Development, SEO, Local SEO, AI SEO & GEO, Graphic Design, and Video Editing Agency in Ajmer & Jaipur, Rajasthan—serving India & global clients since 2021.",
  keywords: [
    "SAB KA HUB DIGITAL WORLD",
    "Digital Marketing Agency in Ajmer",
    "Digital Marketing Agency in Jaipur",
    "Website Development Company Ajmer",
    "SEO Services Ajmer Jaipur",
    "Graphic Design Branding Agency",
    "AI SEO GEO Services",
  ],
  icons: {
    icon: "/images/brand/favicon-192.jpg",
    apple: "/images/brand/favicon-192.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "SAB KA HUB DIGITAL WORLD | Smart Digital Solutions for Businesses Ready to Grow",
    description:
      "Strategic digital marketing, website design & development, branding, and video production from Ajmer & Jaipur for India and international markets.",
    images: [{ url: "/images/hero/agency-studio.jpg" }],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('sabkahub-theme');
    var isDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    foundingDate: siteConfig.established,
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Tandan Gali, Hathi Bhata",
        addressLocality: "Ajmer",
        addressRegion: "Rajasthan",
        postalCode: "305001",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Jagdamba Nagar, Heerawala",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        postalCode: "302021",
        addressCountry: "IN",
      },
    ],
    sameAs: Object.values(siteConfig.socials),
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
        <ThemeProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationJsonLd),
            }}
          />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />

          {/* Subtle Floating WhatsApp Quick Action */}
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with SAB KA HUB on WhatsApp"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--primary)] px-4 py-3 text-xs font-semibold text-[var(--bg)] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
            <span className="hidden sm:inline">WhatsApp Us</span>
          </a>
        </ThemeProvider>
      </body>
    </html>
  );
}
