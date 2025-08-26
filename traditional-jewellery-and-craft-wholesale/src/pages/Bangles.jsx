import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Importing the bangle images
import bangleGoldForming from '../assets/images/bangle_gold_forming.jpg';
import bangleHighGold from '../assets/images/bangle_high_gold.jpg';
import bangleMatteGold from '../assets/images/bangle_matte_gold.jpg';
import bangleGermanSilver from '../assets/images/german_silver.jpg';
import bangleKundanGreen from '../assets/images/bangle_kundan_green.jpg';
import bangleRedStones from '../assets/images/bangle_red_stones.jpg';

const Bangles = () => {
    const products = [
        {
            id: 1,
            image: bangleGoldForming,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 2,
            image: bangleHighGold,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 3,
            image: bangleMatteGold,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 4,
            image: bangleGermanSilver,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 5,
            image: bangleKundanGreen,
            name: 'Kundan Jewellery High Gold Pol...',
        },
        {
            id: 6,
            image: bangleRedStones,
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

export default Bangles;