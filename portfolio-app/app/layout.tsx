import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://forhadhossain.me/";
const TITLE = "Forhad Hossain | AURVELLEN Founder & Electrical Engineering Student";
const DESCRIPTION = "Forhad Hossain is the founder of AURVELLEN and an Electrical Engineering student at President University, Indonesia. Explore applied AI, web systems and real-world problem solving informed by Qatar site operations.";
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
      "@type": "Person",
      "@id": SITE_URL + "#forhad-hossain",
      name: "Forhad Hossain",
      url: SITE_URL,
      image: IMAGE,
      description: DESCRIPTION,
      jobTitle: "Founder, AURVELLEN",
      sameAs: ["https://www.linkedin.com/in/forhadhossain-ee/", "https://github.com/forhadhossain-ee"],
      affiliation: { "@id": "https://president.ac.id/#university" },
      worksFor: { "@id": "https://aurvellen.dev/#organization" },
      knowsAbout: ["Electrical engineering", "Embedded systems", "Arduino", "Applied AI", "AI orchestration", "Web and application systems", "Business process automation", "Site supervision", "Real-world problem solving"]
    },
    {
      "@type": "WebSite",
      "@id": SITE_URL + "#website",
      url: SITE_URL,
      name: "Forhad Hossain",
      publisher: { "@id": SITE_URL + "#forhad-hossain" },
      inLanguage: "en"
    },
    { "@type": "CollegeOrUniversity", "@id": "https://president.ac.id/#university", name: "President University", url: "https://president.ac.id/" },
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
        <div className="site-privacy-note"><p>Website analytics: this site uses Cloudflare Web Analytics to understand page views and performance. Cloudflare states that Web Analytics does not collect or use visitors’ personal data. <a href="https://developers.cloudflare.com/web-analytics/about/">About Web Analytics</a>. Business enquiries are handled under <a href="https://aurvellen.dev/privacy-policy">AURVELLEN’s privacy policy</a>.</p></div>
        <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: "b1648782b1d64ddfb3e2a423509bc06b" })} />
      </body>
    </html>
  );
}
