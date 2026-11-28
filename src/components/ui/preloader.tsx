'use client'
import { useEffect } from "react"
import Image from "next/image"
import { motion, useAnimation } from "framer-motion"

const Preloader = () => {
    const pathControls = useAnimation()
    const preloaderControls = useAnimation()
    const contentControls = useAnimation()

    useEffect(() => {
        const animateSequence = async () => {
            // Hold for a moment, then fade content up
            await contentControls.start({
                y: -80,
                opacity: 0,
                transition: { delay: 1.8, duration: 0.5, ease: "easeIn" },
            })

            // Curve then flatten, then slide away
            await pathControls.start({
                d: "M0 502S175 272 500 272s500 230 500 230V0H0Z",
                transition: { duration: 0.5, ease: "easeIn" },
            })
            await pathControls.start({
                d: "M0 2S175 1 500 1s500 1 500 1V0H0Z",
                transition: { duration: 0.5, ease: "easeOut" },
            })
            await preloaderControls.start({
                y: -1500,
                transition: { duration: 0.8, ease: "easeInOut" },
            })
            await preloaderControls.start({
                zIndex: -1,
                display: "none",
                transition: { duration: 0 },
            })
        }

        animateSequence()
    }, [pathControls, preloaderControls, contentControls])

    return (
        <motion.div
            className="preloader"
            animate={preloaderControls}
            initial={{ y: 0, display: "flex" }}
            style={{ background: "#0a0a0a", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
        >
            {/* Animated SVG wipe */}
            <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
                <motion.path
                    d="M0,1005S175,995,500,995s500,5,500,5V0H0Z"
                    animate={pathControls}
                    initial={{ d: "M0,1005S175,995,500,995s500,5,500,5V0H0Z" }}
                    style={{ fill: "#0a0a0a" }}
                />
            </svg>

            {/* Content */}
            <motion.div
                className="preloader-heading"
                initial={{ y: 0, opacity: 1 }}
                animate={contentControls}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "28px" }}
            >
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <Image
                        src="/images/logos/logo-footer.png"
                        alt="Digiadexa"
                        width={200}
                        height={54}
                        priority
                        style={{ objectFit: "contain" }}
                    />
                </motion.div>

                {/* Animated tagline words */}
                <motion.div
                    style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } } }}
                >
                    {["AI-Powered.", "Growth-Driven."].map((word) => (
                        <motion.span
                            key={word}
                            variants={{
                                hidden: { opacity: 0, y: 14 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                            }}
                            style={{
                                fontSize: "clamp(14px, 2.5vw, 18px)",
                                fontWeight: 700,
                                letterSpacing: "0.08em",
                                color: word === "AI-Powered." ? "#e06a1b" : "rgba(255,255,255,0.75)",
                                fontFamily: "inherit",
                            }}
                        >
                            {word}
                        </motion.span>
                    ))}
                </motion.div>

                {/* Scanning bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.4 }}
                    style={{ width: "180px", position: "relative" }}
                >
                    {/* Track */}
                    <div style={{
                        height: "2px",
                        background: "rgba(255,255,255,0.1)",
                        borderRadius: "2px",
                        overflow: "hidden",
                    }}>
                        {/* Animated fill */}
                        <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut" }}
                            style={{
                                height: "100%",
                                background: "linear-gradient(90deg, #e06a1b, #ff9a4d)",
                                borderRadius: "2px",
                            }}
                        />
                    </div>
                    {/* Dot nodes */}
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
                        {[0, 0.3, 0.6, 0.9, 1.2].map((delay, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0.15, scale: 0.6 }}
                                animate={{ opacity: [0.15, 1, 0.15], scale: [0.6, 1, 0.6] }}
                                transition={{ delay: 0.9 + delay, duration: 0.6, repeat: Infinity, repeatDelay: 0.8 }}
                                style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#e06a1b" }}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* Sub-text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                    style={{
                        fontSize: "11px",
                        letterSpacing: "0.22em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.3)",
                        margin: 0,
                        fontFamily: "inherit",
                    }}
                >
                    Initialising your experience
                </motion.p>
            </motion.div>
        </motion.div>
    )
}

export default Preloader
