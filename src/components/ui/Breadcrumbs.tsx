import Link from "next/link";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export interface BreadcrumbCrumb {
    label: string;
    href?: string;
}

export default function Breadcrumbs({
    items,
    includeJsonLd = true,
}: {
    items: BreadcrumbCrumb[];
    includeJsonLd?: boolean;
}) {
    if (!items || items.length === 0) return null;
    const jsonLd = includeJsonLd ? buildBreadcrumbJsonLd(items) : null;

    return (
        <>
            {jsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            )}
            <nav
                aria-label="Breadcrumb"
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13px",
                    color: "#6b655d",
                    marginBottom: "18px",
                }}
            >
                {items.map((item, idx) => {
                    const isLast = idx === items.length - 1;
                    return (
                        <span
                            key={`${item.label}-${idx}`}
                            style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
                        >
                            {idx > 0 && (
                                <i
                                    className="ri-arrow-right-s-line"
                                    style={{ fontSize: "14px", color: "#9e968c" }}
                                    aria-hidden="true"
                                />
                            )}
                            {item.href && !isLast ? (
                                <Link
                                    href={item.href}
                                    style={{
                                        color: "#4a453f",
                                        textDecoration: "none",
                                        fontWeight: 600,
                                    }}
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span
                                    aria-current={isLast ? "page" : undefined}
                                    style={{ color: "#e06a1b", fontWeight: 700 }}
                                >
                                    {item.label}
                                </span>
                            )}
                        </span>
                    );
                })}
            </nav>
        </>
    );
}
