import "bootstrap/dist/css/bootstrap.min.css";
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

export const metadata = {
  title: "Muhammad Afzaal | Software Engineer Portfolio",
  description:
    "Muhammad Afzaal - Software Engineer | Full-Stack Developer | WordPress & React Specialist. Building scalable web applications, AI-powered solutions, and exceptional digital experiences.",
  keywords: [
    "Muhammad Afzaal",
    "Software Engineer",
    "Full-Stack Developer",
    "WordPress",
    "React",
    "Next.js",
    "Database Engineering",
    "UI/UX Design",
    "AI Solutions",
  ],
  authors: [{ name: "Muhammad Afzaal" }],
  openGraph: {
    title: "Muhammad Afzaal | Software Engineer Portfolio",
    description:
      "Building scalable web applications, intelligent automation systems, AI-powered solutions, and exceptional digital experiences.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
