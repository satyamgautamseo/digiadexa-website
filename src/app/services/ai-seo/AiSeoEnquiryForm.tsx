'use client'
import { useState, FormEvent } from "react";
import styles from "./ai-seo.module.css";

const AiSeoEnquiryForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        website: "",
        service: "AI SEO Strategy",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus(null);

        try {
            const response = await fetch("/api/enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });
            const data = await response.json();

            if (!response.ok || !data.ok) {
                setStatus({
                    type: "error",
                    text: data.error || "Unable to submit your enquiry. Please check your details and try again.",
                });
                return;
            }

            setStatus({
                type: "success",
                text: "Thanks for reaching out. We have received your AI SEO enquiry and will follow up within one business day.",
            });
            setFormData({
                name: "",
                email: "",
                website: "",
                service: "AI SEO Strategy",
                message: "",
            });
        } catch {
            setStatus({
                type: "error",
                text: "Network error while sending your enquiry. Please try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="ai-seo-enquiry" className={styles.sectionBlock}>
            <div className="container">
                <div className="cta-showcase-card">
                    <div className="row align-items-center">
                        <div className="col-lg-5">
                            <div className="cta-showcase-info">
                                <div>
                                    <span className="cta-showcase-badge">
                                        <i className="ri-arrow-right-up-line" aria-hidden="true" />
                                        Book a Discovery Call
                                    </span>
                                    <h2>Ready to prepare your brand for AI-assisted search?</h2>
                                    <p className="cta-showcase-desc">
                                        Share your website and goals. We&apos;ll review your current entity presence and schema setup before our call so the conversation is practical from minute one.
                                    </p>
                                </div>

                                <div className="cta-showcase-points">
                                    <div className="cta-showcase-point">
                                        <div className="cta-showcase-point-icon">
                                            <i className="ri-search-eye-line" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <strong>Pre-Call Entity Review</strong>
                                            <span>We check schema, entity data &amp; content clarity upfront</span>
                                        </div>
                                    </div>
                                    <div className="cta-showcase-point">
                                        <div className="cta-showcase-point-icon">
                                            <i className="ri-bar-chart-box-line" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <strong>Honest Scope &amp; Roadmap</strong>
                                            <span>Realistic timelines with no guaranteed AI placements</span>
                                        </div>
                                    </div>
                                    <div className="cta-showcase-point">
                                        <div className="cta-showcase-point-icon">
                                            <i className="ri-mail-line" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <strong>Email Directly</strong>
                                            <a href="mailto:hello@digiadexa.com">hello@digiadexa.com</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <div className="cta-showcase-form-panel">
                                <form onSubmit={handleSubmit} noValidate={false}>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="ai-seo-name">Your Name</label>
                                                <input
                                                    type="text"
                                                    id="ai-seo-name"
                                                    name="name"
                                                    className="form-control"
                                                    placeholder="Jane Smith"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="ai-seo-email">Email Address</label>
                                                <input
                                                    type="email"
                                                    id="ai-seo-email"
                                                    name="email"
                                                    className="form-control"
                                                    placeholder="jane@company.com"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="ai-seo-website">Website URL</label>
                                                <input
                                                    type="url"
                                                    id="ai-seo-website"
                                                    name="website"
                                                    className="form-control"
                                                    placeholder="https://yourwebsite.com"
                                                    value={formData.website}
                                                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="ai-seo-service">Service Interest</label>
                                                <select
                                                    id="ai-seo-service"
                                                    name="service"
                                                    className="form-control form-select-custom"
                                                    value={formData.service}
                                                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                                    required
                                                >
                                                    <option value="AI SEO Strategy">AI SEO Strategy</option>
                                                    <option value="Entity & Schema Optimization">Entity &amp; Schema Optimization</option>
                                                    <option value="Content for AI Discovery">Content for AI Discovery</option>
                                                    <option value="AI SEO Audit">AI SEO Audit</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label htmlFor="ai-seo-message">Your Message</label>
                                                <textarea
                                                    id="ai-seo-message"
                                                    name="message"
                                                    className="form-control"
                                                    rows={4}
                                                    placeholder="Tell us about your website, current AI search presence, and goals..."
                                                    value={formData.message}
                                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <button type="submit" className="theme-btn cta-submit-btn" disabled={isSubmitting}>
                                                {isSubmitting ? "Sending..." : "Request Discovery Call"}
                                                <i className="ri-send-plane-line" aria-hidden="true" />
                                            </button>
                                        </div>
                                    </div>
                                    {status && (
                                        <div
                                            role="status"
                                            aria-live="polite"
                                            className={status.type === "success" ? styles.formAlertSuccess : styles.formAlertError}
                                        >
                                            {status.text}
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AiSeoEnquiryForm;
