'use client'
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./admin.module.css";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface AdminShellProps {
    children: React.ReactNode;
    adminEmail?: string;
    pageTitle?: string;
    breadcrumbs?: BreadcrumbItem[];
}

interface NavItem {
    href: string;
    label: string;
    icon: string;
    matchPrefix?: string;
    submenu?: { href: string; label: string }[];
}

const NAV_ITEMS: NavItem[] = [
    { href: "/admin", label: "Dashboard", icon: "ri-dashboard-line" },
    {
        href: "/admin/content",
        label: "Website Content",
        icon: "ri-layout-masonry-line",
        matchPrefix: "/admin/content",
        submenu: [
            { href: "/admin/content?tab=homepage", label: "Homepage Sections" },
            { href: "/admin/content?tab=pages", label: "Public Pages" },
        ],
    },
    {
        href: "/admin/services",
        label: "Services",
        icon: "ri-briefcase-4-line",
        matchPrefix: "/admin/services",
    },
    {
        href: "/admin/portfolio",
        label: "Portfolio",
        icon: "ri-folder-image-line",
        matchPrefix: "/admin/portfolio",
    },
    {
        href: "/admin/posts",
        label: "Blog",
        icon: "ri-article-line",
        matchPrefix: "/admin/posts",
        submenu: [
            { href: "/admin/posts", label: "All Posts" },
            { href: "/admin/posts/new", label: "Add New Post" },
            { href: "/admin/posts/categories", label: "Categories" },
        ],
    },
    { href: "/admin/leads", label: "Leads", icon: "ri-mail-unread-line", matchPrefix: "/admin/leads" },
    { href: "/admin/media", label: "Media Library", icon: "ri-image-2-line", matchPrefix: "/admin/media" },
    { href: "/admin/seo", label: "SEO & Sitemap", icon: "ri-search-eye-line", matchPrefix: "/admin/seo" },
    { href: "/admin/settings", label: "Settings", icon: "ri-settings-3-line", matchPrefix: "/admin/settings" },
];

export default function AdminShell({ children, adminEmail, pageTitle, breadcrumbs }: AdminShellProps) {
    const pathname = usePathname();
    const router = useRouter();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = async () => {
        await fetch("/api/admin/auth", { method: "DELETE" });
        router.push("/admin/login");
        router.refresh();
    };

    const isItemActive = (item: NavItem) => {
        if (item.href === "/admin") return pathname === "/admin";
        return pathname.startsWith(item.matchPrefix || item.href);
    };

    const derivedCrumbs: BreadcrumbItem[] = breadcrumbs || [
        { label: "Admin", href: "/admin" },
        ...(pageTitle ? [{ label: pageTitle }] : []),
    ];

    return (
        <div className={styles.wpShell}>
            {mobileOpen && (
                <div
                    className={styles.wpBackdrop}
                    onClick={() => setMobileOpen(false)}
                    aria-hidden="true"
                />
            )}

            <aside
                className={`${styles.wpSidebar} ${collapsed ? styles.wpSidebarCollapsed : ""} ${
                    mobileOpen ? styles.wpSidebarMobileOpen : ""
                }`}
                aria-label="Admin sidebar"
            >
                <div className={styles.wpBrandBar}>
                    <Link href="/admin" className={styles.wpBrandLink} onClick={() => setMobileOpen(false)}>
                        <span className={styles.wpBrandMark}>D</span>
                        {!collapsed && <span>Digiadexa CMS</span>}
                    </Link>
                    <button
                        type="button"
                        className={styles.wpCollapseBtn}
                        onClick={() => setCollapsed((c) => !c)}
                        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    >
                        <i className={collapsed ? "ri-arrow-right-s-line" : "ri-arrow-left-s-line"} />
                    </button>
                </div>

                <nav className={styles.wpNavScroll} aria-label="Admin navigation">
                    {NAV_ITEMS.map((item) => {
                        const active = isItemActive(item);
                        return (
                            <div key={item.href} className={styles.wpNavGroup}>
                                <Link
                                    href={item.href}
                                    className={`${styles.wpNavItem} ${active ? styles.wpNavItemActive : ""}`}
                                    onClick={() => setMobileOpen(false)}
                                    title={collapsed ? item.label : undefined}
                                >
                                    <i className={item.icon} aria-hidden="true" />
                                    {!collapsed && <span>{item.label}</span>}
                                </Link>

                                {!collapsed && item.submenu && active && (
                                    <div className={styles.wpSubmenu}>
                                        {item.submenu.map((sub) => {
                                            const subActive = pathname === sub.href;
                                            return (
                                                <Link
                                                    key={sub.href}
                                                    href={sub.href}
                                                    className={`${styles.wpSubLink} ${subActive ? styles.wpSubLinkActive : ""}`}
                                                    onClick={() => setMobileOpen(false)}
                                                >
                                                    {sub.label}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </nav>

                <div className={styles.wpSidebarFooter}>
                    {!collapsed && adminEmail && (
                        <div className={styles.wpAdminUser}>
                            <span className={styles.wpUserAvatar}>
                                {adminEmail.charAt(0).toUpperCase()}
                            </span>
                            <div className={styles.wpUserMeta}>
                                <div className={styles.wpUserEmail}>{adminEmail}</div>
                                <div className={styles.wpUserRole}>Administrator</div>
                            </div>
                        </div>
                    )}
                    <button
                        type="button"
                        onClick={handleLogout}
                        className={styles.wpNavItem}
                        title="Logout"
                    >
                        <i className="ri-logout-box-r-line" aria-hidden="true" />
                        {!collapsed && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            <div className={`${styles.wpMainWrap} ${collapsed ? styles.wpMainWrapCollapsed : ""}`}>
                <header className={styles.wpTopBar}>
                    <div className={styles.wpTopLeft}>
                        <button
                            type="button"
                            className={styles.wpMobileMenuBtn}
                            onClick={() => setMobileOpen((o) => !o)}
                            aria-label="Open admin menu"
                        >
                            <i className="ri-menu-line" />
                        </button>
                        <nav className={styles.wpBreadcrumbs} aria-label="Breadcrumb">
                            {derivedCrumbs.map((crumb, idx) => (
                                <span key={`${crumb.label}-${idx}`} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                                    {idx > 0 && <i className="ri-arrow-right-s-line" aria-hidden="true" />}
                                    {crumb.href ? (
                                        <Link href={crumb.href}>{crumb.label}</Link>
                                    ) : (
                                        <span style={{ color: "#111", fontWeight: 700 }}>{crumb.label}</span>
                                    )}
                                </span>
                            ))}
                        </nav>
                    </div>

                    <div className={styles.wpTopRight}>
                        <Link href="/" target="_blank" rel="noopener noreferrer" className={styles.btnSecondary}>
                            <i className="ri-external-link-line" aria-hidden="true" />
                            View Website
                        </Link>
                        <button type="button" onClick={handleLogout} className={styles.btnSecondary}>
                            <i className="ri-logout-box-r-line" aria-hidden="true" />
                            Logout
                        </button>
                    </div>
                </header>

                <main className={styles.wpContentBody}>{children}</main>
            </div>
        </div>
    );
}
