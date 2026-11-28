import type { Metadata } from "next";
import "./globals.css";
import prisma from "@/lib/prisma";
import Preloader from "@/components/ui/preloader";
import Header, { type DynamicServiceNavItem } from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import ScrollToTop from "@/components/sections/scrollToTop";
import BootstrapForBrowser from "@/components/sections/bootstrapForBrowser";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import EnquiryPopup from "@/components/ui/EnquiryPopup";
import PublicChromeWrapper from "@/components/ui/PublicChromeWrapper";

/** Site-wide fallback metadata — individual pages override title/description/canonical */
export const metadata: Metadata = {
  title: "Digiadexa — Digital Marketing & Software Development Agency",
  description:
    "Digiadexa is a full-service digital marketing and software development agency helping brands grow with SEO, AI SEO, performance marketing, website development, and mobile apps.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://digiadexa.com"
  ),
  openGraph: {
    siteName: "Digiadexa",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@Digiadexa",
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  let dynamicServices: DynamicServiceNavItem[] = [];
  try {
    const rows = await prisma.service.findMany({
      where: { status: "published" },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
      select: { name: true, slug: true, category: true, icon: true, shortDescription: true },
    });
    dynamicServices = rows.map((r) => ({
      label: r.name,
      href: `/services/${r.slug}`,
      category: r.category,
      icon: r.icon || "ri-stack-line",
      desc: r.shortDescription || `${r.name} by Digiadexa`,
    }));
  } catch {
    dynamicServices = [];
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <BootstrapForBrowser />
        <PublicChromeWrapper>
          <Preloader />
          <Header dynamicServices={dynamicServices} />
        </PublicChromeWrapper>
        {children}
        <PublicChromeWrapper>
          <Footer />
          <ScrollToTop />
          <WhatsAppButton />
          <EnquiryPopup />
        </PublicChromeWrapper>
      </body>
    </html>
  );
}
