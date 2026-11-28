import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";

export async function GET(request: Request) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const q = searchParams.get("q")?.trim();

    const where: Record<string, unknown> = {};
    if (status && ["new", "contacted", "qualified", "closed"].includes(status)) {
        where.status = status;
    }
    if (q) {
        where.OR = [
            { name: { contains: q } },
            { email: { contains: q } },
            { company: { contains: q } },
            { service: { contains: q } },
        ];
    }

    const leads = await prisma.lead.findMany({
        where,
        orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ leads });
}
