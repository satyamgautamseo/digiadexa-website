'use client'
import { useState } from "react";
import MediaPickerModal from "./MediaPickerModal";
import type { SiteSettingsData } from "@/lib/seo";
import styles from "./admin.module.css";

export default function AdminSettingsClient({
    initialSettings,
    initialLocalBusiness,
}: {
    initialSettings: SiteSettingsData;
    initialLocalBusiness: { ready: boolean; missingFields: string[] };
}) {
    const [form, setForm] = useState<SiteSettingsData>(initialSettings);
    const [localBusiness, setLocalBusiness] = useState(initialLocalBusiness);
    const [mediaTarget, setMediaTarget] = useState<"header" | "footer" | "og" | null>(null);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const setField = <K extends keyof SiteSettingsData>(key: K, val: SiteSettingsData[K]) => {
        setForm((prev) => ({ ...prev, [key]: val }));
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMessage("");
        setError("");
        try {
            const res = await fetch("/api/admin/settings", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error || "Failed to save settings.");
            } else {
                setForm(data.settings);
                setLocalBusiness(data.localBusiness);
                setMessage("Settings saved successfully.");
            }
        } catch {
            setError("Network error while saving settings.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {message && (
                <div style={{ background: "#e6f7ee", color: "#16794c", padding: "12px 16px", borderRadius: 12 }}>
                    {message}
                </div>
            )}
            {error && (
                <div style={{ background: "#fff1f0", color: "#c0392b", padding: "12px 16px", borderRadius: 12 }}>
                    {error}
                </div>
            )}

            <div className={styles.card}>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 14 }}>Business &amp; Contact Details</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Business Name</label>
                        <input type="text" className={styles.fieldInput} value={form.businessName || ""} onChange={(e) => setField("businessName", e.target.value)} />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Contact Email</label>
                        <input type="email" className={styles.fieldInput} value={form.email || ""} onChange={(e) => setField("email", e.target.value)} placeholder="hello@digiadexa.com" />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Verified Phone Number (optional)</label>
                        <input type="text" className={styles.fieldInput} value={form.phone || ""} onChange={(e) => setField("phone", e.target.value)} placeholder="Leave empty if not public" />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>WhatsApp Number (digits only, with country code)</label>
                        <input type="text" className={styles.fieldInput} value={form.whatsappNumber || ""} onChange={(e) => setField("whatsappNumber", e.target.value)} placeholder="e.g. 919876543210" />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Service Area</label>
                        <input type="text" className={styles.fieldInput} value={form.serviceArea || ""} onChange={(e) => setField("serviceArea", e.target.value)} placeholder="e.g. India & Global" />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Opening Hours (optional)</label>
                        <input type="text" className={styles.fieldInput} value={form.openingHours || ""} onChange={(e) => setField("openingHours", e.target.value)} placeholder="e.g. Mo-Fr 10:00-19:00" />
                    </div>
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Public Office Address (optional — leave empty if remote/online-first)</label>
                    <textarea className={styles.fieldTextarea} value={form.businessAddress || ""} onChange={(e) => setField("businessAddress", e.target.value)} placeholder="Only enter a real public-facing street address" />
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Google Maps Embed URL (optional)</label>
                    <input type="text" className={styles.fieldInput} value={form.mapEmbedUrl || ""} onChange={(e) => setField("mapEmbedUrl", e.target.value)} placeholder="https://www.google.com/maps/embed?pb=..." />
                </div>
            </div>

            <div className={styles.card}>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>LocalBusiness Schema Readiness</h2>
                {!localBusiness.ready ? (
                    <div className={styles.noticeWarn}>
                        <strong>LocalBusiness JSON-LD is currently OFF (using accurate Organization schema instead).</strong>
                        <br />
                        To prevent publishing incomplete or unverified details, the following verified fields are still needed before enabling <code>LocalBusiness</code> schema:{" "}
                        <strong>{localBusiness.missingFields.join(", ")}</strong>.
                    </div>
                ) : (
                    <div style={{ background: "#e6f7ee", color: "#16794c", padding: "12px 16px", borderRadius: 12, marginBottom: 12 }}>
                        All required fields are present and verified. <code>LocalBusiness</code> JSON-LD is active on the homepage.
                    </div>
                )}
                <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600 }}>
                    <input
                        type="checkbox"
                        checked={form.localBusinessVerified}
                        onChange={(e) => setField("localBusinessVerified", e.target.checked)}
                    />
                    I confirm the business address, phone, email, and opening hours above are real, verified, and publicly shown on the website.
                </label>
            </div>

            <div className={styles.card}>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 14 }}>Social Profiles</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Facebook URL</label>
                        <input type="url" className={styles.fieldInput} value={form.facebookUrl || ""} onChange={(e) => setField("facebookUrl", e.target.value)} placeholder="https://facebook.com/..." />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Instagram URL</label>
                        <input type="url" className={styles.fieldInput} value={form.instagramUrl || ""} onChange={(e) => setField("instagramUrl", e.target.value)} placeholder="https://instagram.com/..." />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>LinkedIn URL</label>
                        <input type="url" className={styles.fieldInput} value={form.linkedinUrl || ""} onChange={(e) => setField("linkedinUrl", e.target.value)} placeholder="https://linkedin.com/company/..." />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>X / Twitter URL</label>
                        <input type="url" className={styles.fieldInput} value={form.twitterUrl || ""} onChange={(e) => setField("twitterUrl", e.target.value)} placeholder="https://x.com/..." />
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>YouTube URL</label>
                        <input type="url" className={styles.fieldInput} value={form.youtubeUrl || ""} onChange={(e) => setField("youtubeUrl", e.target.value)} placeholder="https://youtube.com/..." />
                    </div>
                </div>
            </div>

            <div className={styles.card}>
                <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 14 }}>Logos &amp; Global SEO Defaults</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Header Logo URL</label>
                        <div style={{ display: "flex", gap: 8 }}>
                            <input type="text" className={styles.fieldInput} value={form.logoHeaderUrl || ""} onChange={(e) => setField("logoHeaderUrl", e.target.value)} />
                            <button type="button" onClick={() => setMediaTarget("header")} className={styles.btnSecondary}>Pick</button>
                        </div>
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Footer Logo URL</label>
                        <div style={{ display: "flex", gap: 8 }}>
                            <input type="text" className={styles.fieldInput} value={form.logoFooterUrl || ""} onChange={(e) => setField("logoFooterUrl", e.target.value)} />
                            <button type="button" onClick={() => setMediaTarget("footer")} className={styles.btnSecondary}>Pick</button>
                        </div>
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Default Open Graph Image URL</label>
                        <div style={{ display: "flex", gap: 8 }}>
                            <input type="text" className={styles.fieldInput} value={form.defaultOgImage || ""} onChange={(e) => setField("defaultOgImage", e.target.value)} />
                            <button type="button" onClick={() => setMediaTarget("og")} className={styles.btnSecondary}>Pick</button>
                        </div>
                    </div>
                    <div className={styles.fieldGroup}>
                        <label className={styles.fieldLabel}>Default OG Image Alt Text</label>
                        <input type="text" className={styles.fieldInput} value={form.defaultOgImageAlt || ""} onChange={(e) => setField("defaultOgImageAlt", e.target.value)} />
                    </div>
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Default Meta Description Fallback</label>
                    <textarea className={styles.fieldTextarea} value={form.defaultMetaDesc || ""} onChange={(e) => setField("defaultMetaDesc", e.target.value)} />
                </div>
            </div>

            <div>
                <button type="submit" disabled={saving} className={styles.btnPrimary}>
                    {saving ? "Saving Settings..." : "Save All Settings"}
                </button>
            </div>

            <MediaPickerModal
                open={mediaTarget !== null}
                onClose={() => setMediaTarget(null)}
                onSelect={(asset) => {
                    if (mediaTarget === "header") setField("logoHeaderUrl", asset.url);
                    if (mediaTarget === "footer") setField("logoFooterUrl", asset.url);
                    if (mediaTarget === "og") {
                        setField("defaultOgImage", asset.url);
                        if (asset.altText) setField("defaultOgImageAlt", asset.altText);
                    }
                }}
            />
        </form>
    );
}
