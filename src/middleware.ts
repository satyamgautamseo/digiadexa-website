import { NextRequest, NextResponse } from "next/server";
import { verifySessionFromRequest } from "@/lib/auth";

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // Protect /admin routes except /admin/login
    if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
        const isValid = await verifySessionFromRequest(req);
        if (!isValid) {
            const loginUrl = new URL("/admin/login", req.url);
            loginUrl.searchParams.set("redirect", pathname);
            return NextResponse.redirect(loginUrl);
        }
    }

    // Protect /api/admin routes
    if (pathname.startsWith("/api/admin") && !pathname.startsWith("/api/admin/auth")) {
        const isValid = await verifySessionFromRequest(req);
        if (!isValid) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*", "/api/admin/:path*"],
};
