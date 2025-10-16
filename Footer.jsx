import React from 'react';
import './Footer.css';
import logo from '../img/logo.png';
import { Link } from "react-router-dom";

function Footer() {
    return (
        <div className="footer-container">
            <div className="footer-alt container-fluid">
                <div className="row justify-content-center text-start text-lg-start">
                    <div className="col-lg-3 col-md-6 footer-sol">
                        <img src={logo} alt="Logo" className="footer-logo" />
                        <p className="footer-yazi ms-lg-5">
                            We help others to save their money<br />
                            to make their dreams come true
                        </p>
                        <div className="footer-sosyal ms-lg-5 mt-lg-2 mt-4 mb-lg-1 mb-4 justify-content-center align-items-center">
                            <Link to="#" className="social-icon">
                                <i className="bi bi-facebook"></i>
                            </Link>
                            <Link to="#" className="social-icon">
                                <i className="bi bi-twitter"></i>
                            </Link>
                            <Link to="#" className="social-icon">
                                <i className="bi bi-instagram"></i>
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 flex-column footer-bilgi">
                        <h5>Information</h5>
                        <ul>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><Link to="/careers">Careers</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-3 col-md-6 footer-linkler">
                        <h5>Special links</h5>
                        <ul>
                            <li><Link to="/customer">Customer</Link></li>
                            <li><Link to="/send-money">Send money</Link></li>
                            <li><Link to="/start-financial">Start financial</Link></li>
                            <li><Link to="/special-offers">Special offers</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-3 col-md-6 footer-sirket">
                        <h5>Company</h5>
                        <ul>
                            <li><Link to="/faqs">FAQs</Link></li>
                            <li><Link to="/help-center">Help center</Link></li>
                            <li><Link to="/privacy-policy">Privacy policy</Link></li>
                            <li><Link to="/terms-conditions">Terms conditions</Link></li>
                        </ul>
                    </div>
                </div>
                {/* bunun için div açılmasının sebebi renk verilmesi px ayarlanması gibi durumlar içindir */}
                <div className="footer-cizgi"></div>
                <p className="footer-copy">Copyright © 2022 SunFinance. All Right Reserved</p>
            </div>
        </div>
    );
}

export default Footer;