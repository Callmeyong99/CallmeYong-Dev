import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Press_Start_2P,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start-2p",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BYK.Dev — Kong Bang Yong | Full-Stack Developer",
  description:
    "Personal developer portfolio of Kong Bang Yong (BYK.Dev), a Full-Stack Developer from Malaysia building digital experiences and practical software solutions.",
  keywords: [
    "Kong Bang Yong",
    "BYK.Dev",
    "Full-Stack Developer",
    "Malaysia",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "ASP.NET Core",
    "Developer Portfolio",
  ],
  authors: [{ name: "Kong Bang Yong" }],
  openGraph: {
    title: "BYK.Dev — Kong Bang Yong | Full-Stack Developer",
    description:
      "Building digital experiences, one pixel at a time. Full-Stack Developer based in Malaysia, open to remote opportunities.",
    type: "website",
    locale: "en_US",
    siteName: "BYK.Dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "BYK.Dev — Kong Bang Yong | Full-Stack Developer",
    description:
      "Building digital experiences, one pixel at a time. Full-Stack Developer based in Malaysia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${pressStart2P.variable}`}
    >
      <body className="min-h-screen bg-bg text-fg antialiased selection:bg-pixel-green/60 selection:text-fg">
        {children}
      </body>
    </html>
  );
}
