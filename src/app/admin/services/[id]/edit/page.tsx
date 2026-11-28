import { notFound, redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import { parseFaqs } from "@/lib/sanitize";
import AdminShell from "@/components/admin/AdminShell";
import ServiceEditorForm from "@/components/admin/ServiceEditorForm";

export const dynamic = "force-dynamic";

export default async function EditServicePage({ params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    const id = Number(params.id);
    if (!Number.isFinite(id)) notFound();

    const svc = await prisma.service.findUnique({ where: { id } });
    if (!svc) notFound();

    let parsedSections: { heading: string; body: string }[] = [];
    try {
        const raw = svc.sections ? JSON.parse(svc.sections) : [];
        if (Array.isArray(raw)) parsedSections = raw;
    } catch {
        parsedSections = [];
    }

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle={`Edit: ${svc.name}`}
            breadcrumbs={[
                { label: "Admin", href: "/admin" },
                { label: "Services", href: "/admin/services" },
                { label: svc.name },
            ]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Edit Service</h1>
            </div>
            <ServiceEditorForm
                initial={{
                    id: svc.id,
                    name: svc.name,
                    slug: svc.slug,
                    shortDescription: svc.shortDescription || "",
                    eyebrow: svc.eyebrow || "",
                    eyebrowIcon: svc.eyebrowIcon || "ri-stack-line",
                    heroHeading: svc.heroHeading || "",
                    heroHighlight: svc.heroHighlight || "",
                    heroDescription: svc.heroDescription || "",
                    image: svc.image || "",
                    imageAlt: svc.imageAlt || "",
                    icon: svc.icon || "ri-stack-line",
                    ctaLabel: svc.ctaLabel || "Start Your Project",
                    ctaLink: svc.ctaLink || "/contact",
                    category: svc.category,
                    sections: parsedSections,
                    faqs: parseFaqs(svc.faqs),
                    displayOrder: svc.displayOrder,
                    featured: svc.featured,
                    status: svc.status,
                    seo: {
                        seoTitle: svc.seoTitle || "",
                        metaDescription: svc.metaDescription || "",
                        canonicalUrl: svc.canonicalUrl || "",
                        ogTitle: svc.ogTitle || "",
                        ogDescription: svc.ogDescription || "",
                        ogImage: svc.ogImage || "",
                        ogImageAlt: svc.ogImageAlt || "",
                        noIndex: svc.noIndex,
                        noFollow: svc.noFollow,
                    },
                }}
            />
        </AdminShell>
    );
}
