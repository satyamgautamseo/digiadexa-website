import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { sanitizeHtml, slugify, parseFaqs } from "@/lib/sanitize";
import { recordSlugRedirect } from "@/lib/redirects";

export async function GET(
    _request: Request,
    { params }: { params: { id: string } }
) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
    }

    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) return NextResponse.json({ error: "Post not found." }, { status: 404 });

    return NextResponse.json({ post });
}

export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
    }

    try {
        const existingPost = await prisma.post.findUnique({ where: { id } });
        if (!existingPost) {
            return NextResponse.json({ error: "Post not found." }, { status: 404 });
        }

        const body = await request.json();
        const data: Record<string, unknown> = {};

        if (typeof body.title === "string") {
            const title = body.title.trim();
            if (!title) return NextResponse.json({ error: "Title cannot be empty." }, { status: 400 });
            data.title = title;
        }

        if (typeof body.slug === "string") {
            const slug = slugify(body.slug);
            if (!slug) return NextResponse.json({ error: "Slug cannot be empty." }, { status: 400 });
            if (slug !== existingPost.slug) {
                const collision = await prisma.post.findUnique({ where: { slug } });
                if (collision) {
                    return NextResponse.json({ error: `Slug "${slug}" is already in use.` }, { status: 409 });
                }
            }
            data.slug = slug;
        }

        if (typeof body.excerpt === "string") data.excerpt = body.excerpt.trim() || null;
        if (typeof body.body === "string") data.body = sanitizeHtml(body.body);
        if (typeof body.featuredImage === "string") data.featuredImage = body.featuredImage.trim() || null;
        if (typeof body.imageAlt === "string") data.imageAlt = body.imageAlt.trim() || null;
        if (typeof body.author === "string") data.author = body.author.trim() || "Digiadexa";
        if (typeof body.category === "string") data.category = body.category.trim() || null;
        if (typeof body.tags === "string") data.tags = body.tags.trim() || null;
        if (typeof body.seoTitle === "string") data.seoTitle = body.seoTitle.trim() || null;
        if (typeof body.metaDescription === "string") data.metaDescription = body.metaDescription.trim() || null;
        if (typeof body.canonicalUrl === "string") data.canonicalUrl = body.canonicalUrl.trim() || null;
        if (typeof body.ogTitle === "string") data.ogTitle = body.ogTitle.trim() || null;
        if (typeof body.ogDescription === "string") data.ogDescription = body.ogDescription.trim() || null;
        if (typeof body.ogImage === "string") data.ogImage = body.ogImage.trim() || null;
        if (typeof body.noIndex === "boolean") data.noIndex = body.noIndex;

        if (Array.isArray(body.faqs)) {
            const cleanFaqs = parseFaqs(JSON.stringify(body.faqs));
            data.faqs = cleanFaqs.length > 0 ? JSON.stringify(cleanFaqs) : null;
        }

        if (body.status === "published" || body.status === "draft") {
            data.status = body.status;
            if (body.status === "published" && !existingPost.publishedAt && !body.publishedAt) {
                data.publishedAt = new Date();
            }
        }

        if (body.publishedAt) {
            data.publishedAt = new Date(body.publishedAt);
        } else if (body.publishedAt === null) {
            data.publishedAt = null;
        }

        const post = await prisma.post.update({ where: { id }, data });
        if (
            typeof data.slug === "string" &&
            data.slug !== existingPost.slug &&
            (existingPost.status === "published" || existingPost.publishedAt !== null)
        ) {
            await recordSlugRedirect("post", existingPost.slug, data.slug);
        }
        return NextResponse.json({ ok: true, post });
    } catch (err) {
        console.error("Update post error:", err);
        return NextResponse.json({ error: "Failed to update post." }, { status: 500 });
    }
}

export async function DELETE(
    _request: Request,
    { params }: { params: { id: string } }
) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
    }

    try {
        await prisma.post.delete({ where: { id } });
        return NextResponse.json({ ok: true });
    } catch {
        return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }
}
