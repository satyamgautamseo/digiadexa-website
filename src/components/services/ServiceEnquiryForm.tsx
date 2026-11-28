'use client'
import { useState, FormEvent } from "react";
import styles from "./servicePage.module.css";

export interface EnquiryPoint {
    icon: string;
    title: string;
    subtitle: string;
}

export interface ServiceEnquiryConfig {
    sectionId: string;
    heading: string;
    description: string;
    points: EnquiryPoint[];
    defaultService: string;
    serviceOptions: string[];
    messagePlaceholder: string;
    successMessage: string;
}

const ServiceEnquiryForm = ({ config }: { config: ServiceEnquiryConfig }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        website: "",
        service: config.defaultService,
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
                text: config.successMessage,
            });
            setFormData({
                name: "",
                email: "",
                website: "",
                service: config.defaultService,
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
        <section id={config.sectionId} className={styles.sectionBlock}>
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
                                    <h2>{config.heading}</h2>
                                    <p className="cta-showcase-desc">{config.description}</p>
                                </div>

                                <div className="cta-showcase-points">
                                    {config.points.map((point, index) => (
                                        <div key={index} className="cta-showcase-point">
                                            <div className="cta-showcase-point-icon">
                                                <i className={point.icon} aria-hidden="true" />
                                            </div>
                                            <div>
                                                <strong>{point.title}</strong>
                                                <span>{point.subtitle}</span>
                                            </div>
                                        </div>
                                    ))}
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
                                                <label htmlFor={`${config.sectionId}-name`}>Your Name</label>
                                                <input
                                                    type="text"
                                                    id={`${config.sectionId}-name`}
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
                                                <label htmlFor={`${config.sectionId}-email`}>Email Address</label>
                                                <input
                                                    type="email"
                                                    id={`${config.sectionId}-email`}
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
                                                <label htmlFor={`${config.sectionId}-website`}>Website URL</label>
                                                <input
                                                    type="url"
                                                    id={`${config.sectionId}-website`}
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
                                                <label htmlFor={`${config.sectionId}-service`}>Service Interest</label>
                                                <select
                                                    id={`${config.sectionId}-service`}
                                                    name="service"
                                                    className="form-control form-select-custom"
                                                    value={formData.service}
                                                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                                    required
                                                >
                                                    {config.serviceOptions.map((option) => (
                                                        <option key={option} value={option}>
                                                            {option}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label htmlFor={`${config.sectionId}-message`}>Your Message</label>
                                                <textarea
                                                    id={`${config.sectionId}-message`}
                                                    name="message"
                                                    className="form-control"
                                                    rows={4}
                                                    placeholder={config.messagePlaceholder}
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

export default ServiceEnquiryForm;
