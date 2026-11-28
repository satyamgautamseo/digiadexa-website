import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import {
    ALLOWED_IMAGE_MIME_TYPES,
    MAX_IMAGE_SIZE_BYTES,
    getStorageConfigStatus,
} from "@/lib/storage";

export async function GET(req: NextRequest) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const q = req.nextUrl.searchParams.get("q")?.trim() || "";
    const where = q
        ? {
              OR: [
                  { fileName: { contains: q } },
                  { altText: { contains: q } },
                  { url: { contains: q } },
              ],
          }
        : {};

    const [assets, posts, services, projects] = await Promise.all([
        prisma.mediaAsset.findMany({
            where,
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                url: true,
                publicId: true,
                provider: true,
                altText: true,
                fileName: true,
                mimeType: true,
                sizeBytes: true,
                width: true,
                height: true,
                createdAt: true,
                updatedAt: true,
            },
        }),
        prisma.post.findMany({ select: { id: true, title: true, featuredImage: true, ogImage: true } }),
        prisma.service.findMany({ select: { id: true, name: true, image: true, ogImage: true } }),
        prisma.portfolioProject.findMany({ select: { id: true, title: true, coverImage: true, gallery: true, ogImage: true } }),
    ]);

    const assetsWithUsage = assets.map((asset) => {
        const usedIn: string[] = [];
        for (const p of posts) {
            if (p.featuredImage === asset.url || p.ogImage === asset.url) {
                usedIn.push(`Post: ${p.title}`);
            }
        }
        for (const s of services) {
            if (s.image === asset.url || s.ogImage === asset.url) {
                usedIn.push(`Service: ${s.name}`);
            }
        }
        for (const pr of projects) {
            if (pr.coverImage === asset.url || pr.ogImage === asset.url || (pr.gallery && pr.gallery.includes(asset.url))) {
                usedIn.push(`Portfolio: ${pr.title}`);
            }
        }
        return { ...asset, usedIn };
    });

    return NextResponse.json({
        assets: assetsWithUsage,
        storage: getStorageConfigStatus(),
    });
}

export async function POST(req: NextRequest) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const contentType = req.headers.get("content-type") || "";

    // Option A: Register external image URL in Media Library
    if (contentType.includes("application/json")) {
        try {
            const body = await req.json();
            const url = String(body.url || "").trim();
            const altText = body.altText ? String(body.altText).trim() : null;
            const fileName = String(body.fileName || url.split("/").pop() || "external-image").slice(0, 400);

            if (!url || (!url.startsWith("https://") && !url.startsWith("http://") && !url.startsWith("/"))) {
                return NextResponse.json({ error: "Valid image URL is required" }, { status: 400 });
            }

            const asset = await prisma.mediaAsset.create({
                data: {
                    url,
                    provider: "external",
                    altText,
                    fileName,
                    mimeType: "image/external",
                    sizeBytes: 0,
                },
                select: {
                    id: true,
                    url: true,
                    provider: true,
                    altText: true,
                    fileName: true,
                    mimeType: true,
                    sizeBytes: true,
                    width: true,
                    height: true,
                    createdAt: true,
                },
            });
            return NextResponse.json({ asset }, { status: 201 });
        } catch (err) {
            console.error("Register external media error:", err);
            return NextResponse.json({ error: "Failed to save image URL" }, { status: 500 });
        }
    }

    // Option B: Multipart file upload -> Save directly in MySQL database
    try {
        const formData = await req.formData();
        const file = formData.get("file");
        const altText = String(formData.get("altText") || "").trim() || null;

        if (!(file instanceof File)) {
            return NextResponse.json({ error: "No image file provided" }, { status: 400 });
        }

        if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type)) {
            return NextResponse.json(
                { error: "Unsupported file type. Allowed: JPEG, PNG, WebP, AVIF, SVG, GIF." },
                { status: 400 }
            );
        }

        if (file.size > MAX_IMAGE_SIZE_BYTES) {
            return NextResponse.json(
                { error: "File too large. Maximum allowed size is 5MB." },
                { status: 400 }
            );
        }

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const created = await prisma.mediaAsset.create({
            data: {
                url: "/api/media/pending",
                provider: "database",
                altText,
                fileName: file.name.slice(0, 400),
                mimeType: file.type,
                sizeBytes: buffer.length,
                data: new Uint8Array(buffer),
            },
            select: { id: true },
        });

        const asset = await prisma.mediaAsset.update({
            where: { id: created.id },
            data: { url: `/api/media/${created.id}` },
            select: {
                id: true,
                url: true,
                provider: true,
                altText: true,
                fileName: true,
                mimeType: true,
                sizeBytes: true,
                width: true,
                height: true,
                createdAt: true,
            },
        });

        return NextResponse.json({ asset }, { status: 201 });
    } catch (err) {
        console.error("Media upload error:", err);
        const message = err instanceof Error ? err.message : "Upload failed";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
