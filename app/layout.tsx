import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { layoutStyles } from "@/lib/styles/layout";

const inter = Inter({
  variable: "--font-sans", //Creates a CSS variable name
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif", //Creates a CSS variable name
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ),
  title: {
    default: 'Sacrament Meeting Planner',
    template: '%s | Sacrament Meeting Planner',
  },
  description:
    'Digital ward sacrament meeting bulletin and agenda planner for viewing weekly programs, hymns, speakers, and ward business.',
  openGraph: {
    title: 'Sacrament Meeting Planner',
    description:
      'View weekly sacrament meeting programs, hymns, speakers, and announcements.',
    type: 'website',
    images: [
      {
        url: '/hero-church.jpg',
        width: 1200,
        height: 630,
        alt: 'Sacrament Meeting Planner church building.',
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${layoutStyles.html}`}
    >
      <body className={layoutStyles.body}>
        <Header />
        <main className={layoutStyles.main}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
