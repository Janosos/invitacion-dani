import type { Metadata, Viewport } from "next";
import { Anton, Permanent_Marker, Space_Grotesk } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const permanentMarker = Permanent_Marker({
  variable: "--font-marker",
  subsets: ["latin"],
  weight: "400",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://invitacion-la-nanic.vercel.app";

const ogImageUrl = `${siteUrl}/bannerseo.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "La Nanic • ¡Te invito a mi Cumpleaños! | Spider-Verse",
  description:
    "Acompaña a la nanic a celebrar su cumpleaños al estilo Spider-Man: Miles Morales. 09 de Enero a partir de las 11:00 AM en San Pedro. Mesa de regalos: sobrecito.",
  keywords: [
    "La Nanic",
    "invitación de cumpleaños",
    "Spider-Man",
    "Miles Morales",
    "Spider-Verse",
    "San Pedro",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    locale: "es_MX",
    siteName: "Cumpleaños de La Nanic",
    title: "La Nanic • ¡Cumpleaños en el Spider-Verse!",
    description:
      "Te invitamos a celebrar a la nanic el 09 de Enero a partir de las 11:00 AM en San Pedro. Mesa de regalos: sobrecito.",
    images: [
      {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Invitación de Cumpleaños de La Nanic - Spider-Man Miles Morales",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "La Nanic • ¡Cumpleaños en el Spider-Verse!",
    description:
      "09 de Enero a partir de las 11:00 AM en San Pedro. Mesa de regalos: sobrecito.",
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${anton.variable} ${permanentMarker.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-spider-black font-sans text-comic-paper antialiased selection:bg-miles-red selection:text-white">
        {children}
      </body>
    </html>
  );
}
