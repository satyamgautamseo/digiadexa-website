import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
    _req: NextRequest,
    { params }: { params: { id: string } }
) {
    const id = Number(params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return new NextResponse("Not Found", { status: 404 });
    }

    try {
        const asset = await prisma.mediaAsset.findUnique({
            where: { id },
            select: {
                data: true,
                mimeType: true,
                fileName: true,
            },
        });

        if (!asset || !asset.data) {
            return new NextResponse("Not Found", { status: 404 });
        }

        const body = new Uint8Array(asset.data);
        return new NextResponse(body, {
            status: 200,
            headers: {
                "Content-Type": asset.mimeType || "application/octet-stream",
                "Content-Disposition": `inline; filename="${asset.fileName.replace(/"/g, "")}"`,
                "Cache-Control": "public, max-age=31536000, immutable",
            },
        });
    } catch {
        return new NextResponse("Server Error", { status: 500 });
    }
}
