import Provider from './providers';
import './globals.css';
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { Cormorant_Garamond, Manrope } from "next/font/google"

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display-family",
  weight: ["400", "500", "600"],
})

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body-family",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://dilshanarachchige.me"),

  title: {
    default: "Dilshan Arachchige | Full Stack Developer",
    template: "%s | Dilshan Arachchige",
  },

  description:
    "Dilshan Arachchige is a Full Stack Developer specializing in building web applications with modern technologies. Explore his portfolio, projects, and contact information.",

  applicationName: "Dilshan Arachchige",

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Dilshan Arachchige",
    title: "Dilshan Arachchige | Full Stack Developer",
    description: "Dilshan Arachchige is a Full Stack Developer specializing in building web applications with modern technologies. Explore his portfolio, projects, and contact information.",
    url: "https://dilshanarachchige.me",
    images: ["/og-image.jpg"],
  },

  twitter: {
    card: "summary_large_image",
    title: "Dilshan Arachchige | Full Stack Developer",
    description: "Dilshan Arachchige is a Full Stack Developer specializing in building web applications with modern technologies. Explore his portfolio, projects, and contact information.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} scroll-smooth scroll-pt-[100px] max-[760px]:scroll-pt-[78px]`} suppressHydrationWarning>
      <head />
      <body className="m-0 bg-background bg-[radial-gradient(ellipse_at_82%_4%,rgba(116,28,38,0.18),transparent_35rem)] font-sans text-foreground antialiased selection:bg-[#8e2d36] selection:text-white [-webkit-tap-highlight-color:transparent]">
        <Provider>
          {children}
          <Analytics />
        </Provider>
      </body>
    </html>
  );
}