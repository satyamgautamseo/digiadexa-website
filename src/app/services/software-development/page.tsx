import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { SoftwareDevelopmentHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { softwareDevelopmentConfig } from "@/utils/services/softwareDevelopmentData";
import { getSiteUrl, getPageContent, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const siteUrl = getSiteUrl();
    const pageSeo = await getPageContent("services-software-development");
    return buildPageMetadata(pageSeo, {
        title: "Software Development Services | Digiadexa — Custom Web Portals & Workflow Tools",
        description:
            "Streamline operations with Digiadexa's custom software development services. Web software, client portals, workflow tools, API integrations, and ongoing maintenance.",
        path: `${siteUrl}/services/software-development`,
    });
}

const SoftwareDevelopmentPage = () => (
    <ServicePageTemplate config={softwareDevelopmentConfig} heroVisual={<SoftwareDevelopmentHeroVisual />} servicePath="/services/software-development" />
);

export default SoftwareDevelopmentPage;
