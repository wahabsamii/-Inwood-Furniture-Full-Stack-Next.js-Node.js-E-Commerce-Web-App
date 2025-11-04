import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Header from "@/components/Header";
import NewsletterAndFooter from "@/components/NewsletterAndFooter";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Inwood Furneture collections",
  description: "Inwood Furneture collections full stack app",
  icons: {
    icon: "/fav.png", // or "/icon.png"
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          <CartProvider>
          {/* <Header /> */}
          {children}
          {/* <NewsletterAndFooter /> */}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
