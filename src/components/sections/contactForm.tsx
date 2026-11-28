'use client'
import { useState, FormEvent } from 'react'
import SlideUp from "@/utils/animations/slideUp"

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setStatus(null)

        try {
            const response = await fetch('/api/enquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })
            const data = await response.json()

            if (!response.ok || !data.ok) {
                setStatus({
                    type: 'error',
                    text: data.error || 'Please check your details and try again.',
                })
                return
            }

            setStatus({
                type: 'success',
                text: 'Thank you for your enquiry! We will get back to you within 24 hours.',
            })
            setFormData({ name: '', email: '', service: '', message: '' })
        } catch {
            setStatus({
                type: 'error',
                text: 'Network error while sending your enquiry. Please try again.',
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section id="contact" className="contact-form-section">
            <div className="container">
                <SlideUp className="cta-showcase-card">
                    <div className="row align-items-center">
                        <div className="col-lg-5">
                            <div className="cta-showcase-info">
                                <div>
                                    <span className="cta-showcase-badge">
                                        <i className="ri-arrow-right-up-line" aria-hidden="true" />
                                        Get In Touch
                                    </span>
                                    <h2>Let&apos;s Start a Conversation</h2>
                                    <p className="cta-showcase-desc">
                                        Tell us about your project and goals. We&apos;ll review your requirements and get back to you with a clear next step.
                                    </p>
                                </div>

                                <div className="cta-showcase-points">
                                    <div className="cta-showcase-point">
                                        <div className="cta-showcase-point-icon">
                                            <i className="ri-time-line" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <strong>Fast Response</strong>
                                            <span>Reply within 24 hours on business days</span>
                                        </div>
                                    </div>
                                    <div className="cta-showcase-point">
                                        <div className="cta-showcase-point-icon">
                                            <i className="ri-compass-3-line" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <strong>Tailored Strategy</strong>
                                            <span>Practical recommendations for your business</span>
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
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="name">Your Name</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    className="form-control"
                                                    placeholder="John Doe"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="email">Email Address</label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    className="form-control"
                                                    placeholder="john@example.com"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label htmlFor="service">Service of Interest</label>
                                                <select
                                                    id="service"
                                                    className="form-control form-select-custom"
                                                    value={formData.service}
                                                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                                    required
                                                >
                                                    <option value="">Select a service</option>
                                                    <option value="web-design">Web Design & Development</option>
                                                    <option value="seo">SEO & Search Marketing</option>
                                                    <option value="social-media">Social Media Marketing</option>
                                                    <option value="ppc">Paid Advertising (PPC)</option>
                                                    <option value="branding">Branding & Visual Identity</option>
                                                    <option value="content">Content & Email Marketing</option>
                                                    <option value="analytics">Analytics & Reporting</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label htmlFor="message">Your Message</label>
                                                <textarea
                                                    id="message"
                                                    className="form-control"
                                                    rows={4}
                                                    placeholder="Tell us about your project..."
                                                    value={formData.message}
                                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <button type="submit" className="theme-btn cta-submit-btn" disabled={isSubmitting}>
                                                {isSubmitting ? 'Sending...' : 'Send Enquiry'} <i className="ri-send-plane-line" />
                                            </button>
                                        </div>
                                    </div>
                                    {status && (
                                        <div
                                            role="status"
                                            aria-live="polite"
                                            style={{
                                                marginTop: '16px',
                                                padding: '12px 16px',
                                                borderRadius: '10px',
                                                fontSize: '14px',
                                                fontWeight: 600,
                                                textAlign: 'center',
                                                background: status.type === 'success' ? 'rgba(25, 135, 84, 0.1)' : 'rgba(220, 53, 69, 0.1)',
                                                color: status.type === 'success' ? '#146c43' : '#b02a37',
                                                border: status.type === 'success' ? '1px solid rgba(25, 135, 84, 0.3)' : '1px solid rgba(220, 53, 69, 0.3)',
                                            }}
                                        >
                                            {status.text}
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>
                </SlideUp>
            </div>
        </section>
    )
}

export default ContactForm
