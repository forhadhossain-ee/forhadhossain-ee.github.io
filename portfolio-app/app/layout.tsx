import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://forhadhossain.me/";
const TITLE = "Forhad Hossain | Founder, AURVELLEN | AI Business Solutions";
const DESCRIPTION = "Forhad Hossain, founder of AURVELLEN. Combining Qatar field experience and engineering studies with AI-assisted websites, enquiry systems and automation.";
const IMAGE = new URL("forhad-master.webp", SITE_URL).href;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  },
  openGraph: {
    type: "profile",
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Forhad Hossain",
    locale: "en_US",
    firstName: "Forhad",
    lastName: "Hossain",
    images: [{ url: IMAGE, width: 1100, height: 1100, alt: "Forhad Hossain, founder of AURVELLEN" }]
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: IMAGE, alt: "Forhad Hossain, founder of AURVELLEN" }]
  },
  icons: { icon: "/forhad-favicon-v2.png" }
};

const profile = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": SITE_URL + "#profile",
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      mainEntity: { "@id": SITE_URL + "#forhad-hossain" },
      isPartOf: { "@id": SITE_URL + "#website" }
    },
    {
      "@type": "Person",
      "@id": SITE_URL + "#forhad-hossain",
      name: "Forhad Hossain",
      url: SITE_URL,
      image: IMAGE,
      description: DESCRIPTION,
      jobTitle: "Founder, AURVELLEN",
      sameAs: ["https://www.linkedin.com/in/forhadhossain-ee/"],
      worksFor: { "@id": "https://aurvellen.dev/#organization" },
      knowsAbout: ["AI orchestration", "Web and application systems", "Business process automation", "Site supervision"]
    },
    {
      "@type": "WebSite",
      "@id": SITE_URL + "#website",
      url: SITE_URL,
      name: "Forhad Hossain",
      publisher: { "@id": SITE_URL + "#forhad-hossain" },
      inLanguage: "en"
    },
    {
      "@type": "Organization",
      "@id": "https://aurvellen.dev/#organization",
      name: "AURVELLEN",
      url: "https://aurvellen.dev/",
      founder: { "@id": SITE_URL + "#forhad-hossain" }
    }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
