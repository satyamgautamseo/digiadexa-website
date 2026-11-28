import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { GraphicDesignHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { graphicDesignConfig } from "@/utils/services/graphicDesignData";
import { getSiteUrl, getPageContent, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const siteUrl = getSiteUrl();
    const pageSeo = await getPageContent("services-graphic-design");
    return buildPageMetadata(pageSeo, {
        title: "Graphic Design Services | Digiadexa — Brand Identity, Social & Ad Creatives",
        description:
            "Communicate your brand clearly with Digiadexa's graphic design services. Brand identity, social media creatives, performance ad designs, and marketing collateral.",
        path: `${siteUrl}/services/graphic-design`,
    });
}

const GraphicDesignPage = () => (
    <ServicePageTemplate config={graphicDesignConfig} heroVisual={<GraphicDesignHeroVisual />} servicePath="/services/graphic-design" />
);

export default GraphicDesignPage;
