// NewArrivals.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import kundanMatteGold from '../assets/images/kundan_matte_gold.jpg';
import kundanHighGold from '../assets/images/bangle_high_gold.jpg';
import kundanRajwadiPolish from '../assets/images/necklace_pearl.jpg';
import germanSilver from '../assets/images/german_silver.jpg';
import whiteRhodium from '../assets/images/white_rhodium.jpg';
import highGoldBangle from '../assets/images/bridal-img-7.jpg';

const NewArrivals = () => {
    const products = [
        {
            id: 1,
            image: kundanMatteGold,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 2,
            image: kundanHighGold,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 3,
            image: kundanRajwadiPolish,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 4,
            image: germanSilver,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 5,
            image: whiteRhodium,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 6,
            image: highGoldBangle,
            name: 'Kundan Jewellery High Gold Pol...',
        },
    ];

    return (
        <>
            <Navbar />
            <div className="new-arrivals-container">
                <h1 className="new-arrivals-title">New Arrivals</h1>
                <div className="new-arrivals-product-grid">
                    {products.map((product) => (
                        <Link to="/categories" key={product.id} className="new-arrivals-product-card-link">
                            <div className="new-arrivals-product-card">
                                <div className="new-arrivals-product-image-wrapper">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="new-arrivals-product-image"
                                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x400/CCCCCC/000?text=No+Image'; }}
                                    />
                                </div>
                                <p className="new-arrivals-product-name">
                                    {product.name}
                                </p>
                                <div className="new-arrivals-product-buttons">
                                    <button
                                        className="new-arrivals-add-to-cart-btn"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        add to cart
                                    </button>
                                    <button
                                        className="new-arrivals-bulk-order-btn"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        bulk order
                                    </button>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default NewArrivals;