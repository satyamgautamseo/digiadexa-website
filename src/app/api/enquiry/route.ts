import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function stripHtmlTags(value: string): string {
    return value.replace(/<[^>]*>/g, "").trim();
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const name = typeof body.name === "string" ? stripHtmlTags(body.name) : "";
        const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        const company = typeof body.company === "string" ? stripHtmlTags(body.company) : "";
        const website = typeof body.website === "string" ? body.website.trim() : "";
        const service = typeof body.service === "string" ? stripHtmlTags(body.service) : "";
        const message = typeof body.message === "string" ? stripHtmlTags(body.message) : "";

        let sourcePage = typeof body.sourcePage === "string" ? body.sourcePage.trim() : "";
        if (!sourcePage) {
            const referer = request.headers.get("referer");
            if (referer) {
                try {
                    sourcePage = new URL(referer).pathname;
                } catch {
                    sourcePage = "";
                }
            }
        }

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

        const lead = await prisma.lead.create({
            data: {
                name: name.slice(0, 300),
                email: email.slice(0, 300),
                company: company ? company.slice(0, 300) : null,
                website: website ? website.slice(0, 500) : null,
                service: service.slice(0, 300),
                message,
                sourcePage: sourcePage ? sourcePage.slice(0, 500) : null,
                status: "new",
            },
        });

        return NextResponse.json(
            {
                ok: true,
                received: {
                    id: lead.id,
                    name: lead.name,
                    email: lead.email,
                    company: lead.company,
                    website: lead.website,
                    service: lead.service,
                    sourcePage: lead.sourcePage,
                    submittedAt: lead.createdAt.toISOString(),
                },
            },
            { status: 200 }
        );
    } catch (err) {
        console.error("Enquiry submission error:", err);
        return NextResponse.json(
            { ok: false, error: "Could not save your enquiry right now. Please try again shortly." },
            { status: 500 }
        );
    }
}
