import { Inter, JetBrains_Mono } from "next/font/google";
import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata = {
  title: "Abdishakoor Hassan | Software for small businesses",
  description: "Online shops, offline point of sale and WiFi billing for small and medium businesses, built in Nairobi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans">
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
