import type { MetadataRoute } from "next";
import prisma from "@/lib/prisma";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const BUILTIN_SERVICES: { key: string; path: string }[] = [
    { key: "services-seo", path: "/services/seo" },
    { key: "services-ai-seo", path: "/services/ai-seo" },
    { key: "services-local-seo", path: "/services/local-seo" },
    { key: "services-performance-marketing", path: "/services/performance-marketing" },
    { key: "services-social-media-marketing", path: "/services/social-media-marketing" },
    { key: "services-graphic-design", path: "/services/graphic-design" },
    { key: "services-website-development", path: "/services/website-development" },
    { key: "services-software-development", path: "/services/software-development" },
    { key: "services-app-development", path: "/services/app-development" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const siteUrl = getSiteUrl();

    try {
        const [pages, publishedPosts, publishedServices, publishedPortfolio] = await Promise.all([
            prisma.pageContent.findMany({ select: { pageKey: true, noIndex: true, canonicalUrl: true, updatedAt: true } }),
            prisma.post.findMany({
                where: { status: "published", noIndex: false },
                orderBy: { publishedAt: "desc" },
                select: { slug: true, canonicalUrl: true, updatedAt: true, publishedAt: true },
            }),
            prisma.service.findMany({
                where: { status: "published", noIndex: false },
                orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
                select: { slug: true, canonicalUrl: true, updatedAt: true, publishedAt: true },
            }),
            prisma.portfolioProject.findMany({
                where: { status: "published", noIndex: false },
                orderBy: [{ displayOrder: "asc" }, { publishedAt: "desc" }],
                select: { slug: true, canonicalUrl: true, updatedAt: true, publishedAt: true },
            }),
        ]);

        const pageMap = new Map(pages.map((p) => [p.pageKey, p]));

        const corePages: { key: string; path: string }[] = [
            { key: "home", path: "" },
            { key: "about", path: "/about" },
            { key: "contact", path: "/contact" },
            { key: "portfolio", path: "/portfolio" },
            { key: "blog", path: "/blog" },
        ];

        const staticEntries: MetadataRoute.Sitemap = corePages
            .filter((cp) => !pageMap.get(cp.key)?.noIndex)
            .map((cp) => {
                const cfg = pageMap.get(cp.key);
                const url = cfg?.canonicalUrl?.startsWith("http")
                    ? cfg.canonicalUrl
                    : `${siteUrl}${cp.path}`;
                return {
                    url,
                    lastModified: cfg?.updatedAt || new Date(),
                };
            });

        const builtinServiceEntries: MetadataRoute.Sitemap = BUILTIN_SERVICES
            .filter((svc) => !pageMap.get(svc.key)?.noIndex)
            .map((svc) => {
                const cfg = pageMap.get(svc.key);
                const url = cfg?.canonicalUrl?.startsWith("http")
                    ? cfg.canonicalUrl
                    : `${siteUrl}${svc.path}`;
                return {
                    url,
                    lastModified: cfg?.updatedAt || new Date(),
                };
            });

        const builtinSet = new Set(BUILTIN_SERVICES.map((s) => s.path));
        const cmsServiceEntries: MetadataRoute.Sitemap = publishedServices
            .filter((s) => !builtinSet.has(`/services/${s.slug}`))
            .map((s) => ({
                url: s.canonicalUrl?.startsWith("http") ? s.canonicalUrl : `${siteUrl}/services/${s.slug}`,
                lastModified: s.updatedAt || s.publishedAt || new Date(),
            }));

        const portfolioEntries: MetadataRoute.Sitemap = publishedPortfolio.map((p) => ({
            url: p.canonicalUrl?.startsWith("http") ? p.canonicalUrl : `${siteUrl}/portfolio/${p.slug}`,
            lastModified: p.updatedAt || p.publishedAt || new Date(),
        }));

        const postEntries: MetadataRoute.Sitemap = publishedPosts.map((post) => ({
            url: post.canonicalUrl?.startsWith("http") ? post.canonicalUrl : `${siteUrl}/blog/${post.slug}`,
            lastModified: post.updatedAt || post.publishedAt || new Date(),
        }));

        return [
            ...staticEntries,
            ...builtinServiceEntries,
            ...cmsServiceEntries,
            ...portfolioEntries,
            ...postEntries,
        ];
    } catch {
        return ["", "/about", "/contact", "/portfolio", "/blog", ...BUILTIN_SERVICES.map((s) => s.path)].map((path) => ({
            url: `${siteUrl}${path}`,
            lastModified: new Date(),
        }));
    }
}
