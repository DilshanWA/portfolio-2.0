import Provider from './providers';
import './globals.css';
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"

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
    <html lang="en" suppressHydrationWarning>
      <head />
      <body>
        <Provider>
          {children}
          <Analytics />
        </Provider>
      </body>
    </html>
  );
}