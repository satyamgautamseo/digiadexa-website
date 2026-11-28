import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    const body = await req.json();
    const asset = await prisma.mediaAsset.update({
        where: { id },
        data: { altText: body.altText ? String(body.altText).trim() : null },
        select: {
            id: true,
            url: true,
            provider: true,
            altText: true,
            fileName: true,
            mimeType: true,
            sizeBytes: true,
            createdAt: true,
        },
    });

    return NextResponse.json({ asset });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    const asset = await prisma.mediaAsset.findUnique({
        where: { id },
        select: { id: true },
    });
    if (!asset) return NextResponse.json({ error: "Asset not found" }, { status: 404 });

    await prisma.mediaAsset.delete({ where: { id } });
    return NextResponse.json({ ok: true });
}
