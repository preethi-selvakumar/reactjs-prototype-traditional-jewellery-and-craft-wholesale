import React from 'react';
import { FaRegQuestionCircle } from 'react-icons/fa';

// Importing images for the component
import contactBanner from '../assets/images/homepage-main-banner.jpg'; // Contact Us பேனர் படம்
import storeIcon from '../assets/images/store-icon.png';           // Store Appointment ஐகான்
import videoIcon from '../assets/images/Video-icon.png';           // Video Purchase ஐகான்

const ContactContent = () => {
    return (
        <>
            <div className="contact-banner-container">
                <img src={contactBanner} alt="Contact Us Banner" className="contact-banner-image" />
                <h1 className="contact-banner-text">Contact Us</h1>
            </div>

            <div className="contact-cards-container">
                <div className="contact-card">
                    <FaRegQuestionCircle className="contact-card-icon" />
                    <h3 className="contact-card-title">FAQ's</h3>
                    <p className="contact-card-description">
                        Frequently Asked Questions regarding Order, Delivery, Shipping, etc.
                    </p>
                    <button className="contact-card-button">CHECK</button>
                </div>

                <div className="contact-card">
                    <img src={storeIcon} alt="Store Appointment Icon" className="contact-card-icon" />
                    <h3 className="contact-card-title">STORE APPOINTMENT</h3>
                    <p className="contact-card-description">
                        Visit store and checkout our latest collection. *Minimum order amount will be Rs. 15,000 INR*
                    </p>
                    <button className="contact-card-button">BOOK</button>
                </div>

                <div className="contact-card">
                    <img src={videoIcon} alt="Video Purchase Icon" className="contact-card-icon" />
                    <h3 className="contact-card-title">VIDEO PURCHASE APPOINTMENT</h3>
                    <p className="contact-card-description">
                        Schedule video call to check samples and build trust with us so you can place order online.
                    </p>
                    <button className="contact-card-button">BOOK</button>
                </div>
            </div>
        </>
    );
};

export default ContactContent;