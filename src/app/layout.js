import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata = {
  title: "Dev Raj | Full-Stack Architect & Applied AI Specialist",
  description:
    "Building scalable web systems & intelligent AI solutions. Full-Stack Developer specializing in Next.js, Node.js, MongoDB, Azure, AWS, Docker, and AI/ML.",
  keywords: ["Full-Stack Developer", "AI Specialist", "Next.js", "Node.js", "Portfolio", "Dev Raj"],
  authors: [{ name: "Dev Raj" }],
  openGraph: {
    title: "Dev Raj | Full-Stack Architect & Applied AI Specialist",
    description: "Building scalable web systems & intelligent AI solutions.",
    url: "https://imdevraj.com",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
