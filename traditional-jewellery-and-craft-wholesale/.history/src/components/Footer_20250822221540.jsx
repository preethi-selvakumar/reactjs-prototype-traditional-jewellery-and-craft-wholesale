import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'; // Icons from react-icons

import companyLogo from '../assets/images/main-logo.png';
import securedPayment from '../assets/images/secured-payment.png';
import internationalDelivery from '../assets/images/international-delivery.png';
import facebookIcon from '../assets/images/Facebook.png';
import instagramIcon from '../assets/images/Instagram.png';
import whatsappIcon from '../assets/images/WhatsApp.png';


const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="footer-container">
                <div className="footer-content-top">
                    <div className="footer-logo-column">
                        <img
                            src={companyLogo}
                            alt="Company Logo"
                            className="footer-logo-img"
                        />
                    </div>

                    <div className="footer-columns">
                        <div className="footer-column">
                            <h3 className="column-title">ONLINE SHOPPING</h3>
                            <ul className="column-list">
                                <li><Link to="#home" className="column-link">Home</Link></li>
                                <li><Link to="#new-arrivals" className="column-link">New Arrivals</Link></li>
                                <li><Link to="#categories" className="column-link">Categories</Link></li>
                                <li><Link to="#bridal" className="column-link">Bridal</Link></li>
                                <li><Link to="#craft" className="column-link">Craft</Link></li>
                                <li><Link to="#contact" className="column-link">Contact</Link></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h3 className="column-title">USEFUL LINKS</h3>
                            <ul className="column-list">
                                <li><Link to="#t&c" className="column-link">T&C</Link></li>
                                <li><Link to="#shipping" className="column-link">Shipping & Delivery</Link></li>
                                <li><Link to="#cancellation" className="column-link">Cancellation</Link></li>
                                <li><Link to="#privacy-policy" className="column-link">Privacy Policy</Link></li>
                                <li><Link to="#returns" className="column-link">Return / Refunds</Link></li>
                                <li><Link to="#payments" className="column-link">Payments</Link></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h3 className="column-title">CONTACT US</h3>
                            <div className="contact-info">
                                <p className="contact-item">
                                    <FaMapMarkerAlt className="contact-icon" /> Manek Ratna<br />
                                    3rd Floor, Block No. 304,<br />
                                    Ryna Arcade, Zakeria Road, Malad (West),<br />
                                    Maharashtra, Mumbai, Pincode : 400064
                                </p>
                                <p className="contact-item">
                                    <FaPhoneAlt className="contact-icon" /> +91 8879438031
                                </p>
                                <p className="contact-item">
                                    <FaEnvelope className="contact-icon" /> info@manekratna.com
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newly positioned sections */}
                <div className="footer-middle-section">
                    <div className="payment-delivery-info">
                        <div className="secured-payment">
                            <img src={securedPayment} alt="100% Secured Payment Gateway" className="security-icon" />
                            <p>100% SECURED<br />PAYMENT GATEWAY</p>
                        </div>
                        <div className="international-delivery">
                            <img src={internationalDelivery} alt="International Delivery" className="delivery-icon" />
                            <p>INTERNATIONAL<br />DELIVERY</p>
                        </div>
                    </div>
                    <div className="footer-social-media">
                        <p className="keep-in-touch-text">Keep In Touch</p>
                        <div className="social-icons-wrapper">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                                <img src={facebookIcon} alt="Facebook" className="social-icon" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                <img src={instagramIcon} alt="Instagram" className="social-icon" />
                            </a>
                            <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer">
                                <img src={whatsappIcon} alt="WhatsApp" className="social-icon" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-content-bottom">
                    <p className="footer-copyright">
                        &copy; 2021-2025 www.Manekratna.Com All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;