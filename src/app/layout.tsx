import type { Metadata } from "next";
import "./globals.css";
import Preloader from "@/components/ui/preloader";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import ScrollToTop from "@/components/sections/scrollToTop";
import BootstrapForBrowser from "@/components/sections/bootstrapForBrowser";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import EnquiryPopup from "@/components/ui/EnquiryPopup";

export const metadata: Metadata = {
  title: "Digiadexa — Digital Marketing Agency",
  description: "Digiadexa is a full-service digital marketing agency helping brands grow with web design, SEO, social media, PPC, branding and analytics.",
  keywords: "digital marketing, SEO, web design, social media marketing, PPC, branding, Digiadexa"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <BootstrapForBrowser />
        <Preloader />
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
        <WhatsAppButton />
        <EnquiryPopup />
      </body>
    </html>
  );
}
