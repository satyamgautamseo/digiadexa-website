'use client'
import { Link as Linkscroll } from 'react-scroll';
import SlideUp from "@/utils/animations/slideUp"
import { servicesData } from "@/utils/fackData/servicesData"

const Services = () => {
    return (
        <section id="service" className="services-sticky-area">
            <div className="container">
                <div className="row">
                    {/* Left sticky column */}
                    <div className="col-lg-5">
                        <div className="services-sticky-left">
                            <SlideUp>
                                <h3 className="services-sticky-label"><i className="ri-arrow-right-up-line" />Services</h3>
                                <h2 className="services-sticky-heading">What we can do for your business</h2>
                                <p className="services-sticky-desc">We offer a complete range of digital marketing services — each tailored to your goals and backed by transparent reporting.</p>
                                <Linkscroll smooth={true} to="contact" className="theme-btn">Start a Project <i className="ri-arrow-right-line" /></Linkscroll>
                            </SlideUp>
                        </div>
                    </div>
                    {/* Right scrolling cards */}
                    <div className="col-lg-7">
                        <div className="services-cards-column">
                            {servicesData.map(({ id, title, icon, description }) => (
                                <SlideUp key={id} delay={id} className="services-card-item">
                                    <div className="services-card-icon"><i className={icon} /></div>
                                    <div className="services-card-content">
                                        <h4>{title}</h4>
                                        <p>{description}</p>
                                    </div>
                                </SlideUp>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Services
