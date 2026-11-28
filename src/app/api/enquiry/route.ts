import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const name = typeof body.name === "string" ? body.name.trim() : "";
        const email = typeof body.email === "string" ? body.email.trim() : "";
        const company = typeof body.company === "string" ? body.company.trim() : "";
        const website = typeof body.website === "string" ? body.website.trim() : "";
        const service = typeof body.service === "string" ? body.service.trim() : "";
        const message = typeof body.message === "string" ? body.message.trim() : "";

        if (!name || !email || !service || !message) {
            return NextResponse.json(
                { ok: false, error: "Please complete all required fields." },
                { status: 400 }
            );
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            return NextResponse.json(
                { ok: false, error: "Please enter a valid email address." },
                { status: 400 }
            );
        }

        // Validated enquiry payload (ready for CRM/email provider integration)
        return NextResponse.json(
            {
                ok: true,
                received: {
                    name,
                    email,
                    company: company || null,
                    website: website || null,
                    service,
                    submittedAt: new Date().toISOString(),
                },
            },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            { ok: false, error: "Invalid request payload." },
            { status: 400 }
        );
    }
}
