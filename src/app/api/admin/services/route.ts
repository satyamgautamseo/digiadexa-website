import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { sanitizeHtml, slugify } from "@/lib/sanitize";

export async function GET(req: NextRequest) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const q = req.nextUrl.searchParams.get("q")?.trim() || "";
    const status = req.nextUrl.searchParams.get("status")?.trim() || "";
    const category = req.nextUrl.searchParams.get("category")?.trim() || "";

    const where: Record<string, unknown> = {};
    if (status === "published" || status === "draft") where.status = status;
    if (category) where.category = category;
    if (q) {
        where.OR = [
            { name: { contains: q } },
            { slug: { contains: q } },
            { shortDescription: { contains: q } },
        ];
    }

    const services = await prisma.service.findMany({
        where,
        orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
    });

    return NextResponse.json({ services });
}

export async function POST(req: NextRequest) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const name = String(body.name || "").trim();
        const rawSlug = String(body.slug || name).trim();
        const slug = slugify(rawSlug);

        if (!name || !slug) {
            return NextResponse.json({ error: "Service name and valid slug are required" }, { status: 400 });
        }

        const existing = await prisma.service.findUnique({ where: { slug } });
        if (existing) {
            return NextResponse.json({ error: `A service with slug "${slug}" already exists.` }, { status: 409 });
        }

        const status = body.status === "published" ? "published" : "draft";
        const rawSections = Array.isArray(body.sections) ? body.sections : [];
        const sanitizedSections = rawSections.map((sec: { heading?: string; body?: string }) => ({
            heading: String(sec.heading || "").trim(),
            body: sanitizeHtml(String(sec.body || "")),
        }));

        const service = await prisma.service.create({
            data: {
                name,
                slug,
                shortDescription: body.shortDescription ? String(body.shortDescription).trim() : null,
                eyebrow: body.eyebrow ? String(body.eyebrow).trim() : null,
                eyebrowIcon: body.eyebrowIcon ? String(body.eyebrowIcon).trim() : "ri-stack-line",
                heroHeading: body.heroHeading ? String(body.heroHeading).trim() : null,
                heroHighlight: body.heroHighlight ? String(body.heroHighlight).trim() : null,
                heroDescription: body.heroDescription ? String(body.heroDescription).trim() : null,
                image: body.image ? String(body.image).trim() : null,
                imageAlt: body.imageAlt ? String(body.imageAlt).trim() : null,
                icon: body.icon ? String(body.icon).trim() : "ri-stack-line",
                ctaLabel: body.ctaLabel ? String(body.ctaLabel).trim() : "Start Your Project",
                ctaLink: body.ctaLink ? String(body.ctaLink).trim() : "/contact",
                category: String(body.category || "Marketing").trim(),
                sections: JSON.stringify(sanitizedSections),
                faqs: Array.isArray(body.faqs) ? JSON.stringify(body.faqs) : null,
                displayOrder: Number.isFinite(Number(body.displayOrder)) ? Number(body.displayOrder) : 0,
                featured: Boolean(body.featured),
                status,
                publishedAt: status === "published" ? new Date() : null,
                seoTitle: body.seoTitle ? String(body.seoTitle).trim() : null,
                metaDescription: body.metaDescription ? String(body.metaDescription).trim() : null,
                canonicalUrl: body.canonicalUrl ? String(body.canonicalUrl).trim() : null,
                ogTitle: body.ogTitle ? String(body.ogTitle).trim() : null,
                ogDescription: body.ogDescription ? String(body.ogDescription).trim() : null,
                ogImage: body.ogImage ? String(body.ogImage).trim() : null,
                ogImageAlt: body.ogImageAlt ? String(body.ogImageAlt).trim() : null,
                noIndex: Boolean(body.noIndex),
                noFollow: Boolean(body.noFollow),
            },
        });

        return NextResponse.json({ service }, { status: 201 });
    } catch (err) {
        console.error("Create service error:", err);
        return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
    }
}
