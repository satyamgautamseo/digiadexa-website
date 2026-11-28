'use client'
import { useState } from "react";
import Link from "next/link";
import styles from "./admin.module.css";

interface PortfolioRow {
    id: number;
    title: string;
    slug: string;
    clientName: string | null;
    category: string;
    status: string;
    featured: boolean;
    updatedAt: string;
}

export default function AdminPortfolioClient({ initialProjects }: { initialProjects: PortfolioRow[] }) {
    const [projects, setProjects] = useState<PortfolioRow[]>(initialProjects);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const filtered = projects.filter((p) => {
        if (statusFilter !== "all" && p.status !== statusFilter) return false;
        if (search.trim()) {
            const q = search.toLowerCase();
            return p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q) || (p.clientName || "").toLowerCase().includes(q);
        }
        return true;
    });

    const togglePublish = async (proj: PortfolioRow) => {
        const nextStatus = proj.status === "published" ? "draft" : "published";
        const res = await fetch(`/api/admin/portfolio/${proj.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: nextStatus }),
        });
        if (res.ok) {
            setProjects((prev) => prev.map((item) => (item.id === proj.id ? { ...item, status: nextStatus } : item)));
        }
    };

    const handleDelete = async (proj: PortfolioRow) => {
        if (!confirm(`Delete portfolio project "${proj.title}"? This cannot be undone.`)) return;
        const res = await fetch(`/api/admin/portfolio/${proj.id}`, { method: "DELETE" });
        if (res.ok) {
            setProjects((prev) => prev.filter((item) => item.id !== proj.id));
        }
    };

    return (
        <div className={styles.card}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    <input type="text" className={styles.fieldInput} style={{ width: 240 }} placeholder="Search projects..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    <select className={styles.fieldSelect} style={{ width: 150 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="all">All Statuses</option>
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                    </select>
                </div>
                <Link href="/admin/portfolio/new" className={styles.btnPrimary}>+ Add Portfolio Project</Link>
            </div>

            {filtered.length === 0 ? (
                <p style={{ color: "#666", margin: 0 }}>No portfolio projects created yet. Click &ldquo;+ Add Portfolio Project&rdquo; to publish real work.</p>
            ) : (
                <div className={styles.tableWrap}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Project</th>
                                <th>Category</th>
                                <th>Client</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((proj) => (
                                <tr key={proj.id}>
                                    <td>
                                        <strong>{proj.title}</strong>
                                        <div style={{ fontSize: 12, color: "#777" }}>/portfolio/{proj.slug}</div>
                                    </td>
                                    <td>{proj.category}</td>
                                    <td>{proj.clientName || "—"}</td>
                                    <td>
                                        <span className={`${styles.statusPill} ${proj.status === "published" ? styles.statusPublished : styles.statusDraft}`}>
                                            {proj.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                            <Link href={`/admin/portfolio/${proj.id}/edit`} className={styles.btnSecondary}>Edit</Link>
                                            <button type="button" onClick={() => togglePublish(proj)} className={styles.btnSecondary}>
                                                {proj.status === "published" ? "Unpublish" : "Publish"}
                                            </button>
                                            {proj.status === "published" && (
                                                <Link href={`/portfolio/${proj.slug}`} target="_blank" className={styles.btnSecondary}>View ↗</Link>
                                            )}
                                            <button type="button" onClick={() => handleDelete(proj)} className={styles.btnDanger}>Delete</button>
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
