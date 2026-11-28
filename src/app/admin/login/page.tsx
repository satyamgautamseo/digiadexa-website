'use client'
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "@/components/admin/admin.module.css";

function AdminLoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirectTo = searchParams.get("redirect") || "/admin";

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch("/api/admin/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                setError(data?.error || "Sign in failed.");
                setLoading(false);
                return;
            }
            router.push(redirectTo);
            router.refresh();
        } catch {
            setError("Network error while signing in.");
            setLoading(false);
        }
    };

    return (
        <div className={styles.loginCard}>
            <span className={styles.adminBadge} style={{ display: "inline-block", marginBottom: 12 }}>
                Digiadexa CMS
            </span>
            <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6, color: "#111" }}>
                Admin Sign In
            </h1>
            <p style={{ fontSize: 14, color: "#666", marginBottom: 24 }}>
                Sign in to manage blog posts, SEO metadata, and enquiry leads.
            </p>

            <form onSubmit={handleSubmit}>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="admin-email">Email</label>
                    <input
                        id="admin-email"
                        type="email"
                        className={styles.fieldInput}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@digiadexa.com"
                        required
                    />
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="admin-password">Password</label>
                    <input
                        id="admin-password"
                        type="password"
                        className={styles.fieldInput}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />
                </div>

                {error && (
                    <p style={{ color: "#c0392b", fontSize: 13.5, marginBottom: 14, fontWeight: 600 }}>
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className={styles.btnPrimary}
                    style={{ width: "100%", justifyContent: "center", padding: "13px 20px" }}
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Sign In"}
                </button>
            </form>
        </div>
    );
}

export default function AdminLoginPage() {
    return (
        <div className={styles.loginWrap}>
            <Suspense fallback={<div className={styles.loginCard}>Loading...</div>}>
                <AdminLoginForm />
            </Suspense>
        </div>
    );
}
