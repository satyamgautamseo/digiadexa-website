import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
    const siteUrl = getSiteUrl();
    const isStagingOrPreview =
        process.env.NEXT_PUBLIC_NOINDEX === "true" ||
        process.env.VERCEL_ENV === "preview";

    if (isStagingOrPreview) {
        return {
            rules: [{ userAgent: "*", disallow: "/" }],
            sitemap: `${siteUrl}/sitemap.xml`,
        };
    }

    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/admin/", "/api/admin/"],
            },
        ],
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}
