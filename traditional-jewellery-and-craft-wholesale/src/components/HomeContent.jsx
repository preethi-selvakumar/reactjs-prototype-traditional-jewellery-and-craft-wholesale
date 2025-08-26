import React from 'react';
import { Link } from 'react-router-dom';

// import images
import mainBanner from '../assets/images/homepage-main-banner.jpg';
import necklaceImage from '../assets/images/homebanner-necklace-image.png';

const HomeContent = () => {
    return (
        <div className="home-content-container">
            {/* Banner Section */}
            <section className="main-banner-section">
                <img src={mainBanner} alt="Eid 2025 Banner" className="banner-image" />
                <div className="banner-content-wrapper"> 
                    <img src={necklaceImage} alt="Necklace" className="banner-necklace-image" />
                    <div className="banner-text-overlay">
                        <p className="banner-line">GET</p> 
                        <p className="banner-line">READY</p> 
                        <p className="banner-line">FOR</p> 
                        <p className="eid-text">EID 2025</p> 
                    </div>
                </div>
            </section>

            {/* Rose Box Section */}
            <section className="rose-box-section">
                <h2 className="rose-box-heading">Imitation Jewellery Manufacturers, Wholesalers in Mumbai, India</h2>
                <p className="rose-box-description">
                    www.manekratna.com is the largest B2B fashion jewellery website focused mainly on high quality imitation jewellery which is authentic.
                    Manek Ratna has its network established world wide, we are imitation jewellery wholesalers and suppliers with setup in countries like
                    United States of America - USA , United Kingdom - UK, Australia (AU), Singapore - SG, Malaysia, Srilanka, Canada - CA, New Zealand -
                    NZ, Kuwait, Dubai, Qatar, Riyadh, Germany , Mauritius and many more.
                </p>
                <div className="rose-box-buttons">
                    <Link to="/register" className="rose-button register-button">
                        Register with us
                    </Link>
                    <Link to="/contact" className="rose-button schedule-button">
                        Schedule appointment
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default HomeContent;