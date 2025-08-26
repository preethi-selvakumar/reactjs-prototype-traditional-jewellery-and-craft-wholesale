import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing the necklace images
import necklaceMatteGold from '../assets/images/bridal-img-2.jpg';
import necklaceKundan from '../assets/images/necklace_kundan.jpg';
import necklacePearl from '../assets/images/necklace_pearl.jpg';
import necklaceTwoTone from '../assets/images/bridal-img-1.jpg';
import necklaceEmerald from '../assets/images/white_rhodium.jpg';
import necklaceLakshmi from '../assets/images/necklace_lakshmi.jpg';

const Necklace = () => {
    const products = [
        {
            id: 1,
            image: necklaceMatteGold,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 2,
            image: necklaceKundan,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 3,
            image: necklacePearl,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 4,
            image: necklaceTwoTone,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 5,
            image: necklaceEmerald,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 6,
            image: necklaceLakshmi,
            name: 'Kundan Jewellery High Gold Pol...',
        },
    ];

    return (
        <>
            <Navbar />
            {/* The class names are shared with the NewArrivals component. */}
            {/* This is done to reuse the same CSS styles for a consistent look. */}
            <div className="new-arrivals-container">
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

export default Necklace;