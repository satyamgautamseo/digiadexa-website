import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { WebsiteDevelopmentHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { websiteDevelopmentConfig } from "@/utils/services/websiteDevelopmentData";
import { getSiteUrl, getPageContent, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const siteUrl = getSiteUrl();
    const pageSeo = await getPageContent("services-website-development");
    return buildPageMetadata(pageSeo, {
        title: "Website Development Services | Digiadexa — Responsive Websites, UX & CMS",
        description:
            "Build a fast, conversion-ready website with Digiadexa's website development services. Custom business websites, landing pages, UX design, CMS setup, integrations, and support.",
        path: `${siteUrl}/services/website-development`,
    });
}

const WebsiteDevelopmentPage = () => (
    <ServicePageTemplate config={websiteDevelopmentConfig} heroVisual={<WebsiteDevelopmentHeroVisual />} servicePath="/services/website-development" />
);

export default WebsiteDevelopmentPage;
