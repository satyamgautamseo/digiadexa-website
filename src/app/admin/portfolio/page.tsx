import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import AdminPortfolioClient from "@/components/admin/AdminPortfolioClient";

export const dynamic = "force-dynamic";

export default async function AdminPortfolioPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    const projects = await prisma.portfolioProject.findMany({
        orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
        select: {
            id: true,
            title: true,
            slug: true,
            clientName: true,
            category: true,
            status: true,
            featured: true,
            updatedAt: true,
        },
    });

    const serialized = projects.map((p) => ({
        ...p,
        updatedAt: p.updatedAt.toISOString(),
    }));

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="Portfolio"
            breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Portfolio" }]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Portfolio Manager</h1>
                <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                    Publish real Digiadexa projects with screenshots, narrative, and optional confirmed metrics. Drafts remain private.
                </p>
            </div>
            <AdminPortfolioClient initialProjects={serialized} />
        </AdminShell>
    );
}
