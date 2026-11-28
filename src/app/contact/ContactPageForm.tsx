'use client'
import { useState, FormEvent } from "react";
import { DIGIADEXA_CONTACT_CONFIG } from "@/utils/contactConfig";
import styles from "@/components/pages/innerPages.module.css";

const serviceOptions = [
    "SEO Services",
    "AI SEO",
    "Local SEO",
    "Performance Marketing",
    "Social Media Marketing",
    "Website Development",
    "Software Development",
    "App Development",
];

const ContactPageForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        service: "SEO Services",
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
                    text: data.error || "Unable to submit your enquiry. Please check all required fields and try again.",
                });
                return;
            }

            setStatus({
                type: "success",
                text: "Thanks for reaching out. Your enquiry has been received and our team will follow up within one business day.",
            });
            setFormData({
                name: "",
                email: "",
                company: "",
                service: "SEO Services",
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
        <div className="cta-showcase-card">
            <div className="row align-items-center">
                <div className="col-lg-5">
                    <div className="cta-showcase-info">
                        <div>
                            <span className="cta-showcase-badge">
                                <i className="ri-arrow-right-up-line" aria-hidden="true" />
                                Start a Conversation
                            </span>
                            <h2>Tell us about your goals and timeline</h2>
                            <p className="cta-showcase-desc">
                                Share a few details about your business and what you need help with. We&apos;ll review everything before our discovery call.
                            </p>
                        </div>

                        <div className="cta-showcase-points">
                            <div className="cta-showcase-point">
                                <div className="cta-showcase-point-icon">
                                    <i className="ri-mail-line" aria-hidden="true" />
                                </div>
                                <div>
                                    <strong>Direct Email</strong>
                                    <a href={`mailto:${DIGIADEXA_CONTACT_CONFIG.email}`}>
                                        {DIGIADEXA_CONTACT_CONFIG.email}
                                    </a>
                                </div>
                            </div>
                            <div className="cta-showcase-point">
                                <div className="cta-showcase-point-icon">
                                    <i className="ri-time-line" aria-hidden="true" />
                                </div>
                                <div>
                                    <strong>Response Time</strong>
                                    <span>Within one business day</span>
                                </div>
                            </div>
                            <div className="cta-showcase-point">
                                <div className="cta-showcase-point-icon">
                                    <i className="ri-map-pin-line" aria-hidden="true" />
                                </div>
                                <div>
                                    <strong>Region</strong>
                                    <span>{DIGIADEXA_CONTACT_CONFIG.businessAddress || DIGIADEXA_CONTACT_CONFIG.region}</span>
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
                                        <label htmlFor="contact-page-name">Your Name</label>
                                        <input
                                            type="text"
                                            id="contact-page-name"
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
                                        <label htmlFor="contact-page-email">Email Address</label>
                                        <input
                                            type="email"
                                            id="contact-page-email"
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
                                        <label htmlFor="contact-page-company">Company</label>
                                        <input
                                            type="text"
                                            id="contact-page-company"
                                            name="company"
                                            className="form-control"
                                            placeholder="Your Company Name"
                                            value={formData.company}
                                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label htmlFor="contact-page-service">Service of Interest</label>
                                        <select
                                            id="contact-page-service"
                                            name="service"
                                            className="form-control form-select-custom"
                                            value={formData.service}
                                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                            required
                                        >
                                            {serviceOptions.map((option) => (
                                                <option key={option} value={option}>
                                                    {option}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-group">
                                        <label htmlFor="contact-page-message">Your Message</label>
                                        <textarea
                                            id="contact-page-message"
                                            name="message"
                                            className="form-control"
                                            rows={4}
                                            placeholder="Tell us about your project, goals, and timeline..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <button type="submit" className="theme-btn cta-submit-btn" disabled={isSubmitting}>
                                        {isSubmitting ? "Sending..." : "Send Enquiry"}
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
    );
};

export default ContactPageForm;
