import type { Metadata } from "next";
import { Outfit, Playfair_Display, Roboto } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://kailash-hospital.vercel.app"),
  title: "Kailash Hospital - Best Clinic & Multi-Specialty Hospital in Noida",
  description: "Kailash Hospital is the best clinic and hospital in Noida, offering 24/7 emergency care, expert surgeons, and advanced medical facilities. Trusted healthcare for Cardiology, Neurology, Orthopedics & more.",
  keywords: ["Best Clinic in City", "Top Hospital in Noida", "Kailash Hospital", "Emergency Care", "Cardiology", "Neurology", "Orthopedics", "Surgery", "Best Hospital Noida", "Multi-Specialty Hospital"],
  authors: [{ name: "Kailash Hospital" }],
  creator: "Kailash Hospital",
  publisher: "Kailash Hospital",
  icons: {
    icon: "/images/medivine-icon.png",
    apple: "/images/medivine-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://kailash-hospital.vercel.app",
    siteName: "Kailash Hospital",
    title: "Kailash Hospital - Best Multi-Specialty Hospital in Noida",
    description: "24/7 Emergency Care | Expert Doctors | Advanced Medical Facilities. Trusted healthcare for Cardiology, Neurology, Orthopedics & more.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kailash Hospital - Multi-Specialty Hospital in Noida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kailash Hospital - Best Multi-Specialty Hospital in Noida",
    description: "24/7 Emergency Care | Expert Doctors | Advanced Medical Facilities",
    images: ["/og-image.png"],
    creator: "@kailashhospital",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Noida",
    "geo.position": "28.5355;77.3910",
    "ICBM": "28.5355, 77.3910",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    "name": "Kailash Hospital",
    "description": "Multi-specialty hospital offering 24/7 emergency care, expert doctors, and advanced medical facilities in Noida.",
    "url": "https://kailash-hospital.vercel.app",
    "logo": "https://kailash-hospital.vercel.app/kailash-logo.png",
    "image": "https://kailash-hospital.vercel.app/og-image.png",
    "telephone": "+91-120-2444444",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "H-33, Sector 27",
      "addressLocality": "Noida",
      "addressRegion": "Uttar Pradesh",
      "postalCode": "201301",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "28.5355",
      "longitude": "77.3910"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    },
    "medicalSpecialty": ["Cardiology", "Neurology", "Orthopedics", "Emergency Medicine", "Radiology"],
    "sameAs": [
      "https://facebook.com/kailashhospital",
      "https://twitter.com/kailashhospital",
      "https://instagram.com/kailashhospital"
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${outfit.variable} ${playfair.variable} ${roboto.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

