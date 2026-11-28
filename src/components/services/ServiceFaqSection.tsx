'use client'
import { useState } from "react";
import Image from "next/image";
import styles from "./servicePage.module.css";

export interface ServiceFaqItem {
    id: string;
    question: string;
    ans: string;
}

export interface ServiceFaqConfig {
    sectionId: string;
    accordionId: string;
    title: string;
    subtitle: string;
    ctaTitle: string;
    enquiryHref: string;
    faqs: ServiceFaqItem[];
}

const ServiceFaqSection = ({ config }: { config: ServiceFaqConfig }) => {
    const [openId, setOpenId] = useState<string | null>(config.faqs[0]?.id ?? null);

    const toggleFaq = (id: string) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section id={config.sectionId} className={`any-questions-area ${styles.sectionBlock}`}>
            <div className="container">
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionBadge}>
                        <i className="ri-arrow-right-up-line" aria-hidden="true" />
                        FAQs
                    </span>
                    <h2 className={styles.sectionTitle}>{config.title}</h2>
                    <p className={styles.sectionSubtitle}>{config.subtitle}</p>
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
                            <h2>{config.ctaTitle}</h2>
                            <a href={config.enquiryHref} className="theme-btn">
                                Book a Discovery Call <i className="ri-arrow-right-up-line" aria-hidden="true" />
                            </a>
                            <p>
                                Prefer email? <a href="mailto:hello@digiadexa.com">hello@digiadexa.com</a>
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-8 col-md-7">
                        <div className="accordion accordion-flush" id={config.accordionId}>
                            {config.faqs.map(({ id, question, ans }) => {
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

export default ServiceFaqSection;
