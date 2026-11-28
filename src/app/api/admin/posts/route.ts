import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { sanitizeHtml, slugify, parseFaqs } from "@/lib/sanitize";

export async function GET(request: Request) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const q = searchParams.get("q")?.trim();

    const where: Record<string, unknown> = {};
    if (status && (status === "draft" || status === "published")) {
        where.status = status;
    }
    if (q) {
        where.OR = [
            { title: { contains: q } },
            { slug: { contains: q } },
            { category: { contains: q } },
        ];
    }

    const posts = await prisma.post.findMany({
        where,
        orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json({ posts });
}

export async function POST(request: Request) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await request.json();
        const title = typeof body.title === "string" ? body.title.trim() : "";
        const rawSlug = typeof body.slug === "string" && body.slug.trim() ? body.slug : title;
        const slug = slugify(rawSlug);

        if (!title || !slug) {
            return NextResponse.json(
                { error: "Title and valid slug are required." },
                { status: 400 }
            );
        }

        const existing = await prisma.post.findUnique({ where: { slug } });
        if (existing) {
            return NextResponse.json(
                { error: `A post with slug "${slug}" already exists.` },
                { status: 409 }
            );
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

        const cleanFaqs = Array.isArray(body.faqs)
            ? parseFaqs(JSON.stringify(body.faqs))
            : [];

        const post = await prisma.post.create({
            data: {
                title,
                slug,
                excerpt: typeof body.excerpt === "string" ? body.excerpt.trim() : null,
                body: typeof body.body === "string" ? sanitizeHtml(body.body) : "",
                featuredImage: typeof body.featuredImage === "string" ? body.featuredImage.trim() || null : null,
                imageAlt: typeof body.imageAlt === "string" ? body.imageAlt.trim() || null : null,
                author: typeof body.author === "string" && body.author.trim() ? body.author.trim() : "Digiadexa",
                category: typeof body.category === "string" ? body.category.trim() || null : null,
                tags: typeof body.tags === "string" ? body.tags.trim() || null : null,
                status,
                publishedAt,
                seoTitle: typeof body.seoTitle === "string" ? body.seoTitle.trim() || null : null,
                metaDescription: typeof body.metaDescription === "string" ? body.metaDescription.trim() || null : null,
                canonicalUrl: typeof body.canonicalUrl === "string" ? body.canonicalUrl.trim() || null : null,
                ogTitle: typeof body.ogTitle === "string" ? body.ogTitle.trim() || null : null,
                ogDescription: typeof body.ogDescription === "string" ? body.ogDescription.trim() || null : null,
                ogImage: typeof body.ogImage === "string" ? body.ogImage.trim() || null : null,
                noIndex: Boolean(body.noIndex),
                faqs: cleanFaqs.length > 0 ? JSON.stringify(cleanFaqs) : null,
            },
        });

        return NextResponse.json({ ok: true, post }, { status: 201 });
    } catch (err) {
        console.error("Create post error:", err);
        return NextResponse.json({ error: "Failed to create post." }, { status: 500 });
    }
}
