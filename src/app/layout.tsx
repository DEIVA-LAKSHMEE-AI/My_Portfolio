import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deiva Lakshmee | AI & Machine Learning Engineer",
  description:
    "AI & Data Science student passionate about building ML, NLP, and Full-Stack solutions. Explore projects in Parkinson's detection, NLP chatbots, IoT systems, and more.",
  keywords: [
    "Deiva Lakshmee",
    "AI Engineer",
    "Machine Learning",
    "NLP",
    "Deep Learning",
    "Full Stack Developer",
    "React",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Deiva Lakshmee" }],
  openGraph: {
    title: "Deiva Lakshmee | AI & Machine Learning Engineer",
    description:
      "Exploring the intersection of AI, NLP, IoT, and Full-Stack Development. Building real-world AI solutions.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deiva Lakshmee | AI & Machine Learning Engineer",
    description: "AI & Data Science student building real-world solutions.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-background text-text-primary font-body antialiased">
        {children}
      </body>
    </html>
  );
}
