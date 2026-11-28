import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";

const ALLOWED_STATUSES = ["new", "contacted", "qualified", "closed"];

export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const id = Number(params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return NextResponse.json({ error: "Invalid lead ID." }, { status: 400 });
    }

    try {
        const body = await request.json();
        const status = typeof body.status === "string" ? body.status.trim() : "";

        if (!ALLOWED_STATUSES.includes(status)) {
            return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
        }

        const lead = await prisma.lead.update({
            where: { id },
            data: { status },
        });

        return NextResponse.json({ ok: true, lead });
    } catch {
        return NextResponse.json({ error: "Lead not found." }, { status: 404 });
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
        return NextResponse.json({ error: "Invalid lead ID." }, { status: 400 });
    }

    try {
        await prisma.lead.delete({ where: { id } });
        return NextResponse.json({ ok: true });
    } catch {
        return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }
}
