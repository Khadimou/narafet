import type { Metadata } from "next";
import "./globals.css";
import { Montserrat, Inter } from "next/font/google";

const headingFont = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap"
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  title: "NARAFET – Disques démaquillants en velours de bambou",
  description:
    "NARAFET, le rituel démaquillage en velours de bambou noir. Douceur premium, geste durable, compatible avec vos produits préférés. Disponible sur Amazon France.",
  keywords: [
    "disques démaquillants réutilisables",
    "velours de bambou",
    "démaquillage écologique",
    "NARAFET",
    "beauté naturelle",
    "zéro déchet"
  ],
  authors: [{ name: "NARAFET" }],
  openGraph: {
    title: "NARAFET – Le rituel démaquillage que votre peau mérite",
    description:
      "Kit complet de disques démaquillants en velours de bambou noir, bandeau spa et sac de lavage. Premium, naturel et durable.",
    type: "website",
    url: "https://example.com",
    images: [
      {
        url: "/images/pad_noir_blanc.jpg",
        width: 1200,
        height: 630,
        alt: "Kit NARAFET de disques démaquillants en velours de bambou noir"
      }
    ],
    siteName: "NARAFET",
    locale: "fr_FR"
  },
  twitter: {
    card: "summary_large_image",
    title: "NARAFET – Le rituel démaquillage que votre peau mérite",
    description:
      "Kit complet de disques démaquillants en velours de bambou. Premium, naturel et durable.",
    images: ["/images/pad_noir_blanc.jpg"]
  },
  metadataBase: new URL("https://example.com"),
  icons: {
    icon: "/icon.png",
    apple: "/icon.png"
  }
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="fr">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} bg-narafet-egg text-narafet-black antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

