
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lepetitmondedeschatschiens.com"),

  title: "Chats et Chiens à Adopter | France et Europe Francophone",

  description:
    "Découvrez nos chats, chatons, chiens et chiots à adopter en France et dans les pays francophones d'Europe. Consultez leurs photos et contactez-nous pour toute demande d'adoption.",

  verification: {
    google: "x57yr8xBwndmOC8HGnTT7VULI1q-IaymbGNmDBcHguo",
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Chats et Chiens à Adopter | France et Europe Francophone",
    description:
      "Découvrez nos chats, chatons, chiens et chiots à adopter en France et dans les pays francophones d'Europe. Consultez leurs photos et contactez-nous.",
    url: "https://lepetitmondedeschatschiens.com",
    siteName: "Le Petit Monde des Chatons",
    locale: "fr_FR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Chats et Chiens à Adopter | France et Europe Francophone",
    description:
      "Découvrez nos chats, chatons, chiens et chiots à adopter en France et dans les pays francophones d'Europe.",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://lepetitmondedeschatschiens.com/#organization",
      "name": "Le Petit Monde des Chatons",
      "url": "https://lepetitmondedeschatschiens.com/",
      "description":
        "Une initiative dédiée à l'adoption responsable de chats et de chiens. Elle met en relation les animaux et leurs futures familles en France et dans les pays francophones d'Europe.",
      "areaServed": [
        {
          "@type": "Country",
          "name": "France"
        },
        {
          "@type": "Country",
          "name": "Belgium"
        },
        {
          "@type": "Country",
          "name": "Switzerland"
        },
        {
          "@type": "Country",
          "name": "Luxembourg"
        },
        {
          "@type": "Country",
          "name": "Monaco"
        }
      ],
      "knowsAbout": [
        "Adoption de chats",
        "Adoption de chatons",
        "Adoption de chiens",
        "Adoption de chiots",
        "Adoption responsable des animaux",
        "Adoption en France et dans les pays francophones d'Europe"
      ]
    },

    {
      "@type": "WebSite",
      "@id": "https://lepetitmondedeschatschiens.com/#website",
      "url": "https://lepetitmondedeschatschiens.com/",
      "name": "Le Petit Monde des Chatons",
      "description":
        "Un univers dédié à l'adoption de chats, chatons, chiens et chiots.",
      "publisher": {
        "@id": "https://lepetitmondedeschatschiens.com/#organization"
      },
      "inLanguage": "fr-FR"
    },

    {
      "@type": "WebPage",
      "@id": "https://lepetitmondedeschatschiens.com/#webpage",
      "url": "https://lepetitmondedeschatschiens.com/",
      "name": "Chats et Chiens à Adopter | France et Europe Francophone",
      "isPartOf": {
        "@id": "https://lepetitmondedeschatschiens.com/#website"
      },
      "about": {
        "@id": "https://lepetitmondedeschatschiens.com/#organization"
      },
      "inLanguage": "fr-FR"
    }
  ]
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
