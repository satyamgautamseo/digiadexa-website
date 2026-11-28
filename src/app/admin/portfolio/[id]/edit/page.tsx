import { notFound, redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import PortfolioEditorForm, { type GalleryItem, type ResultMetric } from "@/components/admin/PortfolioEditorForm";

export const dynamic = "force-dynamic";

export default async function EditPortfolioPage({ params }: { params: { id: string } }) {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    const id = Number(params.id);
    if (!Number.isFinite(id)) notFound();

    const proj = await prisma.portfolioProject.findUnique({ where: { id } });
    if (!proj) notFound();

    let gallery: GalleryItem[] = [];
    let results: ResultMetric[] = [];
    try {
        const g = proj.gallery ? JSON.parse(proj.gallery) : [];
        if (Array.isArray(g)) gallery = g;
    } catch {
        gallery = [];
    }
    try {
        const r = proj.results ? JSON.parse(proj.results) : [];
        if (Array.isArray(r)) results = r;
    } catch {
        results = [];
    }

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle={`Edit: ${proj.title}`}
            breadcrumbs={[
                { label: "Admin", href: "/admin" },
                { label: "Portfolio", href: "/admin/portfolio" },
                { label: proj.title },
            ]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Edit Portfolio Project</h1>
            </div>
            <PortfolioEditorForm
                initial={{
                    id: proj.id,
                    title: proj.title,
                    slug: proj.slug,
                    clientName: proj.clientName || "",
                    shortDescription: proj.shortDescription || "",
                    industry: proj.industry || "",
                    serviceType: proj.serviceType || "",
                    coverImage: proj.coverImage || "",
                    coverImageAlt: proj.coverImageAlt || "",
                    gallery,
                    overview: proj.overview || "",
                    challenge: proj.challenge || "",
                    strategy: proj.strategy || "",
                    workDelivered: proj.workDelivered || "",
                    outcome: proj.outcome || "",
                    results,
                    resultsConfirmed: proj.resultsConfirmed,
                    projectUrl: proj.projectUrl || "",
                    completionDate: proj.completionDate || "",
                    category: proj.category,
                    tags: proj.tags || "",
                    featured: proj.featured,
                    displayOrder: proj.displayOrder,
                    status: proj.status,
                    publishedAt: proj.publishedAt ? proj.publishedAt.toISOString().slice(0, 10) : "",
                    seo: {
                        seoTitle: proj.seoTitle || "",
                        metaDescription: proj.metaDescription || "",
                        canonicalUrl: proj.canonicalUrl || "",
                        ogTitle: proj.ogTitle || "",
                        ogDescription: proj.ogDescription || "",
                        ogImage: proj.ogImage || "",
                        ogImageAlt: proj.ogImageAlt || "",
                        noIndex: proj.noIndex,
                        noFollow: proj.noFollow,
                    },
                }}
            />
        </AdminShell>
    );
}
