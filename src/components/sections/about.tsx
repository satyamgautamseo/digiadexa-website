'use client'
import { Link as Linkscroll } from 'react-scroll';
import SlideUp from "@/utils/animations/slideUp"

const About = () => {
    return (
        <section id="about" className="about-us-area">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <SlideUp className="about-left-content">
                            <h3 className="about-label"><i className="ri-arrow-right-up-line" />About Us</h3>
                            <h2 className="about-heading">We help brands grow with strategy-first digital marketing.</h2>
                            <p className="about-description">
                                Digiadexa is a full-service digital marketing agency focused on delivering measurable growth. We combine creative design, data-driven strategy and transparent reporting to help businesses build a strong online presence.
                            </p>
                            <div className="about-points">
                                <div className="about-point-item">
                                    <div className="about-point-icon"><i className="ri-checkbox-circle-line" /></div>
                                    <div>
                                        <h5>Strategy-Led Approach</h5>
                                        <p>Every campaign starts with research and a clear plan aligned to your business goals.</p>
                                    </div>
                                </div>
                                <div className="about-point-item">
                                    <div className="about-point-icon"><i className="ri-checkbox-circle-line" /></div>
                                    <div>
                                        <h5>End-to-End Execution</h5>
                                        <p>From design to ads to analytics — everything handled by one dedicated team.</p>
                                    </div>
                                </div>
                                <div className="about-point-item">
                                    <div className="about-point-icon"><i className="ri-checkbox-circle-line" /></div>
                                    <div>
                                        <h5>Transparent Results</h5>
                                        <p>Clear monthly reports so you always know exactly what your investment is delivering.</p>
                                    </div>
                                </div>
                            </div>
                            <Linkscroll smooth={true} to="contact" className="theme-btn">Let&apos;s Talk <i className="ri-arrow-right-up-line" /></Linkscroll>
                        </SlideUp>
                    </div>
                    <div className="col-lg-6">
                        <SlideUp delay={2} className="about-right-visual">
                            <div className="about-visual-card">
                                <div className="about-visual-icon"><i className="ri-line-chart-line" /></div>
                                <h4>Data-Driven Growth</h4>
                                <p>We use analytics and real-time data to continuously optimise your campaigns and maximise ROI.</p>
                            </div>
                            <div className="about-visual-card accent">
                                <div className="about-visual-icon"><i className="ri-global-line" /></div>
                                <h4>Multi-Channel Expertise</h4>
                                <p>SEO, social media, PPC, email and content — all working together as a unified strategy.</p>
                            </div>
                        </SlideUp>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default About
