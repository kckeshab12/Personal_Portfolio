import { Geist, Geist_Mono } from "next/font/google";
import ThemeToggle from "./components/ThemeToggle";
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
  metadataBase: new URL("https://keshabkc.com"),
  title: {
    default: "Keshab KC | Technology Professional",
    template: "%s | Keshab KC",
  },
  description:
    "Portfolio of Keshab KC, a technology professional with experience in software development, technical training, operations, and leadership.",
  keywords: ["Keshab KC", "Software Developer", "Technical Trainer", "IT Professional", "Nepal"],
  openGraph: {
    title: "Keshab KC | Technology Professional",
    description: "Software development, technical training, operations, and leadership.",
    type: "website",
    images: ["/pic44.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keshab KC | Technology Professional",
    description: "Software development, technical training, operations, and leadership.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <div className="theme-fab"><ThemeToggle /></div>
      </body>
    </html>
  );
}
