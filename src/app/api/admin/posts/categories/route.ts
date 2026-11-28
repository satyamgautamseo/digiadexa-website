import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";

export async function GET() {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const posts = await prisma.post.findMany({
        select: { category: true, status: true },
    });

    const map = new Map<string, { name: string; total: number; published: number; draft: number }>();
    for (const p of posts) {
        const name = (p.category || "Uncategorized").trim() || "Uncategorized";
        const cur = map.get(name) || { name, total: 0, published: 0, draft: 0 };
        cur.total += 1;
        if (p.status === "published") cur.published += 1;
        else cur.draft += 1;
        map.set(name, cur);
    }

    return NextResponse.json({
        categories: Array.from(map.values()).sort((a, b) => b.total - a.total),
    });
}

export async function PATCH(req: NextRequest) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const oldName = String(body.oldName || "").trim();
        const newName = String(body.newName || "").trim();

        if (!oldName || !newName) {
            return NextResponse.json({ error: "Both oldName and newName are required" }, { status: 400 });
        }

        const result = await prisma.post.updateMany({
            where: oldName === "Uncategorized" ? { OR: [{ category: null }, { category: "" }] } : { category: oldName },
            data: { category: newName },
        });

        return NextResponse.json({ updatedCount: result.count });
    } catch (err) {
        console.error("Rename category error:", err);
        return NextResponse.json({ error: "Failed to rename category" }, { status: 500 });
    }
}
