import type { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { AppDevelopmentHeroVisual } from "@/components/services/ServiceHeroVisuals";
import { appDevelopmentConfig } from "@/utils/services/appDevelopmentData";
import { getSiteUrl, getPageContent, buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
    const siteUrl = getSiteUrl();
    const pageSeo = await getPageContent("services-app-development");
    return buildPageMetadata(pageSeo, {
        title: "App Development Services | Digiadexa — Mobile App Planning, Design & Release",
        description:
            "Launch reliable mobile apps with Digiadexa's app development services. Mobile planning, UI/UX design, iOS and Android development, QA testing, store release, and maintenance.",
        path: `${siteUrl}/services/app-development`,
    });
}

const AppDevelopmentPage = () => (
    <ServicePageTemplate config={appDevelopmentConfig} heroVisual={<AppDevelopmentHeroVisual />} servicePath="/services/app-development" />
);

export default AppDevelopmentPage;
