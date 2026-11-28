'use client'
import { useState } from "react";
import Link from "next/link";
import styles from "./admin.module.css";

interface ServiceRow {
    id: number;
    name: string;
    slug: string;
    category: string;
    status: string;
    displayOrder: number;
    featured: boolean;
    updatedAt: string;
}

export default function AdminServicesClient({ initialServices }: { initialServices: ServiceRow[] }) {
    const [services, setServices] = useState<ServiceRow[]>(initialServices);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const filtered = services.filter((s) => {
        if (statusFilter !== "all" && s.status !== statusFilter) return false;
        if (search.trim()) {
            const q = search.toLowerCase();
            return s.name.toLowerCase().includes(q) || s.slug.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
        }
        return true;
    });

    const togglePublish = async (svc: ServiceRow) => {
        const nextStatus = svc.status === "published" ? "draft" : "published";
        const res = await fetch(`/api/admin/services/${svc.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: nextStatus }),
        });
        if (res.ok) {
            setServices((prev) => prev.map((item) => (item.id === svc.id ? { ...item, status: nextStatus } : item)));
        }
    };

    const handleDelete = async (svc: ServiceRow) => {
        if (!confirm(`Delete service "${svc.name}"? This cannot be undone.`)) return;
        const res = await fetch(`/api/admin/services/${svc.id}`, { method: "DELETE" });
        if (res.ok) {
            setServices((prev) => prev.filter((item) => item.id !== svc.id));
        }
    };

    return (
        <div className={styles.card}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    <input
                        type="text"
                        className={styles.fieldInput}
                        style={{ width: 240 }}
                        placeholder="Search services..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select className={styles.fieldSelect} style={{ width: 150 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="all">All Statuses</option>
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                    </select>
                </div>
                <Link href="/admin/services/new" className={styles.btnPrimary}>+ Add Service</Link>
            </div>

            {filtered.length === 0 ? (
                <p style={{ color: "#666", margin: 0 }}>
                    No dynamic CMS services created yet. Existing built-in service pages (/services/seo, /services/ai-seo, etc.) remain active and untouched.
                </p>
            ) : (
                <div className={styles.tableWrap}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Service</th>
                                <th>Category</th>
                                <th>Slug</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((svc) => (
                                <tr key={svc.id}>
                                    <td><strong>{svc.name}</strong></td>
                                    <td>{svc.category}</td>
                                    <td><code>/services/{svc.slug}</code></td>
                                    <td>
                                        <span className={`${styles.statusPill} ${svc.status === "published" ? styles.statusPublished : styles.statusDraft}`}>
                                            {svc.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                            <Link href={`/admin/services/${svc.id}/edit`} className={styles.btnSecondary}>Edit</Link>
                                            <button type="button" onClick={() => togglePublish(svc)} className={styles.btnSecondary}>
                                                {svc.status === "published" ? "Unpublish" : "Publish"}
                                            </button>
                                            {svc.status === "published" && (
                                                <Link href={`/services/${svc.slug}`} target="_blank" className={styles.btnSecondary}>View ↗</Link>
                                            )}
                                            <button type="button" onClick={() => handleDelete(svc)} className={styles.btnDanger}>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
