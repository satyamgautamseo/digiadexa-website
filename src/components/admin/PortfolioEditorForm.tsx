'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import RichTextEditor from "./RichTextEditor";
import SeoFieldsSection, { SeoFormState } from "./SeoFieldsSection";
import MediaPickerModal from "./MediaPickerModal";
import { slugify } from "@/lib/sanitize";
import styles from "./admin.module.css";

export interface GalleryItem {
    url: string;
    alt: string;
    caption: string;
}

export interface ResultMetric {
    label: string;
    value: string;
}

export interface PortfolioFormData {
    id?: number;
    title: string;
    slug: string;
    clientName: string;
    shortDescription: string;
    industry: string;
    serviceType: string;
    coverImage: string;
    coverImageAlt: string;
    gallery: GalleryItem[];
    overview: string;
    challenge: string;
    strategy: string;
    workDelivered: string;
    outcome: string;
    results: ResultMetric[];
    resultsConfirmed: boolean;
    projectUrl: string;
    completionDate: string;
    category: string;
    tags: string;
    featured: boolean;
    displayOrder: number;
    status: string;
    publishedAt: string;
    seo: SeoFormState;
}

export default function PortfolioEditorForm({ initial }: { initial?: Partial<PortfolioFormData> }) {
    const router = useRouter();
    const isEdit = Boolean(initial?.id);

    const [title, setTitle] = useState(initial?.title || "");
    const [slug, setSlug] = useState(initial?.slug || "");
    const [slugTouched, setSlugTouched] = useState(isEdit);
    const [clientName, setClientName] = useState(initial?.clientName || "");
    const [shortDescription, setShortDescription] = useState(initial?.shortDescription || "");
    const [industry, setIndustry] = useState(initial?.industry || "");
    const [serviceType, setServiceType] = useState(initial?.serviceType || "");
    const [coverImage, setCoverImage] = useState(initial?.coverImage || "");
    const [coverImageAlt, setCoverImageAlt] = useState(initial?.coverImageAlt || "");
    const [gallery, setGallery] = useState<GalleryItem[]>(initial?.gallery || []);
    const [overview, setOverview] = useState(initial?.overview || "");
    const [challenge, setChallenge] = useState(initial?.challenge || "");
    const [strategy, setStrategy] = useState(initial?.strategy || "");
    const [workDelivered, setWorkDelivered] = useState(initial?.workDelivered || "");
    const [outcome, setOutcome] = useState(initial?.outcome || "");
    const [results, setResults] = useState<ResultMetric[]>(initial?.results || []);
    const [resultsConfirmed, setResultsConfirmed] = useState<boolean>(initial?.resultsConfirmed ?? false);
    const [projectUrl, setProjectUrl] = useState(initial?.projectUrl || "");
    const [completionDate, setCompletionDate] = useState(initial?.completionDate || "");
    const [category, setCategory] = useState(initial?.category || "Web & Software");
    const [tags, setTags] = useState(initial?.tags || "");
    const [featured, setFeatured] = useState<boolean>(initial?.featured ?? false);
    const [displayOrder, setDisplayOrder] = useState<number>(initial?.displayOrder ?? 0);
    const [status, setStatus] = useState(initial?.status || "draft");
    const [publishedAt, setPublishedAt] = useState(initial?.publishedAt || "");
    const [seo, setSeo] = useState<SeoFormState>(
        initial?.seo || {
            seoTitle: "",
            metaDescription: "",
            canonicalUrl: "",
            ogTitle: "",
            ogDescription: "",
            ogImage: "",
            ogImageAlt: "",
            noIndex: false,
            noFollow: false,
        }
    );

    const [mediaTarget, setMediaTarget] = useState<"cover" | "gallery" | null>(null);
    const [previewOpen, setPreviewOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleTitleChange = (val: string) => {
        setTitle(val);
        if (!slugTouched) setSlug(slugify(val));
    };

    const addGalleryItem = (url = "", alt = "") => {
        setGallery((prev) => [...prev, { url, alt, caption: "" }]);
    };
    const updateGalleryItem = (idx: number, key: keyof GalleryItem, val: string) => {
        setGallery((prev) => prev.map((g, i) => (i === idx ? { ...g, [key]: val } : g)));
    };
    const moveGalleryItem = (idx: number, dir: -1 | 1) => {
        const nextIdx = idx + dir;
        if (nextIdx < 0 || nextIdx >= gallery.length) return;
        const copy = [...gallery];
        [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
        setGallery(copy);
    };
    const removeGalleryItem = (idx: number) => setGallery((prev) => prev.filter((_, i) => i !== idx));

    const addResult = () => setResults((prev) => [...prev, { label: "", value: "" }]);
    const updateResult = (idx: number, key: keyof ResultMetric, val: string) => {
        setResults((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: val } : r)));
    };
    const removeResult = (idx: number) => setResults((prev) => prev.filter((_, i) => i !== idx));

    const handleSave = async (targetStatus?: "draft" | "published") => {
        setError("");
        setSuccess("");
        if (!title.trim()) {
            setError("Project title is required.");
            return;
        }
        const finalSlug = slugify(slug || title);
        if (!finalSlug) {
            setError("A valid URL slug is required.");
            return;
        }
        if (coverImage.trim() && !coverImageAlt.trim()) {
            setError("Cover image alt text is required when a cover image is set.");
            return;
        }

        const finalStatus = targetStatus || status;
        setSaving(true);
        try {
            const payload = {
                title: title.trim(),
                slug: finalSlug,
                clientName: clientName.trim() || null,
                shortDescription,
                industry,
                serviceType,
                coverImage,
                coverImageAlt,
                gallery: gallery.filter((g) => g.url.trim()),
                overview,
                challenge,
                strategy,
                workDelivered,
                outcome,
                results: results.filter((r) => r.label.trim() && r.value.trim()),
                resultsConfirmed,
                projectUrl,
                completionDate,
                category,
                tags,
                featured,
                displayOrder,
                status: finalStatus,
                publishedAt: publishedAt || null,
                ...seo,
            };

            const url = isEdit ? `/api/admin/portfolio/${initial?.id}` : "/api/admin/portfolio";
            const method = isEdit ? "PATCH" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Failed to save project.");
                return;
            }

            setStatus(data.project.status);
            setSuccess(finalStatus === "published" ? "Project published!" : "Draft saved!");
            if (!isEdit && data.project?.id) {
                router.push(`/admin/portfolio/${data.project.id}/edit`);
                router.refresh();
            } else {
                router.refresh();
            }
        } catch {
            setError("Network error while saving project.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div>
            {error && (
                <div style={{ background: "#fff1f0", color: "#c0392b", padding: "12px 16px", borderRadius: 12, marginBottom: 16 }}>
                    {error}
                </div>
            )}
            {success && (
                <div style={{ background: "#e6f7ee", color: "#16794c", padding: "12px 16px", borderRadius: 12, marginBottom: 16 }}>
                    {success}
                </div>
            )}

            <div className={styles.formGrid}>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div className={styles.card}>
                        <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Project Overview</h2>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Project Title *</label>
                            <input type="text" className={styles.fieldInput} value={title} onChange={(e) => handleTitleChange(e.target.value)} placeholder="e.g. Custom B2B SaaS Marketing Website" />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>URL Slug * (/portfolio/{slug || "slug"})</label>
                            <input
                                type="text"
                                className={styles.fieldInput}
                                value={slug}
                                onChange={(e) => {
                                    setSlugTouched(true);
                                    setSlug(slugify(e.target.value));
                                }}
                            />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel}>Client Name (optional — only if approved)</label>
                                <input type="text" className={styles.fieldInput} value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Leave blank if confidential" />
                            </div>
                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel}>Industry</label>
                                <input type="text" className={styles.fieldInput} value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="e.g. Healthcare, SaaS, Retail" />
                            </div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel}>Service Type</label>
                                <input type="text" className={styles.fieldInput} value={serviceType} onChange={(e) => setServiceType(e.target.value)} placeholder="e.g. Website Development & SEO" />
                            </div>
                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel}>Completion Date</label>
                                <input type="text" className={styles.fieldInput} value={completionDate} onChange={(e) => setCompletionDate(e.target.value)} placeholder="e.g. October 2026" />
                            </div>
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Live Project URL (optional)</label>
                            <input type="url" className={styles.fieldInput} value={projectUrl} onChange={(e) => setProjectUrl(e.target.value)} placeholder="https://..." />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Short Card Description</label>
                            <textarea className={styles.fieldTextarea} value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} placeholder="Concise summary for the /portfolio card" />
                        </div>
                    </div>

                    <div className={styles.card}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                            <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>Project Screenshots &amp; Gallery</h2>
                            <div style={{ display: "flex", gap: 8 }}>
                                <button type="button" onClick={() => setMediaTarget("gallery")} className={styles.btnPrimary}>+ Pick / Upload Screenshot</button>
                                <button type="button" onClick={() => addGalleryItem()} className={styles.btnSecondary}>+ Empty URL Row</button>
                            </div>
                        </div>
                        {gallery.length === 0 ? (
                            <p style={{ color: "#666", fontSize: 13.5, margin: 0 }}>No gallery screenshots added yet.</p>
                        ) : (
                            gallery.map((item, idx) => (
                                <div key={idx} className={styles.faqCard}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                                        <strong>Screenshot {idx + 1}</strong>
                                        <div style={{ display: "flex", gap: 6 }}>
                                            <button type="button" onClick={() => moveGalleryItem(idx, -1)} className={styles.toolbarBtn}>↑</button>
                                            <button type="button" onClick={() => moveGalleryItem(idx, 1)} className={styles.toolbarBtn}>↓</button>
                                            <button type="button" onClick={() => removeGalleryItem(idx)} className={styles.btnDanger}>Remove</button>
                                        </div>
                                    </div>
                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                                        <input type="text" className={styles.fieldInput} value={item.url} onChange={(e) => updateGalleryItem(idx, "url", e.target.value)} placeholder="Image URL *" />
                                        <input type="text" className={styles.fieldInput} value={item.alt} onChange={(e) => updateGalleryItem(idx, "alt", e.target.value)} placeholder="Image Alt Text *" />
                                    </div>
                                    <input type="text" className={styles.fieldInput} style={{ marginTop: 8 }} value={item.caption} onChange={(e) => updateGalleryItem(idx, "caption", e.target.value)} placeholder="Optional caption" />
                                    {item.url && <img src={item.url} alt={item.alt || "Screenshot preview"} style={{ maxHeight: 120, borderRadius: 8, marginTop: 8 }} />}
                                </div>
                            ))
                        )}
                    </div>

                    <div className={styles.card}>
                        <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Case Study Narrative</h2>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Project Overview</label>
                            <RichTextEditor value={overview} onChange={setOverview} placeholder="Describe the project context..." />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Challenge</label>
                            <RichTextEditor value={challenge} onChange={setChallenge} placeholder="What problem needed solving?" />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Strategy &amp; Approach</label>
                            <RichTextEditor value={strategy} onChange={setStrategy} placeholder="How Digiadexa approached it..." />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Work Delivered</label>
                            <RichTextEditor value={workDelivered} onChange={setWorkDelivered} placeholder="Key deliverables shipped..." />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Outcome</label>
                            <RichTextEditor value={outcome} onChange={setOutcome} placeholder="Verified project outcome..." />
                        </div>
                    </div>

                    <div className={styles.card}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                            <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>Optional Results / Metrics</h2>
                            <button type="button" onClick={addResult} className={styles.btnSecondary}>+ Add Metric</button>
                        </div>
                        <p style={{ fontSize: 13, color: "#666", marginBottom: 12 }}>
                            Only add real, verified metrics. Metrics are hidden publicly unless you check the confirmation box below.
                        </p>
                        {results.map((r, idx) => (
                            <div key={idx} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                                <input type="text" className={styles.fieldInput} value={r.value} onChange={(e) => updateResult(idx, "value", e.target.value)} placeholder="Value (e.g. 1.2s LCP)" />
                                <input type="text" className={styles.fieldInput} value={r.label} onChange={(e) => updateResult(idx, "label", e.target.value)} placeholder="Label (e.g. Page Load Speed)" />
                                <button type="button" onClick={() => removeResult(idx)} className={styles.btnDanger}>Remove</button>
                            </div>
                        ))}
                        <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600, marginTop: 8 }}>
                            <input type="checkbox" checked={resultsConfirmed} onChange={(e) => setResultsConfirmed(e.target.checked)} />
                            I confirm these metrics are real and approved for public display
                        </label>
                    </div>

                    <SeoFieldsSection
                        value={seo}
                        onChange={setSeo}
                        fallbackTitle={`${title || "Project"} | Digiadexa Portfolio`}
                        fallbackDescription={shortDescription || "Project case study by Digiadexa."}
                        fallbackPath={`/portfolio/${slug || "project"}`}
                    />
                </div>

                {/* Right Sidebar */}
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div className={styles.card}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Publish</h3>
                        <p style={{ fontSize: 13, color: "#666", marginBottom: 12 }}>
                            Status:{" "}
                            <span className={`${styles.statusPill} ${status === "published" ? styles.statusPublished : styles.statusDraft}`}>
                                {status}
                            </span>
                        </p>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Publish Date (optional)</label>
                            <input type="date" className={styles.fieldInput} value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            <button type="button" onClick={() => handleSave("published")} disabled={saving} className={styles.btnPrimary} style={{ justifyContent: "center" }}>
                                {saving ? "Saving..." : "Publish Project"}
                            </button>
                            <button type="button" onClick={() => handleSave("draft")} disabled={saving} className={styles.btnSecondary} style={{ justifyContent: "center" }}>
                                Save as Draft
                            </button>
                            <button type="button" onClick={() => setPreviewOpen(true)} className={styles.btnSecondary} style={{ justifyContent: "center" }}>
                                Private Preview
                            </button>
                        </div>
                    </div>

                    <div className={styles.card}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Category &amp; Ordering</h3>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Category</label>
                            <select className={styles.fieldSelect} value={category} onChange={(e) => setCategory(e.target.value)}>
                                <option value="Search & SEO">Search &amp; SEO</option>
                                <option value="Paid & Social">Paid &amp; Social</option>
                                <option value="Web & Software">Web &amp; Software</option>
                                <option value="Mobile Apps">Mobile Apps</option>
                                <option value="Branding & Design">Branding &amp; Design</option>
                            </select>
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Tags (comma-separated)</label>
                            <input type="text" className={styles.fieldInput} value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Next.js, Technical SEO, UI" />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Display Order</label>
                            <input type="number" className={styles.fieldInput} value={displayOrder} onChange={(e) => setDisplayOrder(Number(e.target.value) || 0)} />
                        </div>
                        <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600 }}>
                            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                            Featured Project
                        </label>
                    </div>

                    <div className={styles.card}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Cover / Thumbnail Image</h3>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Cover Image URL</label>
                            <input type="text" className={styles.fieldInput} value={coverImage} onChange={(e) => setCoverImage(e.target.value)} placeholder="https://..." />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Cover Image Alt Text *</label>
                            <input type="text" className={styles.fieldInput} value={coverImageAlt} onChange={(e) => setCoverImageAlt(e.target.value)} placeholder="Required when cover image is set" />
                        </div>
                        <button type="button" onClick={() => setMediaTarget("cover")} className={styles.btnSecondary} style={{ width: "100%", justifyContent: "center" }}>
                            Choose from Media Library
                        </button>
                        {coverImage && (
                            <img src={coverImage} alt={coverImageAlt || title} style={{ marginTop: 12, width: "100%", borderRadius: 10 }} />
                        )}
                    </div>
                </div>
            </div>

            <MediaPickerModal
                open={mediaTarget !== null}
                onClose={() => setMediaTarget(null)}
                onSelect={(asset) => {
                    if (mediaTarget === "cover") {
                        setCoverImage(asset.url);
                        if (asset.altText && !coverImageAlt) setCoverImageAlt(asset.altText);
                    } else if (mediaTarget === "gallery") {
                        addGalleryItem(asset.url, asset.altText);
                    }
                }}
            />

            {previewOpen && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 2000, padding: 20, overflowY: "auto" }}>
                    <div style={{ maxWidth: 880, margin: "20px auto", background: "#faf7f2", borderRadius: 16, padding: 28 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                            <span className={styles.adminBadge}>Private Admin Preview</span>
                            <button type="button" onClick={() => setPreviewOpen(false)} className={styles.btnSecondary}>Close Preview</button>
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#e06a1b", marginBottom: 6 }}>{category}{clientName ? ` · ${clientName}` : ""}</div>
                        <h1 style={{ marginTop: 0 }}>{title || "Untitled Project"}</h1>
                        <p>{shortDescription}</p>
                        {coverImage && <img src={coverImage} alt={coverImageAlt || title} style={{ width: "100%", borderRadius: 12, margin: "14px 0" }} />}
                        {overview && <div style={{ background: "#fff", padding: 18, borderRadius: 12, marginTop: 14 }}><h3>Overview</h3><div dangerouslySetInnerHTML={{ __html: overview }} /></div>}
                        {challenge && <div style={{ background: "#fff", padding: 18, borderRadius: 12, marginTop: 14 }}><h3>Challenge</h3><div dangerouslySetInnerHTML={{ __html: challenge }} /></div>}
                        {strategy && <div style={{ background: "#fff", padding: 18, borderRadius: 12, marginTop: 14 }}><h3>Strategy</h3><div dangerouslySetInnerHTML={{ __html: strategy }} /></div>}
                        {workDelivered && <div style={{ background: "#fff", padding: 18, borderRadius: 12, marginTop: 14 }}><h3>Work Delivered</h3><div dangerouslySetInnerHTML={{ __html: workDelivered }} /></div>}
                        {outcome && <div style={{ background: "#fff", padding: 18, borderRadius: 12, marginTop: 14 }}><h3>Outcome</h3><div dangerouslySetInnerHTML={{ __html: outcome }} /></div>}
                    </div>
                </div>
            )}
        </div>
    );
}
