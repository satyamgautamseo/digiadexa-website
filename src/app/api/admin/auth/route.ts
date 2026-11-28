import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { createSession, destroySession, verifySession } from "@/lib/auth";

export async function GET() {
    const session = await verifySession();
    if (!session) {
        return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    return NextResponse.json({ authenticated: true, admin: session });
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        const password = typeof body.password === "string" ? body.password : "";

        if (!email || !password) {
            return NextResponse.json(
                { ok: false, error: "Email and password are required." },
                { status: 400 }
            );
        }

        const admin = await prisma.admin.findUnique({ where: { email } });
        if (!admin) {
            return NextResponse.json(
                { ok: false, error: "Invalid email or password." },
                { status: 401 }
            );
        }

        const valid = await bcrypt.compare(password, admin.password);
        if (!valid) {
            return NextResponse.json(
                { ok: false, error: "Invalid email or password." },
                { status: 401 }
            );
        }

        await createSession(admin.id, admin.email);

        return NextResponse.json({
            ok: true,
            admin: { id: admin.id, email: admin.email, name: admin.name },
        });
    } catch (err) {
        console.error("Admin login error:", err);
        return NextResponse.json(
            { ok: false, error: "Unable to sign in right now. Check server configuration." },
            { status: 500 }
        );
    }
}

export async function DELETE() {
    await destroySession();
    return NextResponse.json({ ok: true });
}
