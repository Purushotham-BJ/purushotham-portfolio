import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://purushotham-bj.vercel.app"),
  title: "Purushotham B J | Cloud Engineer & DevOps Engineer",
  description:
    "Computer Science student at NIE Mysuru (CGPA: 9.18) building scalable cloud-native applications, CI/CD pipelines, and distributed systems. Proficient in AWS, Docker, Kubernetes, Spring Boot, and modern DevOps practices.",
  keywords: [
    "Purushotham BJ",
    "Cloud Engineer",
    "DevOps Engineer",
    "Software Engineer",
    "AWS",
    "Docker",
    "Kubernetes",
    "NIE Mysuru",
    "Backend Developer",
    "Full Stack Developer",
    "Spring Boot",
    "React",
    "Node.js",
    "Distributed Systems",
    "Microservices",
  ],
  authors: [{ name: "Purushotham B J", url: "https://github.com/Purushotham-BJ" }],
  creator: "Purushotham B J",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://purushotham-bj.vercel.app",
    title: "Purushotham B J | Cloud Engineer & DevOps Engineer",
    description:
      "Building scalable cloud-native applications, distributed systems, and modern DevOps infrastructure.",
    siteName: "Purushotham B J Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Purushotham B J Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Purushotham B J | Cloud Engineer & DevOps Engineer",
    description: "Building scalable cloud-native applications and DevOps infrastructure.",
    images: ["/og-image.png"],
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
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <Toaster position="bottom-right" theme="dark" />
        </ThemeProvider>
      </body>
    </html>
  );
}
