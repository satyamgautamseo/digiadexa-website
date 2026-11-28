'use client'
import { useState } from "react";
import Image from "next/image";
import { seoFaqData } from "@/utils/seoPageData";
import styles from "./seo.module.css";

const SeoFaqSection = () => {
    const [openId, setOpenId] = useState<string | null>(seoFaqData[0].id);

    const toggleFaq = (id: string) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section id="seo-faqs" className={`any-questions-area ${styles.sectionBlock}`}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionBadge}>
                        <i className="ri-arrow-right-up-line" aria-hidden="true" />
                        FAQs
                    </span>
                    <h2 className={styles.sectionTitle}>Common Questions About Our SEO Services</h2>
                    <p className={styles.sectionSubtitle}>
                        Clear answers on scope, timelines, reporting, and how we work with your team.
                    </p>
                </div>
                <div className="row">
                    <div className="col-lg-4 col-md-5">
                        <div className="book-call-intro text-center">
                            <Image
                                width={180}
                                height={48}
                                src="/images/logos/logo-footer.png"
                                alt="Digiadexa logo"
                                style={{ width: "180px", height: "auto" }}
                            />
                            <h2>Have specific SEO questions?</h2>
                            <a href="#seo-enquiry" className="theme-btn">
                                Book a Discovery Call <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            </a>
                            <p>
                                Prefer email? <a href="mailto:hello@digiadexa.com">hello@digiadexa.com</a>
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-8 col-md-7">
                        <div className="accordion accordion-flush" id="seoFaqAccordion">
                            {seoFaqData.map(({ id, question, ans }) => {
                                const isOpen = openId === id;
                                return (
                                    <div key={id} className="accordion-item">
                                        <h3 className="accordion-header">
                                            <button
                                                className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                                                type="button"
                                                onClick={() => toggleFaq(id)}
                                                aria-expanded={isOpen}
                                                aria-controls={id}
                                            >
                                                {question}
                                            </button>
                                        </h3>
                                        <div
                                            id={id}
                                            className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}
                                        >
                                            <div className="accordion-body">
                                                <p>{ans}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SeoFaqSection;
