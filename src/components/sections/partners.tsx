'use client'
import Marquee from "react-fast-marquee";
import { clientLogoData } from "@/utils/fackData/clientLogoData";

const Partners = () => {
    return (
        <div className="company-design-area partner">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <h2>Trusted by businesses to deliver digital growth</h2>
                        <div className="company-list">
                            <div className="scroller">
                                <Marquee pauseOnHover={true} speed={40}>
                                    {
                                        clientLogoData.map(({ id, name, img }) => (
                                            <img key={id} src={img} alt={name} title={name} />
                                        ))
                                    }
                                </Marquee>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Partners
