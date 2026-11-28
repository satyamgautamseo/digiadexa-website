import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { sanitizeHtml, slugify } from "@/lib/sanitize";
import { recordSlugRedirect } from "@/lib/redirects";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    const project = await prisma.portfolioProject.findUnique({ where: { id } });
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

    return NextResponse.json({ project });
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    try {
        const existing = await prisma.portfolioProject.findUnique({ where: { id } });
        if (!existing) return NextResponse.json({ error: "Project not found" }, { status: 404 });

        const body = await req.json();
        const data: Record<string, unknown> = {};

        if (body.title !== undefined) data.title = String(body.title).trim();
        if (body.slug !== undefined) {
            const newSlug = slugify(String(body.slug));
            if (!newSlug) return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
            if (newSlug !== existing.slug) {
                const conflict = await prisma.portfolioProject.findUnique({ where: { slug: newSlug } });
                if (conflict) {
                    return NextResponse.json({ error: `Slug "${newSlug}" is already in use.` }, { status: 409 });
                }
            }
            data.slug = newSlug;
        }
        if (body.clientName !== undefined) data.clientName = body.clientName ? String(body.clientName).trim() : null;
        if (body.shortDescription !== undefined) data.shortDescription = body.shortDescription ? String(body.shortDescription).trim() : null;
        if (body.industry !== undefined) data.industry = body.industry ? String(body.industry).trim() : null;
        if (body.serviceType !== undefined) data.serviceType = body.serviceType ? String(body.serviceType).trim() : null;
        if (body.coverImage !== undefined) data.coverImage = body.coverImage ? String(body.coverImage).trim() : null;
        if (body.coverImageAlt !== undefined) data.coverImageAlt = body.coverImageAlt ? String(body.coverImageAlt).trim() : null;
        if (body.gallery !== undefined) data.gallery = Array.isArray(body.gallery) ? JSON.stringify(body.gallery) : null;
        if (body.overview !== undefined) data.overview = body.overview ? sanitizeHtml(String(body.overview)) : null;
        if (body.challenge !== undefined) data.challenge = body.challenge ? sanitizeHtml(String(body.challenge)) : null;
        if (body.strategy !== undefined) data.strategy = body.strategy ? sanitizeHtml(String(body.strategy)) : null;
        if (body.workDelivered !== undefined) data.workDelivered = body.workDelivered ? sanitizeHtml(String(body.workDelivered)) : null;
        if (body.outcome !== undefined) data.outcome = body.outcome ? sanitizeHtml(String(body.outcome)) : null;
        if (body.results !== undefined) data.results = Array.isArray(body.results) ? JSON.stringify(body.results) : null;
        if (body.resultsConfirmed !== undefined) data.resultsConfirmed = Boolean(body.resultsConfirmed);
        if (body.projectUrl !== undefined) data.projectUrl = body.projectUrl ? String(body.projectUrl).trim() : null;
        if (body.completionDate !== undefined) data.completionDate = body.completionDate ? String(body.completionDate).trim() : null;
        if (body.category !== undefined) data.category = String(body.category || "Web & Software").trim();
        if (body.tags !== undefined) data.tags = body.tags ? String(body.tags).trim() : null;
        if (body.featured !== undefined) data.featured = Boolean(body.featured);
        if (body.displayOrder !== undefined) data.displayOrder = Number(body.displayOrder) || 0;
        if (body.status !== undefined) {
            const nextStatus = body.status === "published" ? "published" : "draft";
            data.status = nextStatus;
            if (nextStatus === "published" && !existing.publishedAt) {
                data.publishedAt = body.publishedAt ? new Date(body.publishedAt) : new Date();
            }
        }
        if (body.publishedAt !== undefined && body.publishedAt) {
            data.publishedAt = new Date(body.publishedAt);
        }
        if (body.seoTitle !== undefined) data.seoTitle = body.seoTitle ? String(body.seoTitle).trim() : null;
        if (body.metaDescription !== undefined) data.metaDescription = body.metaDescription ? String(body.metaDescription).trim() : null;
        if (body.canonicalUrl !== undefined) data.canonicalUrl = body.canonicalUrl ? String(body.canonicalUrl).trim() : null;
        if (body.ogTitle !== undefined) data.ogTitle = body.ogTitle ? String(body.ogTitle).trim() : null;
        if (body.ogDescription !== undefined) data.ogDescription = body.ogDescription ? String(body.ogDescription).trim() : null;
        if (body.ogImage !== undefined) data.ogImage = body.ogImage ? String(body.ogImage).trim() : null;
        if (body.ogImageAlt !== undefined) data.ogImageAlt = body.ogImageAlt ? String(body.ogImageAlt).trim() : null;
        if (body.noIndex !== undefined) data.noIndex = Boolean(body.noIndex);
        if (body.noFollow !== undefined) data.noFollow = Boolean(body.noFollow);

        const project = await prisma.portfolioProject.update({ where: { id }, data });
        if (
            typeof data.slug === "string" &&
            data.slug !== existing.slug &&
            (existing.status === "published" || existing.publishedAt !== null)
        ) {
            await recordSlugRedirect("portfolio", existing.slug, data.slug);
        }
        return NextResponse.json({ project });
    } catch (err) {
        console.error("Update portfolio project error:", err);
        return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
    }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    await prisma.portfolioProject.delete({ where: { id } });
    return NextResponse.json({ ok: true });
}
