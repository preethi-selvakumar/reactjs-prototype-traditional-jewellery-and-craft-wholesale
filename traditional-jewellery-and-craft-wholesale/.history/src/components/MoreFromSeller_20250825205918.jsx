// src/components/MoreFromSeller.js

import React from 'react';
import { FaStar, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { IoChatbubbleEllipsesOutline } from 'react-icons/io5';

// You would replace these with your actual image imports
import product1Image from '../assets/images/bridal-img-5.jpg';
import product2Image from '../assets/images/bangle_matte_gold.jpg';
import product3Image from '../assets/images/kundan_matte_gold.jpg';

// You would replace this with your actual WhatsApp icon import
import whatsappIcon from '../assets/images/whatsapp-icon.png';

const MoreFromSeller = () => {
    // Dummy product data for demonstration
    const products = [
        {
            name: 'design kundan necklace set hig...',
            price: '₹ 1757788',
            image: product1Image,
        },
        {
            name: 'reverse flower antique bangles...',
            price: '₹ 1757789',
            image: product2Image,
        },
        {
            name: 'bridal kundan earrings traditi...',
            price: '₹ 1757789',
            image: product3Image,
        },
    ];

    return (
        <div className="seller-section-wrapper">
            <div className="more-from-seller">
                <h2 className="seller-section-heading">more from this seller</h2>
                <div className="product-cards-container">
                    {products.map((product, index) => (
                        <div key={index} className="seller-product-card">
                            <img src={product.image} alt={product.name} className="seller-product-image" />
                            <div className="seller-product-info">
                                <p className="seller-product-name">{product.name}</p>
                                <p className="seller-product-price">{product.price}</p>
                            </div>
                            <button className="get-best-price-btn">Get Best Price</button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="seller-info-card">
                <p className="seller-info-heading">seller information</p>
                <div className="seller-details">
                    <img src={product1Image} alt="Seller" className="seller-profile-pic" />
                    <div className="seller-details-text">
                        <h3>Jewellery</h3>
                        <p className="seller-location">
                            <span className="seller-location-icon">IND</span> | Coimbatore
                        </p>
                        <p className="seller-type">manufactuer</p>
                    </div>
                </div>

                <div className="seller-rating">
                    <div className="rating-value">4.0</div>
                    <div className="rating-stars">
                        <FaStar className="star-icon" />
                        <FaStar className="star-icon" />
                        <FaStar className="star-icon" />
                        <FaStar className="star-icon" />
                        <FaStar className="star-icon empty-star" />
                    </div>
                    <div className="rating-count">31 Rating</div>
                </div>

                <div className="seller-contact-buttons">
                    <button className="contact-btn phone-btn">
                        <FaPhoneAlt className="contact-icon" />
                        show number
                    </button>
                    <button className="contact-btn get-price-btn">
                        <IoChatbubbleEllipsesOutline className="contact-icon" />
                        Get Best Price
                    </button>
                    <button className="contact-btn whatsapp-btn">
                        <FaWhatsapp className="contact-icon whatsapp-icon" />
                        Whatsapp
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MoreFromSeller;