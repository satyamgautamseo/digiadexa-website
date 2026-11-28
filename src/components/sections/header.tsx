'use client'
import { useEffect, useRef, useState, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Link as Linkscroll } from 'react-scroll'
import { menuList } from "@/utils/fackData/menuList"

/* ─── Mega-menu service data ─────────────────────────────────────── */
const megaMenuColumns = [
    {
        heading: "SEO",
        items: [
            { label: "SEO Services", href: "/services/seo", icon: "ri-search-eye-line", desc: "Organic growth through proven search strategies" },
            { label: "AI SEO", href: "/services/ai-seo", icon: "ri-sparkling-line", desc: "Optimise for AI-driven and traditional search" },
            { label: "Local SEO", href: "/services/local-seo", icon: "ri-map-pin-line", desc: "Dominate local search results near you" },
        ],
    },
    {
        heading: "Marketing",
        items: [
            { label: "Performance Marketing", href: "/services/performance-marketing", icon: "ri-megaphone-line", desc: "Data-led paid campaigns that convert" },
            { label: "Social Media Marketing", href: "/services/social-media-marketing", icon: "ri-share-line", desc: "Build community and brand on social platforms" },
            { label: "Graphic Design", href: "/services/graphic-design", icon: "ri-palette-line", desc: "Brand identity, social creatives, and ad designs" },
        ],
    },
    {
        heading: "Development",
        items: [
            { label: "Website Development", href: "/services/website-development", icon: "ri-layout-4-line", desc: "Fast, responsive and conversion-ready websites" },
            { label: "Software Development", href: "/services/software-development", icon: "ri-code-s-slash-line", desc: "Custom business software and portals" },
            { label: "App Development", href: "/services/app-development", icon: "ri-smartphone-line", desc: "iOS and Android apps built for growth" },
        ],
    },
]

export interface DynamicServiceNavItem {
    label: string;
    href: string;
    category: string;
    icon: string;
    desc: string;
}

