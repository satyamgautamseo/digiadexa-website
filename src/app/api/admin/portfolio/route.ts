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
            { title: { contains: q } },
            { slug: { contains: q } },
            { clientName: { contains: q } },
            { industry: { contains: q } },
        ];
    }

    const projects = await prisma.portfolioProject.findMany({
        where,
        orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
    });

    return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const title = String(body.title || "").trim();
        const rawSlug = String(body.slug || title).trim();
        const slug = slugify(rawSlug);

        if (!title || !slug) {
            return NextResponse.json({ error: "Project title and valid slug are required" }, { status: 400 });
        }

        const existing = await prisma.portfolioProject.findUnique({ where: { slug } });
        if (existing) {
            return NextResponse.json({ error: `A project with slug "${slug}" already exists.` }, { status: 409 });
        }

        const status = body.status === "published" ? "published" : "draft";
        const publishedAt =
            status === "published"
                ? body.publishedAt
                    ? new Date(body.publishedAt)
                    : new Date()
                : body.publishedAt
                ? new Date(body.publishedAt)
                : null;

        const project = await prisma.portfolioProject.create({
            data: {
                title,
                slug,
                clientName: body.clientName ? String(body.clientName).trim() : null,
                shortDescription: body.shortDescription ? String(body.shortDescription).trim() : null,
                industry: body.industry ? String(body.industry).trim() : null,
                serviceType: body.serviceType ? String(body.serviceType).trim() : null,
                coverImage: body.coverImage ? String(body.coverImage).trim() : null,
                coverImageAlt: body.coverImageAlt ? String(body.coverImageAlt).trim() : null,
                gallery: Array.isArray(body.gallery) ? JSON.stringify(body.gallery) : null,
                overview: body.overview ? sanitizeHtml(String(body.overview)) : null,
                challenge: body.challenge ? sanitizeHtml(String(body.challenge)) : null,
                strategy: body.strategy ? sanitizeHtml(String(body.strategy)) : null,
                workDelivered: body.workDelivered ? sanitizeHtml(String(body.workDelivered)) : null,
                outcome: body.outcome ? sanitizeHtml(String(body.outcome)) : null,
                results: Array.isArray(body.results) ? JSON.stringify(body.results) : null,
                resultsConfirmed: Boolean(body.resultsConfirmed),
                projectUrl: body.projectUrl ? String(body.projectUrl).trim() : null,
                completionDate: body.completionDate ? String(body.completionDate).trim() : null,
                category: String(body.category || "Web & Software").trim(),
                tags: body.tags ? String(body.tags).trim() : null,
                featured: Boolean(body.featured),
                displayOrder: Number.isFinite(Number(body.displayOrder)) ? Number(body.displayOrder) : 0,
                status,
                publishedAt,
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

        return NextResponse.json({ project }, { status: 201 });
    } catch (err) {
        console.error("Create portfolio project error:", err);
        return NextResponse.json({ error: "Failed to create portfolio project" }, { status: 500 });
    }
}
