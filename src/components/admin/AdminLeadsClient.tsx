'use client'
import { useState } from "react";
import styles from "./admin.module.css";

export interface AdminLeadRow {
    id: number;
    name: string;
    email: string;
    company: string | null;
    service: string;
    message: string;
    sourcePage: string | null;
    status: string;
    createdAt: string;
}

const LEAD_STATUSES = ["new", "contacted", "qualified", "closed"] as const;

export default function AdminLeadsClient({ initialLeads }: { initialLeads: AdminLeadRow[] }) {
    const [leads, setLeads] = useState(initialLeads);
    const [filter, setFilter] = useState<string>("all");
    const [search, setSearch] = useState("");
    const [busyId, setBusyId] = useState<number | null>(null);

    const visibleLeads = leads.filter((lead) => {
        if (filter !== "all" && lead.status !== filter) return false;
        if (search.trim()) {
            const q = search.toLowerCase();
            return (
                lead.name.toLowerCase().includes(q) ||
                lead.email.toLowerCase().includes(q) ||
                (lead.company || "").toLowerCase().includes(q) ||
                lead.service.toLowerCase().includes(q)
            );
        }
        return true;
    });

    const updateStatus = async (id: number, status: string) => {
        setBusyId(id);
        const res = await fetch(`/api/admin/leads/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status }),
        });
        if (res.ok) {
            setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
        }
        setBusyId(null);
    };

    return (
        <div className={styles.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {["all", ...LEAD_STATUSES].map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setFilter(tab)}
                            className={filter === tab ? styles.btnPrimary : styles.btnSecondary}
                            style={{ textTransform: "capitalize" }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                <input
                    type="search"
                    className={styles.fieldInput}
                    style={{ maxWidth: 280 }}
                    placeholder="Search name, email, service..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {visibleLeads.length === 0 ? (
                <p style={{ color: "#666", margin: 0 }}>No enquiry leads found.</p>
            ) : (
                <div className={styles.tableWrap}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Contact</th>
                                <th>Service &amp; Source</th>
                                <th>Message</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visibleLeads.map((lead) => (
                                <tr key={lead.id}>
                                    <td style={{ whiteSpace: "nowrap", fontSize: 12.5, color: "#666" }}>
                                        {new Date(lead.createdAt).toLocaleString()}
                                    </td>
                                    <td>
                                        <strong>{lead.name}</strong>
                                        <div style={{ fontSize: 12.5 }}>{lead.email}</div>
                                        {lead.company && <div style={{ fontSize: 12, color: "#666" }}>{lead.company}</div>}
                                    </td>
                                    <td>
                                        <div style={{ fontWeight: 600 }}>{lead.service}</div>
                                        {lead.sourcePage && <div style={{ fontSize: 12, color: "#777" }}>{lead.sourcePage}</div>}
                                    </td>
                                    <td style={{ maxWidth: 320, fontSize: 13 }}>{lead.message}</td>
                                    <td>
                                        <select
                                            className={styles.fieldSelect}
                                            style={{ minWidth: 130, padding: "6px 10px", fontSize: 13 }}
                                            value={lead.status}
                                            disabled={busyId === lead.id}
                                            onChange={(e) => updateStatus(lead.id, e.target.value)}
                                            aria-label={`Status for ${lead.name}`}
                                        >
                                            {LEAD_STATUSES.map((s) => (
                                                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                                            ))}
                                        </select>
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
