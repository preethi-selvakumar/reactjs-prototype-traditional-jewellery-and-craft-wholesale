// src/components/ImitationJewellery.js

import React from 'react';
import jewelleryImage from '../assets/images/jewellery-img.jpg';

const ImitationJewellery = () => {
    return (
        <div className="imitation-jewellery-container">
            <div className="title-section">
                <h1 className="main-heading">IMITATION JEWELLERY</h1>
                <div className="dj-divider">
                    <span className="dj-line left"></span>
                    <span className="dj-dot"></span>
                    <span className="dj-line right"></span>
                </div>
            </div>

            <div className="content-section-one">
                <div className="left-content-img">
                    <img src={jewelleryImage} alt="Imitation Jewellery" className="jewellery-image" />
                </div>
                <div className="right-content-text">
                    <h2 className="section-heading">CZ Kemp & Temple Jewellery</h2>
                    <div className="dj-divider1">
                        <span className="dj-line left1"></span>
                        <span className="dj-dot1"></span>
                        <span className="dj-line right1"></span>
                    </div>
                    <p className="section-description">
                        Most trending jewellery in South Indian States of India which includes Hyderabad,
                        Telangana, Tamil Nadu, Karnataka, Kerala.
                    </p>
                    <p className="section-description">
                        South Indian Jewels / Jewellery Collection can now be purchased online at one place for
                        all your Wholesale / Export / Reselling needs, this includes
                    </p>
                    <p className="section-description">
                        Temple Jewellery, Kemp Jewellery, Hyderabadi Jewellery, Kemp Necklace, Temple
                        Jewellery set in Gold & Antique, Temple & Kemp Jhumka & Earrings
                    </p>
                    <button className="explore-button">Explore Collections</button>
                </div>
            </div>

            <div className="section-container-with-shadow">
                <div className="divider-section">
                    <h2 className="sub-heading">Imitation Jewellery Manufacturers, Wholesalers in Mumbai, India</h2>
                    <hr className="content-divider" />
                </div>
                <p className="paragraph-text">
                    Manek Ratna is mainly focused on traditional Indian jewellery which are look alike to real gold diamond jewellery. We supply imitation / artificial jewellery from Mumbai - Malad &
                    Zaveri Bazaar to all states & cities in India. we supply to following states Karnataka, Tamil Nadu, Gujarat, Maharashtra, Odisha, Uttar Pradesh, Jammu & Kashmir, Sikkim, Punjab,
                    Delhi, Thiruvananthapuram and many more. We reach out customers is Metro & 1-2 & 3 tier cities like Bangalore, Pune, Mumbai, New Delhi, Hyderabad, Chennai, Ahmedabad,
                    Visakhapatnam, Surat, Kolkata, Nasik, Nagpur, Rajkot and many more.
                </p>

                <hr className="content-divider" />

                <p className="paragraph-text">
                    Commenced in the year 2010 Manek Ratna has wide acclaimed name engaged in manufacturing, supplying, wholesaling imitation jewellery, costume jewellery & fashion jewellery. A
                    professionally managed firm, we tend to stand out in providing Kundan Jewellery, <a href="https://www.manekratna.com/designer-jewellery/ad-jewellery/ad-necklace-sets.html" target="_blank" rel="noopener noreferrer">CZ Jewellery</a>, Temple Jewellery, Kemp Stone Jewellery, American Diamond Jewellery, Polki
                    Jewellery, Antique Jewellery, Banded Jewellery & Thewa Art Jewellery. The imitation jewellery offered by us is purchased by the shoppers for its high style charm. Moreover,
                    customized products are up to date style, distinctive patterns, long lasting shine, attractive patterns and fine sprucing area unit the foremost pleasing attributes of our
                    assortment, due to that it's been in demand by the shoppers.
                </p>

                <hr className="content-divider" />
            </div>
        </div>
    );
};

export default ImitationJewellery;