/* ─── Component ─────────────────────────────────────────────────── */
const Header = ({ dynamicServices = [] }: { dynamicServices?: DynamicServiceNavItem[] }) => {
    const mergedColumns = megaMenuColumns.map((col) => {
        const existingHrefs = new Set(col.items.map((i) => i.href));
        const extra = dynamicServices
            .filter((ds) => ds.category.toLowerCase() === col.heading.toLowerCase() && !existingHrefs.has(ds.href))
            .map((ds) => ({ label: ds.label, href: ds.href, icon: ds.icon, desc: ds.desc }));
        return {
            ...col,
            items: [...col.items, ...extra],
        };
    });
    const [isFixed, setIsFixed] = useState(false)
    const [isMobileOpen, setIsMobileOpen] = useState(false)
    const [isMegaOpen, setIsMegaOpen] = useState(false)   // desktop state (also used as fallback)
    const [isMobileMegaOpen, setIsMobileMegaOpen] = useState(false) // mobile accordion
    const pathname = usePathname()
    const isHomePage = pathname === "/"
    const megaRef = useRef<HTMLLIElement>(null)
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

    /* Scroll → fixed header */
    useEffect(() => {
        const onScroll = () => setIsFixed(window.scrollY >= 100)
        document.addEventListener('scroll', onScroll)
        return () => document.removeEventListener('scroll', onScroll)
    }, [])

    /* Escape key closes mega menu */
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') { setIsMegaOpen(false); setIsMobileMegaOpen(false) }
        }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [])

    /* Outside-click closes mega menu */
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
                setIsMegaOpen(false)
            }
        }
        document.addEventListener('mousedown', onClick)
        return () => document.removeEventListener('mousedown', onClick)
    }, [])

    const closeMobile = useCallback(() => {
        setIsMobileOpen(false)
        setIsMobileMegaOpen(false)
    }, [])

    const handleMegaEnter = () => {
        if (closeTimer.current) clearTimeout(closeTimer.current)
        setIsMegaOpen(true)
    }
    const handleMegaLeave = () => {
        closeTimer.current = setTimeout(() => setIsMegaOpen(false), 150)
    }

    return (
        <header className={`main-header ${isFixed ? "fixed-header" : ""}`}>
            <div className="header-upper">
                <div className="container">
                    <div className="header-inner d-flex align-items-center">

                        {/* ── Logo (left) ── */}
                        <div className="logo-outer" style={{ flex: 'none' }}>
                            <div className="logo">
                                <Link href="/">
                                    <Image width={180} height={48} src="/images/logos/logo-header.png" alt="Digiadexa" title="Digiadexa" />
                                </Link>
                            </div>
                        </div>

                        {/* ── Nav (centre) ── */}
                        <div className="nav-outer clearfix" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                            <nav className="main-menu navbar-expand-lg" role="navigation" aria-label="Main navigation">

                                {/* Mobile toggle */}
                                <div className="navbar-header">
                                    <div className="mobile-logo">
                                        <Link href="/">
                                            <Image width={140} height={38} src="/images/logos/logo-header.png" alt="Digiadexa" title="Digiadexa" />
                                        </Link>
                                    </div>
                                    <button
                                        type="button"
                                        className="navbar-toggle"
                                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                                        aria-label="Toggle navigation"
                                        aria-expanded={isMobileOpen}
                                    >
                                        <span className="icon-bar" />
                                        <span className="icon-bar" />
                                        <span className="icon-bar" />
                                    </button>
                                </div>

                                {/* Nav items */}
                                <div className={`navbar-collapse ${isMobileOpen ? 'show' : 'collapse'}`}>
                                    <ul className="navigation clearfix onepage">
                                        {menuList.map(({ id, label, path, isRoute }) => {
                                            const isServices = path === "service"
                                            return (
                                                <li
                                                    key={id}
                                                    className={isServices ? "nav-has-dropdown" : undefined}
                                                    ref={isServices ? megaRef : undefined}
                                                    onMouseEnter={isServices ? handleMegaEnter : undefined}
                                                    onMouseLeave={isServices ? handleMegaLeave : undefined}
                                                >
                                                    {isServices ? (
                                                        /* Services trigger */
                                                        <button
                                                            className="nav-link-click mega-trigger"
                                                            aria-haspopup="true"
                                                            aria-expanded={isMegaOpen || isMobileMegaOpen}
                                                            onClick={() => setIsMobileMegaOpen(!isMobileMegaOpen)}
                                                        >
                                                            {label}
                                                            <i className={`ri-arrow-down-s-line mega-arrow ${isMegaOpen || isMobileMegaOpen ? 'open' : ''}`} />
                                                        </button>
                                                    ) : isRoute ? (
                                                        <Link href={path} className="nav-link-click" onClick={closeMobile}>{label}</Link>
                                                    ) : isHomePage ? (
                                                        <Linkscroll className="nav-link-click" smooth to={path} onClick={closeMobile}>{label}</Linkscroll>
                                                    ) : (
                                                        <Link href={`/#${path}`} className="nav-link-click" onClick={closeMobile}>{label}</Link>
                                                    )}

                                                    {/* ── Mega Menu panel ── */}
                                                    {isServices && (
                                                        <>
                                                            {/* Desktop mega panel */}
                                                            <div className={`mega-menu-panel ${isMegaOpen ? 'mega-open' : ''}`} role="region" aria-label="Services menu">
                                                                <div className="mega-menu-inner">
                                                                    {mergedColumns.map((col) => (
                                                                        <div key={col.heading} className="mega-menu-col">
                                                                            <h4 className="mega-col-heading">{col.heading}</h4>
                                                                            <ul>
                                                                                {col.items.map((item) => (
                                                                                    <li key={item.href}>
                                                                                        <Link href={item.href} className="mega-menu-item" onClick={closeMobile}>
                                                                                            <span className="mega-icon">
                                                                                                <i className={item.icon} />
                                                                                            </span>
                                                                                            <span className="mega-text">
                                                                                                <span className="mega-label">{item.label}</span>
                                                                                                <span className="mega-desc">{item.desc}</span>
                                                                                            </span>
                                                                                        </Link>
                                                                                    </li>
                                                                                ))}
                                                                            </ul>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>

                                                            {/* Mobile accordion */}
                                                            <div className={`mega-mobile-panel ${isMobileMegaOpen ? 'mega-mobile-open' : ''}`}>
                                                                {mergedColumns.map((col) => (
                                                                    <div key={col.heading} className="mega-mobile-col">
                                                                        <span className="mega-mobile-heading">{col.heading}</span>
                                                                        <ul>
                                                                            {col.items.map((item) => (
                                                                                <li key={item.href}>
                                                                                    <Link href={item.href} className="mega-mobile-item" onClick={closeMobile}>
                                                                                        <i className={item.icon} />
                                                                                        {item.label}
                                                                                    </Link>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </>
                                                    )}
                                                </li>
                                            )
                                        })}
                                        <li className="mobile-menu-cta-li">
                                            <Link href="/contact" className="mobile-menu-cta-btn" onClick={closeMobile}>
                                                Start Your Project
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </nav>
                        </div>

                        {/* ── CTA button (right) ── */}
                        <div className="header-cta-wrap" style={{ flex: 'none', marginLeft: '20px' }}>
                            <Link href="/contact" className="theme-btn header-cta-btn">
                                Start Your Project
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
