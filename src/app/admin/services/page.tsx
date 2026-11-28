import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifySession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";
import AdminServicesClient from "@/components/admin/AdminServicesClient";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
    const session = await verifySession();
    if (!session) redirect("/admin/login");

    const services = await prisma.service.findMany({
        orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
        select: {
            id: true,
            name: true,
            slug: true,
            category: true,
            status: true,
            displayOrder: true,
            featured: true,
            updatedAt: true,
        },
    });

    const serialized = services.map((s) => ({
        ...s,
        updatedAt: s.updatedAt.toISOString(),
    }));

    return (
        <AdminShell
            adminEmail={session.email}
            pageTitle="Services"
            breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Services" }]}
        >
            <div style={{ marginBottom: 20 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Services Manager</h1>
                <p style={{ color: "#666", margin: "4px 0 0", fontSize: 14 }}>
                    Create and publish new services. Published services automatically appear at /services/[slug], in the header mega menu, and in sitemap.xml.
                </p>
            </div>
            <AdminServicesClient initialServices={serialized} />
        </AdminShell>
    );
}
