import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";

export async function GET(req: NextRequest) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const pageKey = req.nextUrl.searchParams.get("pageKey")?.trim();
    if (pageKey) {
        const page = await prisma.pageContent.findUnique({ where: { pageKey } });
        return NextResponse.json({ page });
    }

    const pages = await prisma.pageContent.findMany({ orderBy: { pageKey: "asc" } });
    return NextResponse.json({ pages });
}

export async function PUT(req: NextRequest) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const pageKey = String(body.pageKey || "").trim().toLowerCase();
        if (!pageKey) {
            return NextResponse.json({ error: "pageKey is required" }, { status: 400 });
        }

        const sectionsJson =
            typeof body.sections === "string"
                ? body.sections
                : body.sections !== undefined
                ? JSON.stringify(body.sections)
                : null;

        const data = {
            pageTitle: String(body.pageTitle || pageKey).trim().slice(0, 300),
            sections: sectionsJson,
            seoTitle: body.seoTitle ? String(body.seoTitle).trim().slice(0, 500) : null,
            metaDescription: body.metaDescription ? String(body.metaDescription).trim() : null,
            canonicalUrl: body.canonicalUrl ? String(body.canonicalUrl).trim().slice(0, 1000) : null,
            ogTitle: body.ogTitle ? String(body.ogTitle).trim().slice(0, 500) : null,
            ogDescription: body.ogDescription ? String(body.ogDescription).trim() : null,
            ogImage: body.ogImage ? String(body.ogImage).trim().slice(0, 1000) : null,
            ogImageAlt: body.ogImageAlt ? String(body.ogImageAlt).trim().slice(0, 500) : null,
            noIndex: Boolean(body.noIndex),
            noFollow: Boolean(body.noFollow),
        };

        const page = await prisma.pageContent.upsert({
            where: { pageKey },
            update: data,
            create: { pageKey, ...data },
        });

        if (pageKey.startsWith("services-")) {
            revalidatePath(`/services/${pageKey.replace(/^services-/, "")}`);
        } else if (pageKey === "home") {
            revalidatePath("/");
        } else {
            revalidatePath(`/${pageKey}`);
        }
        revalidatePath("/sitemap.xml");

        return NextResponse.json({ page });
    } catch (err) {
        console.error("PageContent save error:", err);
        return NextResponse.json({ error: "Failed to save page content" }, { status: 500 });
    }
}
