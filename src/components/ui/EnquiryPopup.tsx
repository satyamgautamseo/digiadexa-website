'use client'
import { useEffect, useRef, useState } from "react"

const SERVICES = [
    "AI SEO",
    "Local SEO",
    "SEO Services",
    "Performance Marketing",
    "Social Media Marketing",
    "Website Development",
    "Software Development",
    "App Development",
]

const SESSION_KEY = "dga_popup_dismissed"
const DELAY_MS = 15_000

type FormState = "idle" | "sending" | "success" | "error"

export default function EnquiryPopup() {
    const [isOpen, setIsOpen] = useState(false)
    const [formState, setFormState] = useState<FormState>("idle")
    const [errorMsg, setErrorMsg] = useState("")
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const firstInputRef = useRef<HTMLInputElement>(null)

    /* ── Show after 15 s (page-visible, session-once) ── */
    useEffect(() => {
        if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(SESSION_KEY)) return

        const startTimer = () => {
            timerRef.current = setTimeout(() => {
                setIsOpen(true)
            }, DELAY_MS)
        }

        const cancelTimer = () => {
            if (timerRef.current) clearTimeout(timerRef.current)
        }

        const onVisibility = () => {
            if (document.visibilityState === "visible") startTimer()
            else cancelTimer()
        }

        if (document.visibilityState === "visible") startTimer()
        document.addEventListener("visibilitychange", onVisibility)
        return () => {
            cancelTimer()
            document.removeEventListener("visibilitychange", onVisibility)
        }
    }, [])

    /* ── Focus trap + Escape ── */
    useEffect(() => {
        if (!isOpen) return
        firstInputRef.current?.focus()
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closePopup() }
        document.addEventListener("keydown", onKey)
        return () => document.removeEventListener("keydown", onKey)
    }, [isOpen])

    const closePopup = () => {
        setIsOpen(false)
        sessionStorage.setItem(SESSION_KEY, "1")
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setFormState("sending")
        setErrorMsg("")
        const fd = new FormData(e.currentTarget)
        const body = {
            name: fd.get("name") as string,
            email: fd.get("email") as string,
            service: fd.get("service") as string,
            message: fd.get("message") as string,
        }
        try {
            const res = await fetch("/api/enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })
            if (res.ok) {
                setFormState("success")
                sessionStorage.setItem(SESSION_KEY, "1")
            } else {
                const data = await res.json().catch(() => ({}))
                setErrorMsg(data?.error || "Something went wrong. Please try again.")
                setFormState("error")
            }
        } catch {
            setErrorMsg("Network error. Please check your connection and try again.")
            setFormState("error")
        }
    }

    if (!isOpen) return null

    return (
        <>
            <style>{`
                .dga-popup-backdrop {
                    position: fixed; inset: 0; z-index: 100000;
                    background: rgba(0,0,0,0.60);
                    display: flex; align-items: center; justify-content: center;
                    padding: 16px;
                    animation: dgaFadeIn 0.25s ease;
                }
                @keyframes dgaFadeIn { from { opacity:0 } to { opacity:1 } }
                .dga-popup-card {
                    background: #fff;
                    border-radius: 20px;
                    max-width: 480px; width: 100%;
                    padding: 36px 32px 32px;
                    position: relative;
                    animation: dgaSlideUp 0.28s ease;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.25);
                }
                @keyframes dgaSlideUp { from { transform:translateY(28px); opacity:0 } to { transform:translateY(0); opacity:1 } }
                .dga-popup-close {
                    position: absolute; top: 14px; right: 16px;
                    background: none; border: none; cursor: pointer;
                    font-size: 22px; color: #666; line-height: 1;
                    padding: 4px 8px; border-radius: 50%;
                    transition: color 0.15s;
                }
                .dga-popup-close:hover { color: #111; }
                .dga-popup-eyebrow {
                    display: inline-block;
                    font-size: 11px; font-weight: 700; letter-spacing: 1.5px;
                    text-transform: uppercase; color: #e06a1b;
                    margin-bottom: 8px;
                }
                .dga-popup-card h3 {
                    font-size: 22px; font-weight: 700; color: #111;
                    margin-bottom: 6px; line-height: 1.3;
                }
                .dga-popup-card p.sub {
                    font-size: 14px; color: #555; margin-bottom: 20px;
                }
                .dga-popup-field { margin-bottom: 14px; }
                .dga-popup-field input,
                .dga-popup-field select,
                .dga-popup-field textarea {
                    width: 100%; border: 1.5px solid #e0e0e0; border-radius: 10px;
                    padding: 11px 14px; font-size: 14px; color: #111;
                    background: #fafafa; outline: none;
                    transition: border-color 0.2s;
                    font-family: inherit;
                }
                .dga-popup-field input:focus,
                .dga-popup-field select:focus,
                .dga-popup-field textarea:focus { border-color: #e06a1b; background: #fff; }
                .dga-popup-field textarea { resize: vertical; min-height: 90px; }
                .dga-popup-submit {
                    width: 100%; padding: 13px 24px; border: none; border-radius: 50px;
                    background: #e06a1b; color: #fff; font-size: 15px; font-weight: 700;
                    cursor: pointer; transition: background 0.2s, transform 0.15s;
                    margin-top: 4px;
                }
                .dga-popup-submit:hover:not(:disabled) { background: #c9580f; transform: translateY(-1px); }
                .dga-popup-submit:disabled { opacity: 0.65; cursor: not-allowed; }
                .dga-popup-error { color: #c0392b; font-size: 13px; margin-top: 10px; }
                .dga-popup-success { text-align: center; padding: 24px 0 8px; }
                .dga-popup-success i { font-size: 48px; color: #25c16f; display: block; margin-bottom: 12px; }
                .dga-popup-success h4 { font-size: 20px; font-weight: 700; color: #111; margin-bottom: 8px; }
                .dga-popup-success p { font-size: 14px; color: #555; margin-bottom: 20px; }
                @media (max-width: 480px) {
                    .dga-popup-card { padding: 28px 18px 24px; }
                    .dga-popup-card h3 { font-size: 18px; }
                }
            `}</style>

            <div className="dga-popup-backdrop" onClick={(e) => { if (e.target === e.currentTarget) closePopup() }} role="dialog" aria-modal="true" aria-label="Quick enquiry form">
                <div className="dga-popup-card">
                    <button className="dga-popup-close" onClick={closePopup} aria-label="Close popup">
                        <i className="ri-close-line" />
                    </button>

                    {formState === "success" ? (
                        <div className="dga-popup-success">
                            <i className="ri-checkbox-circle-line" />
                            <h4>Message received!</h4>
                            <p>Thank you for reaching out. The Digiadexa team will be in touch with you shortly.</p>
                            <button className="dga-popup-submit" onClick={closePopup}>Close</button>
                        </div>
                    ) : (
                        <>
                            <span className="dga-popup-eyebrow">Free Consultation</span>
                            <h3>Let&apos;s Talk About Your Project</h3>
                            <p className="sub">Share a few details and we&apos;ll reach out within one business day.</p>

                            <form onSubmit={handleSubmit} noValidate>
                                <div className="dga-popup-field">
                                    <input ref={firstInputRef} type="text" name="name" placeholder="Your name" required />
                                </div>
                                <div className="dga-popup-field">
                                    <input type="email" name="email" placeholder="Work email" required />
                                </div>
                                <div className="dga-popup-field">
                                    <select name="service" required defaultValue="">
                                        <option value="" disabled>Service you&apos;re interested in</option>
                                        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>
                                <div className="dga-popup-field">
                                    <textarea name="message" placeholder="Tell us briefly about your goal" required />
                                </div>

                                {formState === "error" && <p className="dga-popup-error">{errorMsg}</p>}

                                <button type="submit" className="dga-popup-submit" disabled={formState === "sending"}>
                                    {formState === "sending" ? "Sending…" : "Send Enquiry"}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </>
    )
}
