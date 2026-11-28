import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { getSiteSettings, getLocalBusinessReadiness } from "@/lib/seo";

export async function GET() {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const settings = await getSiteSettings();
    const localBusiness = getLocalBusinessReadiness(settings);
    return NextResponse.json({ settings, localBusiness });
}

export async function PUT(req: NextRequest) {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const data = {
            businessName: String(body.businessName || "Digiadexa").trim().slice(0, 300),
            email: body.email ? String(body.email).trim().slice(0, 300) : null,
            phone: body.phone ? String(body.phone).trim().slice(0, 100) : null,
            whatsappNumber: body.whatsappNumber ? String(body.whatsappNumber).replace(/[^0-9]/g, "").slice(0, 50) : null,
            businessAddress: body.businessAddress ? String(body.businessAddress).trim() : null,
            serviceArea: body.serviceArea ? String(body.serviceArea).trim().slice(0, 300) : null,
            openingHours: body.openingHours ? String(body.openingHours).trim().slice(0, 300) : null,
            mapEmbedUrl: body.mapEmbedUrl ? String(body.mapEmbedUrl).trim() : null,
            logoHeaderUrl: body.logoHeaderUrl ? String(body.logoHeaderUrl).trim().slice(0, 1000) : null,
            logoFooterUrl: body.logoFooterUrl ? String(body.logoFooterUrl).trim().slice(0, 1000) : null,
            facebookUrl: body.facebookUrl ? String(body.facebookUrl).trim().slice(0, 500) : null,
            instagramUrl: body.instagramUrl ? String(body.instagramUrl).trim().slice(0, 500) : null,
            linkedinUrl: body.linkedinUrl ? String(body.linkedinUrl).trim().slice(0, 500) : null,
            twitterUrl: body.twitterUrl ? String(body.twitterUrl).trim().slice(0, 500) : null,
            youtubeUrl: body.youtubeUrl ? String(body.youtubeUrl).trim().slice(0, 500) : null,
            defaultSeoTitleSuffix: body.defaultSeoTitleSuffix ? String(body.defaultSeoTitleSuffix).trim().slice(0, 200) : null,
            defaultMetaDesc: body.defaultMetaDesc ? String(body.defaultMetaDesc).trim() : null,
            defaultOgImage: body.defaultOgImage ? String(body.defaultOgImage).trim().slice(0, 1000) : null,
            defaultOgImageAlt: body.defaultOgImageAlt ? String(body.defaultOgImageAlt).trim().slice(0, 500) : null,
            localBusinessVerified: Boolean(body.localBusinessVerified),
        };

        const existing = await prisma.siteSetting.findFirst();
        const saved = existing
            ? await prisma.siteSetting.update({ where: { id: existing.id }, data })
            : await prisma.siteSetting.create({ data });

        const localBusiness = getLocalBusinessReadiness(saved);
        return NextResponse.json({ settings: saved, localBusiness });
    } catch (err) {
        console.error("Settings save error:", err);
        return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
    }
}
