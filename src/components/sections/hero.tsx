'use client'
import { Link as Linkscroll } from 'react-scroll';
import SlideUp from "@/utils/animations/slideUp"

const Hero = () => {
    return (
        <section id="home" className="main-hero-area">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-12">
                        <SlideUp className="hero-content position-relative">
                            <h3><i className="ri-rocket-line" />Your Growth Partner in the Digital World</h3>
                            <h2>Digital Marketing That Drives Real Results.</h2>
                            <p>From stunning websites to high-converting campaigns — Digiadexa helps brands grow online with strategy, creativity and data.</p>
                            <div className="hero-btns">
                                <Linkscroll smooth={true} to="contact" className="theme-btn">Get a Free Consultation</Linkscroll>
                                <Linkscroll smooth={true} to="service" className="theme-btn differenct-color">Explore Our Services</Linkscroll>
                            </div>
                            <div className="dot-shape"><img src="/images/shapes/shape1.png" alt="Shape" /></div>
                            <div className="dot-shape2"><img src="/images/shapes/shape2.png" alt="Shape" /></div>
                        </SlideUp>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Hero
