'use client'
import { useEffect, useRef } from "react";

const PUBLISHER_SCRIPT_SRC = "https://news.google.com/swg/js/v1/publisher.js";

/**
 * Official Google "Add as Preferred Source" integration.
 * Works on both direct page loads and Next.js client-side navigation.
 */
export default function GooglePreferredSource({ slug }: { slug: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Clear any previously rendered widget content before re-initializing
        container.innerHTML = "";
        const btn = document.createElement("div");
        btn.setAttribute("google-add-preferred-source-btn", "");
        container.appendChild(btn);

        // Remove stale script if present so publisher.js re-scans on client-side navigation
        const existing = document.querySelector(`script[src="${PUBLISHER_SCRIPT_SRC}"]`);
        if (existing) {
            existing.remove();
        }

        const script = document.createElement("script");
        script.src = PUBLISHER_SCRIPT_SRC;
        script.async = true;
        document.head.appendChild(script);
    }, [slug]);

    return (
        <div
            ref={containerRef}
            aria-label="Add Digiadexa as a Preferred Source on Google"
            style={{ minHeight: 40, display: "inline-flex", alignItems: "center" }}
        />
    );
}
