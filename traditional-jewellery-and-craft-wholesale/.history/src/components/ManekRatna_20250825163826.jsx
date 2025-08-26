import React from 'react';
import { Link } from 'react-router-dom';

// Import the images you will use in this component.
// NOTE: I am using placeholder images since you didn't provide the actual files.
// You need to replace these with the correct image paths for your project.
import kundanLongNecklace from '../assets/images/necklace_pearl.jpg';
import kundanPinkNecklace from '../assets/images/bridal-img-3.jpg';
import highGoldEarrings from '../assets/images/high_gold_earrings.jpg';

const ManekRatna = () => {
    // Product data for the three items in the image.
    const products = [
        {
            id: 1,
            image: kundanLongNecklace,
            name: 'Kundan Jewellery High Gold Pol...',
            path: '/product/1' // Link to product details page.
        },
        {
            id: 2,
            image: kundanPinkNecklace,
            name: 'Kundan Jewellery High Gold Pol...',
            path: '/product/2' // Link to product details page.
        },
        {
            id: 3,
            image: highGoldEarrings,
            name: 'Kundan Jewellery High Gold Pol...',
            path: '/product/3' // Link to product details page.
        },
    ];

    return (
        <div className="new-arrivals-container">
            <h1 className="manek-ratna-title">MANEK RATNA ARTIFICIAL JEWELLERY</h1>
            <div className="dj-divider">
                <span className="dj-line left"></span>
                <span className="dj-dot"></span>
                <span className="dj-line right"></span>
            </div>
            <div className="new-arrivals-product-grid">
                {products.map((product) => (
                    // The link wraps the entire card so a click anywhere on the card will navigate.
                    <Link to={product.path} key={product.id} className="new-arrivals-product-card-link">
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
                            <button className="manek-ratna-login-btn">
                                    LOGIN TO SEE PRICE
                                </button>
                            <div className="new-arrivals-product-buttons">
                                <button className="manek-ratna-login-btn">
                                    LOGIN TO SEE PRICE
                                </button>
                                <div className="button-group">
                                    <button
                                        className="new-arrivals-add-to-cart-btn"
                                        onClick={(e) => e.preventDefault()} // Prevent navigation on button click
                                    >
                                        ADD TO CART
                                    </button>
                                    <button
                                        className="new-arrivals-bulk-order-btn"
                                        onClick={(e) => e.preventDefault()} // Prevent navigation on button click
                                    >
                                        BULK ORDER
                                    </button>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ManekRatna;