import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE = "dga_admin_session";
const SESSION_DURATION = 60 * 60 * 8; // 8 hours

function getSecret() {
    const secret = process.env.ADMIN_JWT_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error("ADMIN_JWT_SECRET is not set or too short");
    }
    return new TextEncoder().encode(secret);
}

export async function createSession(adminId: number, email: string) {
    const token = await new SignJWT({ adminId, email })
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime(`${SESSION_DURATION}s`)
        .setIssuedAt()
        .sign(getSecret());

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: SESSION_DURATION,
        path: "/",
    });

    return token;
}

export async function verifySession(): Promise<{ adminId: number; email: string } | null> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(SESSION_COOKIE)?.value;
        if (!token) return null;

        const { payload } = await jwtVerify(token, getSecret());
        return {
            adminId: payload.adminId as number,
            email: payload.email as string,
        };
    } catch {
        return null;
    }
}

export async function destroySession() {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE);
}

/** Middleware helper: verify token from request cookies */
export async function verifySessionFromRequest(req: NextRequest): Promise<boolean> {
    try {
        const token = req.cookies.get(SESSION_COOKIE)?.value;
        if (!token) return false;
        await jwtVerify(token, getSecret());
        return true;
    } catch {
        return false;
    }
}
