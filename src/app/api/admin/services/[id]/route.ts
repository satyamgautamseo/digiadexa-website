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

    const service = await prisma.service.findUnique({ where: { id } });
    if (!service) return NextResponse.json({ error: "Service not found" }, { status: 404 });

    return NextResponse.json({ service });
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    try {
        const existing = await prisma.service.findUnique({ where: { id } });
        if (!existing) return NextResponse.json({ error: "Service not found" }, { status: 404 });

        const body = await req.json();
        const data: Record<string, unknown> = {};

        if (body.name !== undefined) data.name = String(body.name).trim();
        if (body.slug !== undefined) {
            const newSlug = slugify(String(body.slug));
            if (!newSlug) return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
            if (newSlug !== existing.slug) {
                const conflict = await prisma.service.findUnique({ where: { slug: newSlug } });
                if (conflict) {
                    return NextResponse.json({ error: `Slug "${newSlug}" is already in use.` }, { status: 409 });
                }
            }
            data.slug = newSlug;
        }
        if (body.shortDescription !== undefined) data.shortDescription = body.shortDescription ? String(body.shortDescription).trim() : null;
        if (body.eyebrow !== undefined) data.eyebrow = body.eyebrow ? String(body.eyebrow).trim() : null;
        if (body.eyebrowIcon !== undefined) data.eyebrowIcon = body.eyebrowIcon ? String(body.eyebrowIcon).trim() : null;
        if (body.heroHeading !== undefined) data.heroHeading = body.heroHeading ? String(body.heroHeading).trim() : null;
        if (body.heroHighlight !== undefined) data.heroHighlight = body.heroHighlight ? String(body.heroHighlight).trim() : null;
        if (body.heroDescription !== undefined) data.heroDescription = body.heroDescription ? String(body.heroDescription).trim() : null;
        if (body.image !== undefined) data.image = body.image ? String(body.image).trim() : null;
        if (body.imageAlt !== undefined) data.imageAlt = body.imageAlt ? String(body.imageAlt).trim() : null;
        if (body.icon !== undefined) data.icon = body.icon ? String(body.icon).trim() : null;
        if (body.ctaLabel !== undefined) data.ctaLabel = body.ctaLabel ? String(body.ctaLabel).trim() : null;
        if (body.ctaLink !== undefined) data.ctaLink = body.ctaLink ? String(body.ctaLink).trim() : null;
        if (body.category !== undefined) data.category = String(body.category || "Marketing").trim();
        if (body.sections !== undefined) {
            const rawSections = Array.isArray(body.sections) ? body.sections : [];
            const sanitizedSections = rawSections.map((sec: { heading?: string; body?: string }) => ({
                heading: String(sec.heading || "").trim(),
                body: sanitizeHtml(String(sec.body || "")),
            }));
            data.sections = JSON.stringify(sanitizedSections);
        }
        if (body.faqs !== undefined) {
            data.faqs = Array.isArray(body.faqs) ? JSON.stringify(body.faqs) : null;
        }
        if (body.displayOrder !== undefined) data.displayOrder = Number(body.displayOrder) || 0;
        if (body.featured !== undefined) data.featured = Boolean(body.featured);
        if (body.status !== undefined) {
            const nextStatus = body.status === "published" ? "published" : "draft";
            data.status = nextStatus;
            if (nextStatus === "published" && !existing.publishedAt) {
                data.publishedAt = new Date();
            }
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

        const service = await prisma.service.update({ where: { id }, data });
        if (
            typeof data.slug === "string" &&
            data.slug !== existing.slug &&
            (existing.status === "published" || existing.publishedAt !== null)
        ) {
            await recordSlugRedirect("service", existing.slug, data.slug);
        }
        return NextResponse.json({ service });
    } catch (err) {
        console.error("Update service error:", err);
        return NextResponse.json({ error: "Failed to update service" }, { status: 500 });
    }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    await prisma.service.delete({ where: { id } });
    return NextResponse.json({ ok: true });
}
