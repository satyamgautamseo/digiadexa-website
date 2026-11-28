'use client'
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Link as Linkscroll } from 'react-scroll';

const Footer = () => {
    const currentYear = new Date().getFullYear()
    const pathname = usePathname()
    const isHomePage = pathname === "/"

    const renderSectionLink = (to: string, label: string) => {
        if (isHomePage) {
            return <Linkscroll smooth={true} to={to}>{label}</Linkscroll>
        }
        return <Link href={`/#${to}`}>{label}</Link>
    }

    return (
        <footer className="main-footer digiadexa-footer">
            <div className="footer-top">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <div className="footer-widget footer-about">
                                <Link href="/">
                                    <Image width={180} height={48} src="/images/logos/logo-footer.png" alt="Digiadexa" title="Digiadexa" />
                                </Link>
                                <p>Digiadexa is a full-service digital marketing agency helping brands grow online with strategy, creativity and data-driven results.</p>
                                <div className="footer-social">
                                    <a href="#" aria-label="Facebook"><i className="ri-facebook-fill" /></a>
                                    <a href="#" aria-label="Instagram"><i className="ri-instagram-line" /></a>
                                    <a href="#" aria-label="LinkedIn"><i className="ri-linkedin-fill" /></a>
                                    <a href="#" aria-label="Twitter"><i className="ri-twitter-x-line" /></a>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-6">
                            <div className="footer-widget">
                                <h5>Quick Links</h5>
                                <ul className="footer-links">
                                    <li><Link href="/about">About Us</Link></li>
                                    <li><Link href="/portfolio">Portfolio</Link></li>
                                    <li>{renderSectionLink("how", "Our Process")}</li>
                                    <li>{renderSectionLink("faqs", "FAQs")}</li>
                                    <li><Link href="/contact">Contact Us</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="footer-widget">
                                <h5>Services</h5>
                                <ul className="footer-links">
                                    <li><Link href="/services/seo">SEO Services</Link></li>
                                    <li><Link href="/services/ai-seo">AI SEO</Link></li>
                                    <li><Link href="/services/local-seo">Local SEO</Link></li>
                                    <li><Link href="/services/performance-marketing">Performance Marketing</Link></li>
                                    <li><Link href="/services/social-media-marketing">Social Media Marketing</Link></li>
                                    <li><Link href="/services/website-development">Website Development</Link></li>
                                    <li><Link href="/services/software-development">Software Development</Link></li>
                                    <li><Link href="/services/app-development">App Development</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="footer-widget">
                                <h5>Get in Touch</h5>
                                <ul className="footer-links footer-contact-info">
                                    <li>
                                        <i className="ri-mail-line" />
                                        <a href="mailto:hello@digiadexa.com">hello@digiadexa.com</a>
                                    </li>
                                    <li>
                                        <i className="ri-phone-line" />
                                        <a href="tel:+17323472631">+1 (732) 347-2631</a>
                                    </li>
                                    <li>
                                        <i className="ri-map-pin-line" />
                                        <span>657 Barron Ave Woodbridge NJ 07095-3104</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom pt-30 pb-30">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="copyright-text">
                                <p>&copy; {currentYear} <Link href="/">Digiadexa</Link>. All Rights Reserved.</p>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="footer-bottom-menu">
                                <ul>
                                    <li><a href="#">Privacy Policy</a></li>
                                    <li><a href="#">Terms &amp; Conditions</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>

    )
}

export default Footer
