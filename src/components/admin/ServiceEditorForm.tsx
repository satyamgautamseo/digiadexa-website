'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import RichTextEditor from "./RichTextEditor";
import SeoFieldsSection, { SeoFormState } from "./SeoFieldsSection";
import MediaPickerModal from "./MediaPickerModal";
import { slugify, type FaqItem } from "@/lib/sanitize";
import styles from "./admin.module.css";

export interface ServiceSectionItem {
    heading: string;
    body: string;
}

export interface ServiceFormData {
    id?: number;
    name: string;
    slug: string;
    shortDescription: string;
    eyebrow: string;
    eyebrowIcon: string;
    heroHeading: string;
    heroHighlight: string;
    heroDescription: string;
    image: string;
    imageAlt: string;
    icon: string;
    ctaLabel: string;
    ctaLink: string;
    category: string;
    sections: ServiceSectionItem[];
    faqs: FaqItem[];
    displayOrder: number;
    featured: boolean;
    status: string;
    seo: SeoFormState;
}

export default function ServiceEditorForm({ initial }: { initial?: Partial<ServiceFormData> }) {
    const router = useRouter();
    const isEdit = Boolean(initial?.id);

    const [name, setName] = useState(initial?.name || "");
    const [slug, setSlug] = useState(initial?.slug || "");
    const [slugTouched, setSlugTouched] = useState(isEdit);
    const [shortDescription, setShortDescription] = useState(initial?.shortDescription || "");
    const [eyebrow, setEyebrow] = useState(initial?.eyebrow || "");
    const [eyebrowIcon, setEyebrowIcon] = useState(initial?.eyebrowIcon || "ri-stack-line");
    const [heroHeading, setHeroHeading] = useState(initial?.heroHeading || "");
    const [heroHighlight, setHeroHighlight] = useState(initial?.heroHighlight || "");
    const [heroDescription, setHeroDescription] = useState(initial?.heroDescription || "");
    const [image, setImage] = useState(initial?.image || "");
    const [imageAlt, setImageAlt] = useState(initial?.imageAlt || "");
    const [icon, setIcon] = useState(initial?.icon || "ri-stack-line");
    const [ctaLabel, setCtaLabel] = useState(initial?.ctaLabel || "Start Your Project");
    const [ctaLink, setCtaLink] = useState(initial?.ctaLink || "/contact");
    const [category, setCategory] = useState(initial?.category || "Marketing");
    const [displayOrder, setDisplayOrder] = useState<number>(initial?.displayOrder ?? 0);
    const [featured, setFeatured] = useState<boolean>(initial?.featured ?? false);
    const [status, setStatus] = useState(initial?.status || "draft");
    const [sections, setSections] = useState<ServiceSectionItem[]>(
        initial?.sections?.length ? initial.sections : [{ heading: "Overview & Deliverables", body: "" }]
    );
    const [faqs, setFaqs] = useState<FaqItem[]>(initial?.faqs || []);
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

    const [mediaOpen, setMediaOpen] = useState(false);
    const [previewOpen, setPreviewOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleNameChange = (val: string) => {
        setName(val);
        if (!slugTouched) setSlug(slugify(val));
    };

    const addSection = () => setSections((prev) => [...prev, { heading: "", body: "" }]);
    const updateSection = (idx: number, key: "heading" | "body", val: string) => {
        setSections((prev) => prev.map((s, i) => (i === idx ? { ...s, [key]: val } : s)));
    };
    const moveSection = (idx: number, dir: -1 | 1) => {
        const nextIdx = idx + dir;
        if (nextIdx < 0 || nextIdx >= sections.length) return;
        const copy = [...sections];
        [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
        setSections(copy);
    };
    const removeSection = (idx: number) => setSections((prev) => prev.filter((_, i) => i !== idx));

    const addFaq = () => setFaqs((prev) => [...prev, { question: "", answer: "" }]);
    const updateFaq = (idx: number, key: "question" | "answer", val: string) => {
        setFaqs((prev) => prev.map((f, i) => (i === idx ? { ...f, [key]: val } : f)));
    };
    const moveFaq = (idx: number, dir: -1 | 1) => {
        const nextIdx = idx + dir;
        if (nextIdx < 0 || nextIdx >= faqs.length) return;
        const copy = [...faqs];
        [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
        setFaqs(copy);
    };
    const removeFaq = (idx: number) => setFaqs((prev) => prev.filter((_, i) => i !== idx));

    const handleSave = async (targetStatus?: "draft" | "published") => {
        setError("");
        setSuccess("");
        if (!name.trim()) {
            setError("Service name is required.");
            return;
        }
        const finalSlug = slugify(slug || name);
        if (!finalSlug) {
            setError("A valid URL slug is required.");
            return;
        }

        const finalStatus = targetStatus || status;
        setSaving(true);
        try {
            const payload = {
                name: name.trim(),
                slug: finalSlug,
                shortDescription,
                eyebrow,
                eyebrowIcon,
                heroHeading,
                heroHighlight,
                heroDescription,
                image,
                imageAlt,
                icon,
                ctaLabel,
                ctaLink,
                category,
                sections: sections.filter((s) => s.heading.trim() || s.body.trim()),
                faqs: faqs.filter((f) => f.question.trim() && f.answer.trim()),
                displayOrder,
                featured,
                status: finalStatus,
                ...seo,
            };

            const url = isEdit ? `/api/admin/services/${initial?.id}` : "/api/admin/services";
            const method = isEdit ? "PATCH" : "POST";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Failed to save service.");
                return;
            }

            setStatus(data.service.status);
            setSuccess(finalStatus === "published" ? "Service published!" : "Draft saved!");
            if (!isEdit && data.service?.id) {
                router.push(`/admin/services/${data.service.id}/edit`);
                router.refresh();
            } else {
                router.refresh();
            }
        } catch {
            setError("Network error while saving.");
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
                        <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Service Details &amp; Hero</h2>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Service Name *</label>
                            <input
                                type="text"
                                className={styles.fieldInput}
                                value={name}
                                onChange={(e) => handleNameChange(e.target.value)}
                                placeholder="e.g. Conversion Rate Optimization"
                            />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>URL Slug * (/services/{slug || "slug"})</label>
                            <input
                                type="text"
                                className={styles.fieldInput}
                                value={slug}
                                onChange={(e) => {
                                    setSlugTouched(true);
                                    setSlug(slugify(e.target.value));
                                }}
                                placeholder="conversion-rate-optimization"
                            />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Short Card / Menu Description</label>
                            <textarea
                                className={styles.fieldTextarea}
                                value={shortDescription}
                                onChange={(e) => setShortDescription(e.target.value)}
                                placeholder="Concise summary shown in menus and cards"
                            />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel}>Hero Heading Prefix</label>
                                <input
                                    type="text"
                                    className={styles.fieldInput}
                                    value={heroHeading}
                                    onChange={(e) => setHeroHeading(e.target.value)}
                                    placeholder="e.g. Grow conversions with"
                                />
                            </div>
                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel}>Hero Highlighted Text</label>
                                <input
                                    type="text"
                                    className={styles.fieldInput}
                                    value={heroHighlight}
                                    onChange={(e) => setHeroHighlight(e.target.value)}
                                    placeholder="e.g. data-led CRO"
                                />
                            </div>
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Hero Description</label>
                            <textarea
                                className={styles.fieldTextarea}
                                value={heroDescription}
                                onChange={(e) => setHeroDescription(e.target.value)}
                                placeholder="Main paragraph displayed in the service hero section"
                            />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel}>CTA Button Label</label>
                                <input
                                    type="text"
                                    className={styles.fieldInput}
                                    value={ctaLabel}
                                    onChange={(e) => setCtaLabel(e.target.value)}
                                />
                            </div>
                            <div className={styles.fieldGroup}>
                                <label className={styles.fieldLabel}>CTA Button Link</label>
                                <input
                                    type="text"
                                    className={styles.fieldInput}
                                    value={ctaLink}
                                    onChange={(e) => setCtaLink(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className={styles.card}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                            <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>Page Content Sections</h2>
                            <button type="button" onClick={addSection} className={styles.btnSecondary}>+ Add Section</button>
                        </div>
                        {sections.map((sec, idx) => (
                            <div key={idx} className={styles.faqCard}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                                    <strong>Section {idx + 1}</strong>
                                    <div style={{ display: "flex", gap: 6 }}>
                                        <button type="button" onClick={() => moveSection(idx, -1)} className={styles.toolbarBtn}>↑</button>
                                        <button type="button" onClick={() => moveSection(idx, 1)} className={styles.toolbarBtn}>↓</button>
                                        <button type="button" onClick={() => removeSection(idx)} className={styles.btnDanger}>Remove</button>
                                    </div>
                                </div>
                                <div className={styles.fieldGroup}>
                                    <label className={styles.fieldLabel}>Section Heading</label>
                                    <input
                                        type="text"
                                        className={styles.fieldInput}
                                        value={sec.heading}
                                        onChange={(e) => updateSection(idx, "heading", e.target.value)}
                                    />
                                </div>
                                <RichTextEditor
                                    value={sec.body}
                                    onChange={(html) => updateSection(idx, "body", html)}
                                    placeholder="Write section content..."
                                />
                            </div>
                        ))}
                    </div>

                    <div className={styles.card}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                            <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>Service FAQs (Visible + FAQPage JSON-LD)</h2>
                            <button type="button" onClick={addFaq} className={styles.btnSecondary}>+ Add FAQ</button>
                        </div>
                        {faqs.length === 0 ? (
                            <p style={{ color: "#666", fontSize: 13.5, margin: 0 }}>No FAQs added yet.</p>
                        ) : (
                            faqs.map((faq, idx) => (
                                <div key={idx} className={styles.faqCard}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                                        <strong>FAQ {idx + 1}</strong>
                                        <div style={{ display: "flex", gap: 6 }}>
                                            <button type="button" onClick={() => moveFaq(idx, -1)} className={styles.toolbarBtn}>↑</button>
                                            <button type="button" onClick={() => moveFaq(idx, 1)} className={styles.toolbarBtn}>↓</button>
                                            <button type="button" onClick={() => removeFaq(idx)} className={styles.btnDanger}>Remove</button>
                                        </div>
                                    </div>
                                    <div className={styles.fieldGroup}>
                                        <input
                                            type="text"
                                            className={styles.fieldInput}
                                            value={faq.question}
                                            onChange={(e) => updateFaq(idx, "question", e.target.value)}
                                            placeholder="Question"
                                        />
                                    </div>
                                    <textarea
                                        className={styles.fieldTextarea}
                                        value={faq.answer}
                                        onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                                        placeholder="Answer"
                                    />
                                </div>
                            ))
                        )}
                    </div>

                    <SeoFieldsSection
                        value={seo}
                        onChange={setSeo}
                        fallbackTitle={`${name || "Service"} | Digiadexa`}
                        fallbackDescription={shortDescription || heroDescription || "Service details"}
                        fallbackPath={`/services/${slug || "service"}`}
                    />
                </div>

                {/* Right Sidebar */}
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div className={styles.card}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Publish &amp; Visibility</h3>
                        <p style={{ fontSize: 13, color: "#666", marginBottom: 14 }}>
                            Status:{" "}
                            <span className={`${styles.statusPill} ${status === "published" ? styles.statusPublished : styles.statusDraft}`}>
                                {status}
                            </span>
                        </p>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            <button type="button" onClick={() => handleSave("published")} disabled={saving} className={styles.btnPrimary} style={{ justifyContent: "center" }}>
                                {saving ? "Saving..." : "Publish Service"}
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
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Menu &amp; Categorization</h3>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Category (Mega Menu Column)</label>
                            <select className={styles.fieldSelect} value={category} onChange={(e) => setCategory(e.target.value)}>
                                <option value="SEO">SEO</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Development">Development</option>
                            </select>
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Display Order</label>
                            <input
                                type="number"
                                className={styles.fieldInput}
                                value={displayOrder}
                                onChange={(e) => setDisplayOrder(Number(e.target.value) || 0)}
                            />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>RemixIcon Class</label>
                            <input
                                type="text"
                                className={styles.fieldInput}
                                value={icon}
                                onChange={(e) => setIcon(e.target.value)}
                                placeholder="ri-stack-line"
                            />
                        </div>
                        <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600 }}>
                            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                            Featured Service
                        </label>
                    </div>

                    <div className={styles.card}>
                        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Service Image</h3>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Image URL</label>
                            <input
                                type="text"
                                className={styles.fieldInput}
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                placeholder="https://... or /images/..."
                            />
                        </div>
                        <div className={styles.fieldGroup}>
                            <label className={styles.fieldLabel}>Image Alt Text</label>
                            <input
                                type="text"
                                className={styles.fieldInput}
                                value={imageAlt}
                                onChange={(e) => setImageAlt(e.target.value)}
                                placeholder="Describe the service visual"
                            />
                        </div>
                        <button type="button" onClick={() => setMediaOpen(true)} className={styles.btnSecondary} style={{ width: "100%", justifyContent: "center" }}>
                            Choose from Media Library
                        </button>
                        {image && (
                            <img src={image} alt={imageAlt || name} style={{ marginTop: 12, width: "100%", borderRadius: 10 }} />
                        )}
                    </div>
                </div>
            </div>

            <MediaPickerModal
                open={mediaOpen}
                onClose={() => setMediaOpen(false)}
                onSelect={(asset) => {
                    setImage(asset.url);
                    if (asset.altText && !imageAlt) setImageAlt(asset.altText);
                }}
            />

            {previewOpen && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 2000, padding: 20, overflowY: "auto" }}>
                    <div style={{ maxWidth: 860, margin: "20px auto", background: "#faf7f2", borderRadius: 16, padding: 28 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                            <span className={styles.adminBadge}>Private Admin Preview</span>
                            <button type="button" onClick={() => setPreviewOpen(false)} className={styles.btnSecondary}>Close Preview</button>
                        </div>
                        <h1>{heroHeading || name} <span style={{ color: "#e06a1b" }}>{heroHighlight}</span></h1>
                        <p style={{ fontSize: 16, color: "#555" }}>{heroDescription || shortDescription}</p>
                        {image && <img src={image} alt={imageAlt || name} style={{ maxWidth: "100%", borderRadius: 12, margin: "16px 0" }} />}
                        {sections.map((s, i) => (
                            <div key={i} style={{ background: "#fff", padding: 18, borderRadius: 12, marginTop: 14 }}>
                                <h3>{s.heading}</h3>
                                <div dangerouslySetInnerHTML={{ __html: s.body }} />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
