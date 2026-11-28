import SlideUp from "@/utils/animations/slideUp"

const Reviews = () => {
    return (
        <section id="reviews" className="reviews-area">
            <div className="container">
                <div className="row">
                    <div className="col-xl-12 col-lg-12">
                        <SlideUp delay={2} className="section-title text-center">
                            <h3><i className="ri-arrow-right-up-line" />Reviews</h3>
                            <h2>What Our Clients Say</h2>
                            <p>Genuine reviews from our Google Business Profile</p>
                        </SlideUp>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <SlideUp className="reviews-placeholder">
                            <div className="reviews-placeholder-inner">
                                <div className="reviews-placeholder-icon">
                                    <i className="ri-google-fill" />
                                </div>
                                <h4>Google Reviews Integration</h4>
                                <p>
                                    This section will display verified reviews from our Google Business Profile once the integration is configured.
                                    To set this up, connect your Google Business Profile API key or embed your Google reviews widget.
                                </p>
                                <div className="reviews-placeholder-steps">
                                    <div className="reviews-step">
                                        <span className="reviews-step-num">1</span>
                                        <span>Claim & verify your Google Business Profile</span>
                                    </div>
                                    <div className="reviews-step">
                                        <span className="reviews-step-num">2</span>
                                        <span>Connect the reviews API or embed widget</span>
                                    </div>
                                    <div className="reviews-step">
                                        <span className="reviews-step-num">3</span>
                                        <span>Verified reviews will appear here automatically</span>
                                    </div>
                                </div>
                            </div>
                        </SlideUp>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Reviews
