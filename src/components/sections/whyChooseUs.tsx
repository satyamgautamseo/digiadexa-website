import SlideUp from "@/utils/animations/slideUp"
import { whyChooseData } from "@/utils/fackData/whyChooseData"

const WhyChooseUs = () => {
    return (
        <section id="features" className="why-choose-area">
            <div className="container">
                <div className="row">
                    <div className="col-xl-12 col-lg-12">
                        <SlideUp delay={2} className="section-title text-center">
                            <h3><i className="ri-arrow-right-up-line" />Why Choose Us</h3>
                            <h2>Why Businesses Choose Digiadexa</h2>
                            <p>Built on trust, driven by results</p>
                        </SlideUp>
                    </div>
                </div>
                <div className="row">
                    {whyChooseData.map(({ id, title, icon, description }) => (
                        <div key={id} className="col-lg-4 col-md-6">
                            <SlideUp delay={id} className="why-choose-card">
                                <div className="why-choose-icon"><i className={icon} /></div>
                                <h4>{title}</h4>
                                <p>{description}</p>
                            </SlideUp>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUs
