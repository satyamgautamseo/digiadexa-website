'use client'
import styles from "./admin.module.css";

export interface SeoFormState {
    seoTitle: string;
    metaDescription: string;
    canonicalUrl: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    ogImageAlt: string;
    noIndex: boolean;
    noFollow: boolean;
}

interface SeoFieldsSectionProps {
    value: SeoFormState;
    onChange: (next: SeoFormState) => void;
    fallbackTitle?: string;
    fallbackDescription?: string;
    fallbackPath?: string;
}

export default function SeoFieldsSection({
    value,
    onChange,
    fallbackTitle = "Page Title | Digiadexa",
    fallbackDescription = "Page description preview will appear here.",
    fallbackPath = "/",
}: SeoFieldsSectionProps) {
    const titleLen = value.seoTitle.trim().length;
    const descLen = value.metaDescription.trim().length;
    const previewTitle = value.seoTitle.trim() || fallbackTitle;
    const previewDesc = value.metaDescription.trim() || fallbackDescription;
    const previewUrl = value.canonicalUrl.trim() || fallbackPath;

    const update = <K extends keyof SeoFormState>(key: K, val: SeoFormState[K]) => {
        onChange({ ...value, [key]: val });
    };

    return (
        <div className={styles.card}>
            <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>
                SEO, Open Graph &amp; Indexing
            </h2>

            <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>
                    SEO Title{" "}
                    <span style={{ fontWeight: 500, color: titleLen > 60 ? "#c0392b" : "#777" }}>
                        ({titleLen}/60 recommended)
                    </span>
                </label>
                <input
                    type="text"
                    className={styles.fieldInput}
                    value={value.seoTitle}
                    onChange={(e) => update("seoTitle", e.target.value)}
                    placeholder={fallbackTitle}
                />
            </div>

            <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>
                    Meta Description{" "}
                    <span style={{ fontWeight: 500, color: descLen > 160 ? "#c0392b" : "#777" }}>
                        ({descLen}/160 recommended)
                    </span>
                </label>
                <textarea
                    className={styles.fieldTextarea}
                    value={value.metaDescription}
                    onChange={(e) => update("metaDescription", e.target.value)}
                    placeholder={fallbackDescription}
                />
            </div>

            <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Canonical URL (optional override)</label>
                <input
                    type="text"
                    className={styles.fieldInput}
                    value={value.canonicalUrl}
                    onChange={(e) => update("canonicalUrl", e.target.value)}
                    placeholder={fallbackPath}
                />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Open Graph Title</label>
                    <input
                        type="text"
                        className={styles.fieldInput}
                        value={value.ogTitle}
                        onChange={(e) => update("ogTitle", e.target.value)}
                        placeholder="Defaults to SEO title"
                    />
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Open Graph Image URL</label>
                    <input
                        type="text"
                        className={styles.fieldInput}
                        value={value.ogImage}
                        onChange={(e) => update("ogImage", e.target.value)}
                        placeholder="https://... or /images/..."
                    />
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Open Graph Description</label>
                    <input
                        type="text"
                        className={styles.fieldInput}
                        value={value.ogDescription}
                        onChange={(e) => update("ogDescription", e.target.value)}
                        placeholder="Defaults to meta description"
                    />
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Social Image Alt Text</label>
                    <input
                        type="text"
                        className={styles.fieldInput}
                        value={value.ogImageAlt}
                        onChange={(e) => update("ogImageAlt", e.target.value)}
                        placeholder="Describe the social sharing image"
                    />
                </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 6, marginBottom: 14 }}>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
                    <input
                        type="checkbox"
                        checked={value.noIndex}
                        onChange={(e) => update("noIndex", e.target.checked)}
                    />
                    noindex (hide from search engines &amp; sitemap)
                </label>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
                    <input
                        type="checkbox"
                        checked={value.noFollow}
                        onChange={(e) => update("noFollow", e.target.checked)}
                    />
                    nofollow
                </label>
            </div>

            <div className={styles.seoPreviewBox}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.7, color: "#777", marginBottom: 6 }}>
                    Search &amp; Social Preview
                </div>
                <div style={{ fontSize: 12, color: "#16794c", marginBottom: 2 }}>{previewUrl}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#1a0dab", marginBottom: 4 }}>{previewTitle}</div>
                <div style={{ fontSize: 13, color: "#4d5156", lineHeight: 1.45 }}>{previewDesc}</div>
                {value.ogImage && (
                    <div style={{ marginTop: 10 }}>
                        <img
                            src={value.ogImage}
                            alt={value.ogImageAlt || "Social preview"}
                            style={{ maxHeight: 110, borderRadius: 8, border: "1px solid #e2ddd3" }}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
